import {
  PROCESS_SHUTDOWN_TIMEOUT_MS,
  ServerManager,
  ownProcessTree,
  releaseProcessTreeForRelaunch
} from "../../chunk-TRUQHEGZ.mjs";
import {
  INSTANCES_FILE,
  INSTANCE_TEMP_FOLDER,
  checkFileExists,
  fileLog,
  getInstanceId,
  getInstancesExample,
  hasInstance,
  readInstanceBuild,
  readInstances,
  readOrCreateInstanceKey,
  setLogsPath
} from "../../chunk-YNK45SPB.mjs";
import {
  SERVER_STATUS_IPC,
  dayjs
} from "../../chunk-B3ID2K5C.mjs";
import {
  __async
} from "../../chunk-5Q6I7MMU.mjs";

// trabecula/utils/electron/main-process.ts
import { app, BrowserWindow, dialog, ipcMain } from "electron";
import fs2 from "fs";
import path2 from "path";

// trabecula/utils/electron/instance.ts
import fs from "fs";
import path from "path";
var INSTANCE_ARG = "--instance=";
var getInstanceAppId = (appName, folder) => `${appName}.${getInstanceId(folder)}`;
var resolveInstance = ({
  appDir,
  folderPath,
  isPackaged
}) => {
  var _a, _b, _c;
  const arg = (_a = process.argv.find((value) => value.startsWith(INSTANCE_ARG))) == null ? void 0 : _a.slice(INSTANCE_ARG.length);
  const standaloneName = path.basename(appDir);
  let folder = null;
  let instances = {};
  let isStandalone = false;
  let name = null;
  let userDataPath = null;
  try {
    if (isPackaged) {
      const build = readInstanceBuild(appDir);
      folder = appDir;
      isStandalone = !build;
      name = (_b = build == null ? void 0 : build.name) != null ? _b : standaloneName;
      instances = (_c = build == null ? void 0 : build.instances) != null ? _c : { [name]: appDir };
      userDataPath = path.resolve(build ? appDir : folderPath, "userData");
    } else if (!fs.existsSync(path.resolve(appDir, INSTANCES_FILE))) {
      if (arg !== void 0)
        throw new Error(
          `"${arg}" can't be run, as ${appDir} has no instances.json, which names each instance's folder, such as ${getInstancesExample(arg)}.`
        );
      folder = appDir;
      isStandalone = true;
      name = standaloneName;
      instances = { [name]: appDir };
      userDataPath = path.resolve(folderPath, "userData");
    } else {
      const definitions = readInstances(appDir);
      name = arg != null ? arg : definitions.dev;
      if (!name)
        throw new Error(`Name the instance to run, or set "dev" in ${appDir}'s instances.json.`);
      else if (!hasInstance(definitions.instances, name))
        throw new Error(`"${name}" isn't one of the instances in ${appDir}'s instances.json.`);
      folder = definitions.instances[name];
      instances = definitions.instances;
      userDataPath = path.resolve(folder, "userData");
    }
    fs.mkdirSync(userDataPath, { recursive: true });
    return {
      error: null,
      folder: path.resolve(folder),
      instances,
      isStandalone,
      name,
      userDataPath
    };
  } catch (error) {
    return {
      error: error.message,
      folder: null,
      instances,
      isStandalone: false,
      name: null,
      userDataPath: null
    };
  }
};
var listOtherInstanceConfigs = (instances, ownName) => __async(null, null, function* () {
  const configs = [];
  for (const [name, folder] of Object.entries(instances)) {
    const configPath = path.resolve(folder, "config.json");
    if (name !== ownName && (yield checkFileExists(configPath))) configs.push({ configPath, name });
  }
  return configs;
});

