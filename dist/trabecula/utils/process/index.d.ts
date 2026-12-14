import { Server } from 'http';
export { S as ServerManager, a as ServerManagerOptions, b as ServerProcessDef } from '../../server-manager-Der6H8vw.js';
import '../../server-status--9XlPe9S.js';

interface MainRequest {
    args: unknown;
    result: unknown;
}
type MainRequestHandlers<Requests extends Record<keyof Requests, MainRequest>> = {
    [Action in keyof Requests]: (args: Requests[Action]["args"]) => Requests[Action]["result"] | Promise<Requests[Action]["result"]>;
};
interface ServerProcessMessage {
    action?: string;
    args?: unknown;
    data?: unknown;
    error?: string;
    message?: string;
    requestId?: string;
    type: "config-reloaded" | "error" | "main-request" | "main-response" | "ready" | "relaunch" | "reload-config" | "shutdown-error" | "start" | "startup-progress" | "stop";
    uri?: string;
}
declare const serverShutdownSignal: AbortSignal;
declare const checkServerShutdown: () => void;
declare const closeHttpServer: (server?: Server) => Promise<void>;
declare const isServerStopping: () => boolean;
declare const listenHttpServer: (server: Server, port: number) => Promise<void>;
declare const makeMainRequester: <Requests extends Record<keyof Requests, MainRequest>>() => <Action extends keyof Requests & string>(action: Action, args: Requests[Action]["args"]) => Promise<Requests[Action]["result"]>;
declare const reportStartupProgress: (message: string) => void;
declare const registerProcessLifecycle: ({ reload, start, stop, }: {
    reload?: () => Promise<void>;
    start: (message: ServerProcessMessage) => Promise<Pick<ServerProcessMessage, "uri"> | void>;
    stop: () => Promise<void>;
}) => void;

declare const PROCESS_SHUTDOWN_TIMEOUT_MS = 30000;
declare const ownProcessTree: () => void;
declare const releaseProcessTreeForRelaunch: () => void;

export { PROCESS_SHUTDOWN_TIMEOUT_MS, checkServerShutdown, closeHttpServer, isServerStopping, listenHttpServer, makeMainRequester, ownProcessTree, registerProcessLifecycle, releaseProcessTreeForRelaunch, reportStartupProgress, serverShutdownSignal };
export type { MainRequest, MainRequestHandlers, ServerProcessMessage };
