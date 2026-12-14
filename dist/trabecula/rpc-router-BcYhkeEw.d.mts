declare const INSTANCE_KEY_HEADER = "x-instance-key";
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
declare const callRpc: (router: RpcRouter, { input, path }: RpcRequest, context?: unknown) => Promise<RpcResponse>;

export { INSTANCE_KEY_HEADER as I, callRpc as d };
export type { RpcRouter as R, RpcProcedure as a, RpcRequest as b, RpcResponse as c };