// trabecula/utils/electron/instance-badge.ts
import { nativeImage } from "electron";
import { deflateSync } from "zlib";
var RING_COLOR = [255, 255, 255];
var CRC_TABLE = Array.from({ length: 256 }, (_, index) => {
  let crc = index;
  for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? 3988292384 ^ crc >>> 1 : crc >>> 1;
  return crc >>> 0;
});
var crc32 = (buffer) => {
  let crc = 4294967295;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 255] ^ crc >>> 8;
  return (crc ^ 4294967295) >>> 0;
};
var makePngChunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const length = Buffer.alloc(4);
  const checksum = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
};
var parseHexColor = (color) => {
  var _a, _b;
  const hex = (_b = /^#([\da-f]{3}|[\da-f]{6})$/i.exec((_a = color == null ? void 0 : color.trim()) != null ? _a : "")) == null ? void 0 : _b[1];
  if (!hex) return null;
  const digits = hex.length === 3 ? [...hex].map((digit) => digit + digit) : hex.match(/../g);
  return digits.map((pair) => parseInt(pair, 16));
};
var makeDotPng = (rgb, size) => {
  const center = (size - 1) / 2;
  const radius = size / 2;
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 4);
    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x - center, y - center);
      if (distance <= radius) {
        const [red, green, blue] = distance > radius - 1.5 ? RING_COLOR : rgb;
        row.set([red, green, blue, 255], 1 + x * 4);
      }
    }
    rows.push(row);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makePngChunk("IHDR", header),
    makePngChunk("IDAT", deflateSync(Buffer.concat(rows))),
    makePngChunk("IEND", Buffer.alloc(0))
  ]);
};
var makeBadgeDot = (color, size) => {
  const rgb = parseHexColor(color);
  if (!rgb) {
    fileLog(`Instance badge color "${color}" isn't a #rgb or #rrggbb color.`, { type: "error" });
    return null;
  }
  return nativeImage.createFromBuffer(makeDotPng(rgb, size));
};
var addBadgeToIcon = (icon, color) => {
  const { height, width } = icon.getSize();
  const size = Math.round(Math.min(width, height) * 0.55);
  if (icon.isEmpty() || size < 6) return icon;
  const dot = makeBadgeDot(color, size);
  if (!dot) return icon;
  const dotPixels = dot.toBitmap();
  const pixels = icon.toBitmap();
  if (pixels.length !== width * height * 4 || dotPixels.length !== size * size * 4) {
    fileLog(`The ${width}x${height} icon's pixels can't take a badge.`, { type: "error" });
    return icon;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const from = (y * size + x) * 4;
      if (dotPixels.readUInt32LE(from))
        dotPixels.copy(
          pixels,
          ((height - size + y) * width + (width - size + x)) * 4,
          from,
          from + 4
        );
    }
  }
  return nativeImage.createFromBitmap(pixels, { height, width });
};

