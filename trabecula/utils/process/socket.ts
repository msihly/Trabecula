import { createServer } from "http";
import { Server, ServerOptions } from "socket.io";
import {
  checkServerShutdown,
  listenHttpServer,
  registerProcessLifecycle,
} from "trabecula/utils/process";
import { fileLog, matchesInstanceKey } from "trabecula/utils/server";

export interface SocketProcessOptions {
  events: string[];
  key: string;
  port: number;
  serverOptions?: Partial<ServerOptions>;
}

export const registerSocketProcess = (getOptions: () => Promise<SocketProcessOptions>) => {
  let io: Server;
  let server: ReturnType<typeof createServer>;

  registerProcessLifecycle({
    start: async () => {
      const { events, key, port, serverOptions } = await getOptions();

      checkServerShutdown();

      server = createServer();
      io = new Server(server, serverOptions);

      io.use((socket, next) =>
        matchesInstanceKey(socket.handshake.auth?.key, key)
          ? next()
          : next(new Error("This instance's key is missing or wrong")),
      );

      io.on("connection", (socket) => {
        socket.emit("connected");

        events.forEach((event) =>
          socket.on(event, (...args) => socket.broadcast.emit(event, ...args)),
        );
      });

      await listenHttpServer(server, port);

      fileLog(`[SOCKET] Listening on ${port}`);
    },

    stop: async () => {
      if (server?.listening)
        await new Promise<void>((resolve, reject) =>
          io.close((error) => (error ? reject(error) : resolve())),
        );
    },
  });
};
