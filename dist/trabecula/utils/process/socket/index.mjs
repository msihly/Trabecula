import {
  checkServerShutdown,
  listenHttpServer,
  registerProcessLifecycle
} from "../../../chunk-XJFDUYSD.mjs";
import {
  fileLog,
  matchesInstanceKey
} from "../../../chunk-JTEEY7Z3.mjs";
import "../../../chunk-CA5WSLL7.mjs";
import "../../../chunk-TDTQKTIU.mjs";
import {
  __async
} from "../../../chunk-5Q6I7MMU.mjs";

// trabecula/utils/process/socket.ts
import { createServer } from "http";
import { Server } from "socket.io";
var registerSocketProcess = (getOptions) => {
  let io;
  let server;
  registerProcessLifecycle({
    start: () => __async(null, null, function* () {
      const { events, key, port, serverOptions } = yield getOptions();
      checkServerShutdown();
      server = createServer();
      io = new Server(server, serverOptions);
      io.use(
        (socket, next) => {
          var _a;
          return matchesInstanceKey((_a = socket.handshake.auth) == null ? void 0 : _a.key, key) ? next() : next(new Error("This instance's key is missing or wrong"));
        }
      );
      io.on("connection", (socket) => {
        socket.emit("connected");
        events.forEach(
          (event) => socket.on(event, (...args) => socket.broadcast.emit(event, ...args))
        );
      });
      yield listenHttpServer(server, port);
      fileLog(`[SOCKET] Listening on ${port}`);
    }),
    stop: () => __async(null, null, function* () {
      if (server == null ? void 0 : server.listening)
        yield new Promise(
          (resolve, reject) => io.close((error) => error ? reject(error) : resolve())
        );
    })
  });
};
export {
  registerSocketProcess
};
//# sourceMappingURL=index.mjs.map