// trabecula/utils/electron/main-process.ts
var registerMainProcess = ({
  appName,
  devPort,
  mainDir,
  resourcesFolder
}) => {
  try {
    ownProcessTree();
  } catch (error) {
    console.error("Process ownership could not be established:", error);
    app.exit(1);
  }
  const isPackaged = app.isPackaged;
  const isBundled = isPackaged || !!process.env.BUILD_DEV;
  const rootDir = path2.resolve(mainDir, "..", "..");
  const folderPath = isPackaged ? process.resourcesPath : rootDir;
  const baseUrl = isBundled ? `file://${path2.resolve(rootDir, "..", isPackaged ? "" : "build", "index.html")}` : `http://localhost:${devPort}${!!process.env.HMR ? "/index.hmr.html" : ""}`;
  const appDir = path2.resolve(folderPath, "..");
  const instance = resolveInstance({ appDir, folderPath, isPackaged });
  const instanceDir = instance.folder;
  const instanceName = instance.isStandalone ? null : instance.name;
  const instanceTitle = instanceName ? `${appName} \xB7 ${instanceName}` : appName;
  const dataDir = instanceDir != null ? instanceDir : appDir;
  const configPath = path2.resolve(dataDir, "config.json");
  const logsDir = path2.resolve(dataDir, "logs", dayjs().format("YYYY-MM-DD"));
  const logsPath = path2.resolve(logsDir, `${dayjs().format("HH[h]mm[m]ss[s]")}.log`);
  const tempDir = path2.resolve(dataDir, INSTANCE_TEMP_FOLDER);
  let badgeColor = null;
  let badgeDot = null;
  let instanceKey = null;
  let relaunchAfterShutdown = false;
  let servers = null;
  let shutdown = null;
  let shutdownComplete = false;
  const refuseLaunch = (title, message) => {
    console.error(`${message} This launch cannot start services.`);
    dialog.showErrorBox(title, message);
    app.exit(1);
  };
  app.setPath("appData", folderPath);
  if (instance.error) refuseLaunch(`${appName} can't start`, instance.error);
  else {
    app.setPath(
      "userData",
      process.platform === "win32" ? instance.userDataPath.toLowerCase() : instance.userDataPath
    );
    if (!app.requestSingleInstanceLock())
      refuseLaunch(
        `${instanceTitle} is already running`,
        `Another ${instanceTitle} instance still holds the application lock. It may be waiting for active work to finish shutting down.`
      );
    else {
      try {
        instanceKey = readOrCreateInstanceKey(instance.userDataPath);
      } catch (error) {
        refuseLaunch(`${instanceTitle} can't start`, `Its key couldn't be read: ${error.message}`);
      }
    }
  }
  const appId = instanceDir ? getInstanceAppId(appName, instanceDir) : null;
  if (appId) app.setAppUserModelId(appId);
  app.setAppLogsPath(logsDir);
  const logsReady = setLogsPath(logsPath).catch(
    (error) => console.error("Failed to initialize file logging:", error)
  );
  if (instanceKey) {
    try {
      fs2.rmSync(tempDir, { force: true, recursive: true });
    } catch (error) {
      logsReady.then(
        () => fileLog(`${tempDir} couldn't be emptied: ${error.message}`, { type: "error" })
      );
    }
    try {
      fs2.mkdirSync(tempDir, { recursive: true });
      app.setPath("temp", tempDir);
    } catch (error) {
      instanceKey = null;
      refuseLaunch(
        `${instanceTitle} can't start`,
        `Its temp folder couldn't be made: ${error.message}`
      );
    }
  }
  process.env.TEMP = tempDir;
  process.env.TMP = tempDir;
  ipcMain.handle("getConfigPath", () => configPath);
  ipcMain.handle("getInstanceKey", () => instanceKey);
  ipcMain.handle("getInstanceName", () => instanceName);
  ipcMain.handle(SERVER_STATUS_IPC.get, () => {
    var _a;
    return (_a = servers == null ? void 0 : servers.getStatuses()) != null ? _a : [];
  });
  const applyInstanceBadge = (window) => {
    if (process.platform === "win32" && !window.isDestroyed())
      window.setOverlayIcon(badgeDot, badgeDot ? instanceTitle : "");
  };
  const relaunchCommand = [process.execPath, ...process.argv.slice(1)].map((arg) => `"${arg}"`).join(" ");
  if (appId)
    app.on("browser-window-created", (_, window) => {
      if (instanceName) {
        const suffix = ` \xB7 ${instanceName}`;
        window.on("page-title-updated", (event, title) => {
          if (title.endsWith(suffix)) return;
          event.preventDefault();
          window.setTitle(`${title}${suffix}`);
        });
      }
      if (process.platform === "win32")
        window.setAppDetails({
          appIconPath: process.execPath,
          appId,
          relaunchCommand,
          relaunchDisplayName: instanceTitle
        });
      window.on("show", () => applyInstanceBadge(window));
      applyInstanceBadge(window);
    });
  const setInstanceBadge = (color) => {
    badgeDot = color ? makeBadgeDot(color, 16) : null;
    badgeColor = badgeDot ? color : null;
    BrowserWindow.getAllWindows().forEach(applyInstanceBadge);
  };
  const addInstanceBadge = (icon) => badgeColor ? addBadgeToIcon(icon, badgeColor) : icon;
  app.on("before-quit", (event) => {
    if (shutdownComplete) return;
    event.preventDefault();
    shutdown != null ? shutdown : shutdown = (() => __async(null, null, function* () {
      const deadline = setTimeout(() => {
        fileLog("Shutdown deadline exceeded; terminating the owned process tree.", {
          type: "error"
        });
        app.exit(1);
      }, PROCESS_SHUTDOWN_TIMEOUT_MS);
      try {
        yield servers == null ? void 0 : servers.stop();
        if (relaunchAfterShutdown) {
          if (process.connected)
            yield new Promise(
              (resolve, reject) => process.send(
                { type: "relaunch" },
                (error) => error ? reject(error) : resolve()
              )
            );
          else {
            releaseProcessTreeForRelaunch();
            app.relaunch();
          }
        }
        shutdownComplete = true;
        app.exit(0);
      } finally {
        clearTimeout(deadline);
      }
    }))().catch((error) => {
      fileLog(`Shutdown failed: ${error.message}`, { type: "error" });
      app.exit(1);
    });
  });
  process.on("SIGINT", () => app.quit());
  process.on("SIGTERM", () => app.quit());
  process.on("disconnect", () => app.quit());
  process.on("message", (message) => {
    if ((message == null ? void 0 : message.type) === "stop") app.quit();
  });
  const broadcastServerStatuses = (statuses) => BrowserWindow.getAllWindows().forEach(
    (window) => window.webContents.send(SERVER_STATUS_IPC.changed, statuses)
  );
  const relaunch = () => {
    relaunchAfterShutdown = true;
    app.quit();
  };
  const startServers = ({
    mainRequestHandlers,
    stages
  }) => {
    if (!instanceKey) {
      fileLog("This launch was refused, so its services don't start.", { type: "error" });
      return null;
    }
    servers = new ServerManager({
      appDir,
      base: isPackaged ? path2.join(process.resourcesPath, "extraResources", resourcesFolder, "server") : mainDir,
      configPath,
      instanceKey,
      isPackaged,
      logsPath,
      mainRequestHandlers,
      onStatusChange: broadcastServerStatuses,
      resourcesPath: process.resourcesPath,
      stages
    });
    servers.start().catch((error) => {
      fileLog(`Server startup failed: ${error.message}`, { type: "error" });
    });
    return servers;
  };
  return {
    addInstanceBadge,
    baseUrl,
    configPath,
    folderPath,
    getServers: () => servers,
    /** The instance's folder, holding its config, logs, and temp files, its user data and key unless it runs standalone, and for a build, the app. */
    instanceDir,
    /** The key the instance's servers require of their clients. */
    instanceKey,
    /** The instance's name, or null for a standalone run. */
    instanceName,
    /** The app's name followed by the instance's name, or the app's name alone for a standalone run. */
    instanceTitle,
    isBundled,
    isPackaged,
    isShuttingDown: () => !!shutdown,
    /** Every other instance's config file that exists, in the order the instances are listed, with each instance's name. */
    listOtherInstanceConfigs: () => listOtherInstanceConfigs(instance.instances, instance.name),
    logsPath,
    /** Settles once file logging is set up, or has failed and falls back to the console. */
    logsReady,
    relaunch,
    setInstanceBadge,
    startServers
  };
};
export {
  registerMainProcess
};
//# sourceMappingURL=index.mjs.map