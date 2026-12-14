import { ServerOptions } from 'socket.io';

interface SocketProcessOptions {
    events: string[];
    key: string;
    port: number;
    serverOptions?: Partial<ServerOptions>;
}
declare const registerSocketProcess: (getOptions: () => Promise<SocketProcessOptions>) => void;

export { registerSocketProcess };
export type { SocketProcessOptions };
