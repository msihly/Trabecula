import * as http from 'http';
import { IncomingMessage, ServerResponse } from 'http';
import { RpcRouter } from '../../rpc/index.mjs';

/**
 * Serves a router's procedures as `POST /<path>`, with the input as the JSON body, only to clients that send the instance's key.
 * `POST /?batch=1` takes an array of requests and answers once all of them settle, in order.
 */
declare const createRpcServer: (router: RpcRouter, key: string) => http.Server<typeof IncomingMessage, typeof ServerResponse>;

export { createRpcServer };
