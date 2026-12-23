import { NativeImage } from 'electron';
import { ServerManager, ServerManagerOptions } from '../process/index.mjs';
import '../../server-status--9XlPe9S.mjs';

interface MainProcessOptions {
    appName: string;
    devPort: number;
    iconPath?: string;
    mainDir: string;
    resourcesFolder: string;
}
declare const registerMainProcess: ({ appName, devPort, iconPath, mainDir, resourcesFolder, }: MainProcessOptions) => {
    addInstanceBadge: (icon: NativeImage) => Electron.NativeImage;
    appDir: string;
    baseUrl: string;
    configPath: string;
    folderPath: string;
    getServers: () => ServerManager;
    instanceDir: string;
    instanceKey: string;
    instanceName: string;
    instanceTitle: string;
    isBundled: boolean;
    isPackaged: boolean;
    isShuttingDown: () => boolean;
    listOtherInstanceConfigs: () => Promise<{
        configPath: string;
        name: string;
    }[]>;
    logsPath: string;
    logsReady: Promise<void>;
    relaunch: () => void;
    setInstanceBadge: (color: string | null) => void;
    startServers: ({ mainRequestHandlers, stages, }: Pick<ServerManagerOptions, "mainRequestHandlers" | "stages">) => ServerManager;
};

export { registerMainProcess };
export type { MainProcessOptions };
