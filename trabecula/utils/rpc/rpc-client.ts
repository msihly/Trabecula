import {
  INSTANCE_KEY_HEADER,
  type RpcProcedure,
  type RpcRequest,
  type RpcResponse,
} from "trabecula/utils/rpc/rpc-router";

export interface RpcCallOptions {
  signal?: AbortSignal;
}

export type RpcSend = (request: RpcRequest, options?: RpcCallOptions) => Promise<unknown>;

type RpcArgs<Params extends unknown[]> = [] extends Params
  ? [input?: Params[0], options?: RpcCallOptions]
  : unknown extends Params[0]
    ? [input?: Params[0], options?: RpcCallOptions]
    : [input: Params[0], options?: RpcCallOptions];

export type RpcClient<Router> = {
  [Key in keyof Router]: 0 extends 1 & Router[Key]
    ? (input?: any, options?: RpcCallOptions) => Promise<any>
    : Router[Key] extends RpcProcedure
      ? (...args: RpcArgs<Parameters<Router[Key]>>) => Promise<Awaited<ReturnType<Router[Key]>>>
      : RpcClient<Router[Key]>;
};

export interface HttpRpcClientOptions {
  batch?: { exclude?: string[] };
  key: string;
  url: string;
}

interface QueuedRpcCall {
  reject: (error: Error) => void;
  request: RpcRequest;
  resolve: (response: RpcResponse) => void;
}

const postJson = async (url: string, key: string, body: unknown, signal?: AbortSignal) => {
  const res = await fetch(url, {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", [INSTANCE_KEY_HEADER]: key },
    method: "POST",
    signal,
  });

  if (!res.headers.get("Content-Type")?.startsWith("application/json"))
    throw new Error(`RPC request to ${url} failed with HTTP ${res.status}`);

  return await res.json();
};

const readRpcResponse = (response: RpcResponse) => {
  if ("error" in response) throw new Error(response.error.message);
  return response.data;
};

export const createRpcClient = <Router>(send: RpcSend) => {
  const makeProxy = (path: string[]): unknown =>
    new Proxy(() => {}, {
      apply: (_target, _thisArg, [input, options]: [unknown, RpcCallOptions?]) =>
        send({ input, path: path.join(".") }, options),
      get: (_target, key) =>
        typeof key === "string" && key !== "then" ? makeProxy([...path, key]) : undefined,
    });

  return makeProxy([]) as RpcClient<Router>;
};

export const createHttpRpcClient = <Router>({ batch, key, url }: HttpRpcClientOptions) => {
  let queue: QueuedRpcCall[] = [];

  const sendQueue = async () => {
    const calls = queue;
    queue = [];

    try {
      const responses: RpcResponse[] | { error: { message: string } } = await postJson(
        `${url}/?batch=1`,
        key,
        calls.map((call) => call.request),
      );

      if ("error" in responses) throw new Error(responses.error.message);

      calls.forEach((call, index) => call.resolve(responses[index]));
    } catch (error) {
      calls.forEach((call) => call.reject(error));
    }
  };

  const queueCall = (request: RpcRequest) =>
    new Promise<RpcResponse>((resolve, reject) => {
      if (!queue.length) setTimeout(sendQueue);

      queue.push({ reject, request, resolve });
    });

  const send: RpcSend = async (request, options) => {
    const isBatched = batch && !options?.signal && !batch.exclude?.includes(request.path);
    const response = isBatched
      ? await queueCall(request)
      : await postJson(`${url}/${request.path}`, key, request.input, options?.signal);

    return readRpcResponse(response);
  };

  return createRpcClient<Router>(send);
};
