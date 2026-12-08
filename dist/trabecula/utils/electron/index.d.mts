import { NativeImage } from 'electron';
import { ServerManager, ServerManagerOptions } from '../process/index.mjs';
import '../../server-status-B46yR_M4.mjs';

interface MainProcessOptions {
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
declare const registerMainProcess: ({ appName, devPort, mainDir, resourcesFolder, }: MainProcessOptions) => {
    addInstanceBadge: (icon: NativeImage) => Electron.NativeImage;
    /** The app's folder, the repository for a run from source or the executable's folder for a build, which every instance run from it shares. */
    appDir: string;
    baseUrl: string;
    configPath: string;
    folderPath: string;
    getServers: () => ServerManager;
    /** The instance's folder, holding its config, logs, temp files, user data, and key, and for a build, the app. */
    instanceDir: string;
    /** The key the instance's servers require of their clients. */
    instanceKey: string;
    /** The instance's name, or null for a launch refused before it has one. */
    instanceName: string;
    /** The app's name followed by the instance's name, or the app's name alone for a launch refused before it has one. */
    instanceTitle: string;
    isBundled: boolean;
    isPackaged: boolean;
    isShuttingDown: () => boolean;
    /** Every other instance's config file that exists, in the order the instances are listed, with each instance's name. */
    listOtherInstanceConfigs: () => Promise<{
        configPath: string;
        name: string;
    }[]>;
    logsPath: string;
    /** Settles once file logging is set up, or has failed and falls back to the console. */
    logsReady: Promise<void>;
    relaunch: () => void;
    setInstanceBadge: (color: string | null) => void;
    startServers: ({ mainRequestHandlers, stages, }: Pick<ServerManagerOptions, "mainRequestHandlers" | "stages">) => ServerManager;
};

export { registerMainProcess };
export type { MainProcessOptions };
