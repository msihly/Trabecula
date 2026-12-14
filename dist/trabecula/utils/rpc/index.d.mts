import { a as RpcProcedure, b as RpcRequest } from '../../rpc-router-BcYhkeEw.mjs';
export { I as INSTANCE_KEY_HEADER, c as RpcResponse, R as RpcRouter, d as callRpc } from '../../rpc-router-BcYhkeEw.mjs';

interface RpcCallOptions {
    signal?: AbortSignal;
}
type RpcSend = (request: RpcRequest, options?: RpcCallOptions) => Promise<unknown>;
type RpcArgs<Params extends unknown[]> = [] extends Params ? [input?: Params[0], options?: RpcCallOptions] : unknown extends Params[0] ? [input?: Params[0], options?: RpcCallOptions] : [input: Params[0], options?: RpcCallOptions];
type RpcClient<Router> = {
    [Key in keyof Router]: 0 extends 1 & Router[Key] ? (input?: any, options?: RpcCallOptions) => Promise<any> : Router[Key] extends RpcProcedure ? (...args: RpcArgs<Parameters<Router[Key]>>) => Promise<Awaited<ReturnType<Router[Key]>>> : RpcClient<Router[Key]>;
};
interface HttpRpcClientOptions {
    batch?: {
        exclude?: string[];
    };
    key: string;
    url: string;
}
declare const createRpcClient: <Router>(send: RpcSend) => RpcClient<Router>;
declare const createHttpRpcClient: <Router>({ batch, key, url }: HttpRpcClientOptions) => RpcClient<Router>;

export { RpcProcedure, RpcRequest, createHttpRpcClient, createRpcClient };
export type { HttpRpcClientOptions, RpcCallOptions, RpcClient, RpcSend };
