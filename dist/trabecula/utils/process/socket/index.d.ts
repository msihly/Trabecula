import { ServerOptions } from 'socket.io';

interface SocketProcessOptions {
    /** Events each client emits that are relayed to every other client. */
    events: string[];
    /** The instance's key, which, when given, each client must send when connecting. */
    key?: string;
    port: number;
    serverOptions?: Partial<ServerOptions>;
}
/** Runs a socket.io server that relays each client's events to every other client. Given the instance's key, it accepts only clients that send it. */
declare const registerSocketProcess: (getOptions: () => Promise<SocketProcessOptions>) => void;

export { registerSocketProcess };
export type { SocketProcessOptions };
