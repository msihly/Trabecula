import * as _socket_io_component_emitter from '@socket.io/component-emitter';
import { Socket } from 'socket.io-client';

type SocketListener = (...args: any[]) => void;
interface SocketClientOptions {
    getKey: () => string;
    getPort: () => number;
    log: (message: string, type: "debug" | "error") => void;
}
declare class SocketClient<Events extends {
    [Event in keyof Events]: SocketListener;
}, EmitEvent extends Extract<keyof Events, string> = Extract<keyof Events, string>> {
    private readonly options;
    private listeners;
    private port;
    private socket;
    constructor(options: SocketClientOptions);
    connect(): Socket<_socket_io_component_emitter.DefaultEventsMap, _socket_io_component_emitter.DefaultEventsMap>;
    disconnect(): void;
    emit<Event extends EmitEvent>(event: Event, ...args: Parameters<Events[Event]>): void;
    emitVolatile<Event extends EmitEvent>(event: Event, ...args: Parameters<Events[Event]>): void;
    isConnected(): boolean;
    off<Event extends Extract<keyof Events, string>>(event: Event, listener: SocketListener): void;
    on<Event extends Extract<keyof Events, string>>(event: Event, listener: (...args: Parameters<Events[Event]>) => void): void;
    reconnect(): void;
}

export { SocketClient };
export type { SocketClientOptions };
