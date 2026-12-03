/** The header carrying the instance's key, which an instance's HTTP RPC server requires on every request. */
declare const INSTANCE_KEY_HEADER = "x-instance-key";
/** Called with its input, plus the transport's context when it has one, such as the calling tab. */
type RpcProcedure = (input?: any, context?: any) => unknown;
interface RpcRouter {
    [key: string]: RpcProcedure | RpcRouter;
}
interface RpcRequest {
    input?: unknown;
    path: string;
}
type RpcResponse = {
    data: unknown;
} | {
    error: {
        message: string;
    };
};
/** Runs the procedure at the request's path, answering with its result or its error's message. */
declare const callRpc: (router: RpcRouter, { input, path }: RpcRequest, context?: unknown) => Promise<RpcResponse>;

export { INSTANCE_KEY_HEADER as I, callRpc as d };
export type { RpcRouter as R, RpcProcedure as a, RpcRequest as b, RpcResponse as c };
