import { app, BrowserWindow, dialog, ipcMain, NativeImage } from "electron";
import fs from "fs";
import path from "path";
import { dayjs, SERVER_STATUS_IPC, ServerProcessStatus } from "trabecula/utils/common";
import {
  getInstanceAppId,
  listOtherInstanceConfigs,
  resolveInstance,
} from "trabecula/utils/electron/instance";
import { addBadgeToIcon, makeBadgeDot } from "trabecula/utils/electron/instance-badge";
import {
  ownProcessTree,
  PROCESS_SHUTDOWN_TIMEOUT_MS,
  releaseProcessTreeForRelaunch,
  ServerManager,
  ServerManagerOptions,
  ServerProcessMessage,
} from "trabecula/utils/process";
import {
  fileLog,
  INSTANCE_TEMP_FOLDER,
  readOrCreateInstanceKey,
  setLogsPath,
} from "trabecula/utils/server";

export interface MainProcessOptions {
  appName: string;
  devPort: number;
  iconPath?: string;
  mainDir: string;
  resourcesFolder: string;
}

export const registerMainProcess = ({
  appName,
  devPort,
  iconPath,
  mainDir,
  resourcesFolder,
}: MainProcessOptions) => {
  try {
    ownProcessTree();
  } catch (error) {
    console.error("Process ownership could not be established:", error);
    app.exit(1);
  }

  const isPackaged = app.isPackaged;
  const isBundled = isPackaged || !!process.env.BUILD_DEV;

  const rootDir = path.resolve(mainDir, "..", "..");
  const folderPath = isPackaged ? process.resourcesPath : rootDir;

  const baseUrl = isBundled
    ? `file://${path.resolve(rootDir, "..", isPackaged ? "" : "build", "index.html")}`
    : `http://localhost:${devPort}${!!process.env.HMR ? "/index.hmr.html" : ""}`;

  const appDir = path.resolve(folderPath, "..");
  const instance = resolveInstance({ appDir, isPackaged });
  const instanceDir = instance.folder;
  const instanceName = instance.name;
  const instanceTitle = instanceName ? `${appName} · ${instanceName}` : appName;

  const dataDir = instanceDir ?? appDir;
  const configPath = path.resolve(dataDir, "config.json");
  const logsDir = path.resolve(dataDir, "logs", dayjs().format("YYYY-MM-DD"));
  const logsPath = path.resolve(logsDir, `${dayjs().format("HH[h]mm[m]ss[s]")}.log`);
  const tempDir = path.resolve(dataDir, INSTANCE_TEMP_FOLDER);

  let badgeColor: string = null;
  let badgeDot: NativeImage = null;
  let instanceKey: string = null;
  let relaunchAfterShutdown = false;
  let servers: ServerManager = null;
  let shutdown: Promise<void> = null;
  let shutdownComplete = false;

  const refuseLaunch = (title: string, message: string) => {
    console.error(`${message} This launch cannot start services.`);
    dialog.showErrorBox(title, message);
    app.exit(1);
  };

  app.setPath("appData", folderPath);

  if (instance.error) refuseLaunch(`${appName} can't start`, instance.error);
  else {
    app.setPath(
      "userData",
      process.platform === "win32" ? instance.userDataPath.toLowerCase() : instance.userDataPath,
    );

    if (!app.requestSingleInstanceLock())
      refuseLaunch(
        `${instanceTitle} is already running`,
        `Another ${instanceTitle} instance still holds the application lock. It may be waiting for active work to finish shutting down.`,
      );
    else {
      try {
        instanceKey = readOrCreateInstanceKey(instance.userDataPath);
      } catch (error) {
        refuseLaunch(`${instanceTitle} can't start`, `Its key couldn't be read: ${error.message}`);
      }
    }
  }

  const appId = instanceDir
    ? `${getInstanceAppId(appName, instanceDir)}.${isPackaged ? "App" : "Dev"}`
    : null;

  if (appId) app.setAppUserModelId(appId);

  app.setAppLogsPath(logsDir);

  const logsReady = setLogsPath(logsPath).catch((error) =>
    console.error("Failed to initialize file logging:", error),
  );

  if (instanceKey) {
    try {
      fs.rmSync(tempDir, { force: true, recursive: true });
    } catch (error) {
      logsReady.then(() =>
        fileLog(`${tempDir} couldn't be emptied: ${error.message}`, { type: "error" }),
      );
    }

    try {
      fs.mkdirSync(tempDir, { recursive: true });
      app.setPath("temp", tempDir);
    } catch (error) {
      instanceKey = null;
      refuseLaunch(
        `${instanceTitle} can't start`,
        `Its temp folder couldn't be made: ${error.message}`,
      );
    }
  }

  process.env.TEMP = tempDir;
  process.env.TMP = tempDir;

  ipcMain.handle("getConfigPath", () => configPath);
  ipcMain.handle("getInstanceKey", () => instanceKey);
  ipcMain.handle("getInstanceName", () => instanceName);
  ipcMain.handle(SERVER_STATUS_IPC.get, () => servers?.getStatuses() ?? []);

  const applyInstanceBadge = (window: BrowserWindow) => {
    if (process.platform === "win32" && !window.isDestroyed())
      window.setOverlayIcon(badgeDot, badgeDot ? instanceTitle : "");
  };

  const relaunchCommand = [process.execPath, ...process.argv.slice(1)]
    .map((arg) => `"${arg}"`)
    .join(" ");

  if (appId)
    app.on("browser-window-created", (_, window) => {
      const suffix = ` · ${instanceName}`;

      window.on("page-title-updated", (event, title) => {
        if (title.endsWith(suffix)) return;

        event.preventDefault();
        window.setTitle(`${title}${suffix}`);
      });

      if (process.platform === "win32") {
        if (iconPath) window.setIcon(iconPath);

        window.setAppDetails({
          appIconPath: iconPath ?? process.execPath,
          appId,
          relaunchCommand,
          relaunchDisplayName: instanceTitle,
        });
      }

      window.on("show", () => applyInstanceBadge(window));
      applyInstanceBadge(window);
    });

  const setInstanceBadge = (color: string | null) => {
    badgeDot = color ? makeBadgeDot(color, 16) : null;
    badgeColor = badgeDot ? color : null;
    BrowserWindow.getAllWindows().forEach(applyInstanceBadge);
  };

  const addInstanceBadge = (icon: NativeImage) =>
    badgeColor ? addBadgeToIcon(icon, badgeColor) : icon;

  app.on("before-quit", (event) => {
    if (shutdownComplete) return;

    event.preventDefault();

    shutdown ??= (async () => {
      const deadline = setTimeout(() => {
        fileLog("Shutdown deadline exceeded; terminating the owned process tree.", {
          type: "error",
        });
        app.exit(1);
      }, PROCESS_SHUTDOWN_TIMEOUT_MS);

      try {
        await servers?.stop();

        if (relaunchAfterShutdown) {
          if (process.connected)
            await new Promise<void>((resolve, reject) =>
              process.send({ type: "relaunch" } satisfies ServerProcessMessage, (error) =>
                error ? reject(error) : resolve(),
              ),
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
    })().catch((error) => {
      fileLog(`Shutdown failed: ${error.message}`, { type: "error" });
      app.exit(1);
    });
  });

  process.on("SIGINT", () => app.quit());
  process.on("SIGTERM", () => app.quit());

  process.on("disconnect", () => app.quit());

  process.on("message", (message: ServerProcessMessage) => {
    if (message?.type === "stop") app.quit();
  });

  const broadcastServerStatuses = (statuses: ServerProcessStatus[]) =>
    BrowserWindow.getAllWindows().forEach((window) =>
      window.webContents.send(SERVER_STATUS_IPC.changed, statuses),
    );

  const relaunch = () => {
    relaunchAfterShutdown = true;
    app.quit();
  };

  const startServers = ({
    mainRequestHandlers,
    stages,
  }: Pick<ServerManagerOptions, "mainRequestHandlers" | "stages">) => {
    if (!instanceKey) {
      fileLog("This launch was refused, so its services don't start.", { type: "error" });
      return null;
    }

    servers = new ServerManager({
      appDir,
      base: isPackaged
        ? path.join(process.resourcesPath, "extraResources", resourcesFolder, "server")
        : mainDir,
      configPath,
      instanceKey,
      isPackaged,
      logsPath,
      mainRequestHandlers,
      onStatusChange: broadcastServerStatuses,
      resourcesPath: process.resourcesPath,
      stages,
    });

    servers.start().catch((error) => {
      fileLog(`Server startup failed: ${error.message}`, { type: "error" });
    });

    return servers;
  };

  return {
    addInstanceBadge,
    appDir,
    baseUrl,
    configPath,
    folderPath,
    getServers: () => servers,
    instanceDir,
    instanceKey,
    instanceName,
    instanceTitle,
    isBundled,
    isPackaged,
    isShuttingDown: () => !!shutdown,
    listOtherInstanceConfigs: () => listOtherInstanceConfigs(instance.instances, instance.name),
    logsPath,
    logsReady,
    relaunch,
    setInstanceBadge,
    startServers,
  };
};
