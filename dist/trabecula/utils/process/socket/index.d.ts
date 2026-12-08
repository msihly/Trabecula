import { ServerOptions } from 'socket.io';

interface SocketProcessOptions {
    /** Events each client emits that are relayed to every other client. */
    events: string[];
    /** The instance's key, which each client must send when connecting. */
    key: string;
    port: number;
    serverOptions?: Partial<ServerOptions>;
}
/** Runs a socket.io server that relays each client's events to every other client, accepting only clients that send the instance's key. */
declare const registerSocketProcess: (getOptions: () => Promise<SocketProcessOptions>) => void;

export { registerSocketProcess };
export type { SocketProcessOptions };
