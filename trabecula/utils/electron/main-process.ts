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
  /** Names the app in its lock dialog and instance titles. */
  appName: string;
  /** Port of the development server that unbundled runs load windows from. */
  devPort: number;
  /** Folder of the built main script, which also holds the server bundles in development. */
  mainDir: string;
  /** Folder under `extraResources` holding the packaged server bundles. */
  resourcesFolder: string;
}

/** Owns the app's process tree, its instance's lock, paths, and logs, and stops its servers on quit. */
export const registerMainProcess = ({
  appName,
  devPort,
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
  // A launch refused before it has an instance is known by the app's name alone.
  const instanceTitle = instanceName ? `${appName} · ${instanceName}` : appName;

  // A launch refused before it has an instance logs beside the app.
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

  /** Ends a launch that can't start services, saying why. */
  const refuseLaunch = (title: string, message: string) => {
    console.error(`${message} This launch cannot start services.`);
    dialog.showErrorBox(title, message);
    app.exit(1);
  };

  app.setPath("appData", folderPath);

  if (instance.error) refuseLaunch(`${appName} can't start`, instance.error);
  else {
    // Electron keys the lock on the user data folder, so each instance's lock is its own, spelled in lower case on Windows so every spelling of its folder shares it.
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

  const appId = instanceDir ? getInstanceAppId(appName, instanceDir) : null;

  // Each instance's windows group on the taskbar apart from other instances'.
  if (appId) app.setAppUserModelId(appId);

  app.setAppLogsPath(logsDir);

  const logsReady = setLogsPath(logsPath).catch((error) =>
    console.error("Failed to initialize file logging:", error),
  );

  // Only the run holding the instance's lock empties its temp folder of what a killed run left, then makes it Electron's temp folder.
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

  // The app, its servers, and every program they start keep their temp files in the instance's folder, as Node and Windows programs take their temp folder from TEMP and TMP.
  process.env.TEMP = tempDir;
  process.env.TMP = tempDir;

  ipcMain.handle("getConfigPath", () => configPath);
  ipcMain.handle("getInstanceKey", () => instanceKey);
  ipcMain.handle("getInstanceName", () => instanceName);
  ipcMain.handle(SERVER_STATUS_IPC.get, () => servers?.getStatuses() ?? []);

  /** Shows the instance's badge on the window's taskbar button on Windows, which alone has overlay icons, or clears it without a badge. */
  const applyInstanceBadge = (window: BrowserWindow) => {
    if (process.platform === "win32" && !window.isDestroyed())
      window.setOverlayIcon(badgeDot, badgeDot ? instanceTitle : "");
  };

  /** The command that started this launch, which a pinned taskbar group of the instance runs to start it again. */
  const relaunchCommand = [process.execPath, ...process.argv.slice(1)]
    .map((arg) => `"${arg}"`)
    .join(" ");

  // The instance's windows relaunch it from a pinned taskbar group, show its badge whenever they're shown, and end their titles with its name.
  if (appId)
    app.on("browser-window-created", (_, window) => {
      const suffix = ` · ${instanceName}`;

      window.on("page-title-updated", (event, title) => {
        if (title.endsWith(suffix)) return;

        event.preventDefault();
        window.setTitle(`${title}${suffix}`);
      });

      if (process.platform === "win32")
        window.setAppDetails({
          appIconPath: process.execPath,
          appId,
          relaunchCommand,
          relaunchDisplayName: instanceTitle,
        });

      window.on("show", () => applyInstanceBadge(window));
      applyInstanceBadge(window);
    });

  /** Shows a dot of the color on the instance's taskbar buttons, or none for null or an invalid color. */
  const setInstanceBadge = (color: string | null) => {
    badgeDot = color ? makeBadgeDot(color, 16) : null;
    badgeColor = badgeDot ? color : null;
    BrowserWindow.getAllWindows().forEach(applyInstanceBadge);
  };

  /** The icon with the instance's badge, or the icon itself without one. */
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

  // A parent connected over IPC, which also performs relaunches, can stop the app too.
  process.on("disconnect", () => app.quit());

  process.on("message", (message: ServerProcessMessage) => {
    if (message?.type === "stop") app.quit();
  });

  const broadcastServerStatuses = (statuses: ServerProcessStatus[]) =>
    BrowserWindow.getAllWindows().forEach((window) =>
      window.webContents.send(SERVER_STATUS_IPC.changed, statuses),
    );

  /** Quits, stopping the servers first, then starts the app again. */
  const relaunch = () => {
    relaunchAfterShutdown = true;
    app.quit();
  };

  const startServers = ({
    mainRequestHandlers,
    stages,
  }: Pick<ServerManagerOptions, "mainRequestHandlers" | "stages">) => {
    // A refused launch has no key, so it never starts services, even before Electron has exited.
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
    /** The app's folder, the repository for a run from source or the executable's folder for a build, which every instance run from it shares. */
    appDir,
    baseUrl,
    configPath,
    folderPath,
    getServers: () => servers,
    /** The instance's folder, holding its config, logs, temp files, user data, and key, and for a build, the app. */
    instanceDir,
    /** The key the instance's servers require of their clients. */
    instanceKey,
    /** The instance's name, or null for a launch refused before it has one. */
    instanceName,
    /** The app's name followed by the instance's name, or the app's name alone for a launch refused before it has one. */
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
    startServers,
  };
};
