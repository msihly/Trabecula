import * as http from 'http';
import { IncomingMessage, ServerResponse } from 'http';
import { RpcRouter } from '../../rpc/index.mjs';

declare const createRpcServer: (router: RpcRouter, key: string) => http.Server<typeof IncomingMessage, typeof ServerResponse>;

export { createRpcServer };
