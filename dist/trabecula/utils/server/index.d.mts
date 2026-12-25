import { RpcClient } from '../rpc/index.mjs';
export { default as md5File } from 'md5-file';
import '../../rpc-router-BcYhkeEw.mjs';

declare const checkFileExists: (path: string) => Promise<boolean>;
type TreeNode = {
    children: TreeNode[];
    name: string;
};
declare const createTree: (paths: string[]) => TreeNode[];
declare const deleteFile: (path: string, copiedPath?: string) => Promise<{
    data?: boolean;
    error?: string;
    success: boolean;
}>;
declare const dirToFilePaths: (dirPath: string, filterFn?: (filePath: string) => boolean) => Promise<string[]>;
declare const dirToFolderPaths: (dirPath: string) => Promise<string[]>;
declare const extendFileName: (fileName: string, ext: string) => string;
declare const isWithinFolder: (parent: string, child: string) => boolean;
declare const makeFolder: (path: string) => Promise<string>;
declare const removeEmptyFolders: (dirPath?: string, options?: {
    excludedPaths?: string[];
    hardDelete?: boolean;
}) => Promise<void>;

type InstanceMap = Record<string, string>;
interface InstanceBuild {
    folder?: string;
    instances: InstanceMap;
    name: string;
}
interface InstanceDefinitions {
    instances: InstanceMap;
}
interface InstanceResources {
    folders: string[];
    ports: number[];
}
interface OtherInstanceResources {
    name: string;
    resources: InstanceResources;
}
declare const APP_FILES_FILE = "app-files.json";
declare const INSTANCE_BUILD_FILE = "instance.json";
declare const INSTANCE_KEY_FILE = "instance.key";
declare const INSTANCE_TEMP_FOLDER = "temp";
declare const INSTANCES_FILE = "instances.json";
declare const hasInstance: (instances: InstanceMap, name: string) => any;
declare const getInstanceId: (folder: string) => string;
declare const getInstanceKey: () => string;
declare const getInstanceTempPath: (folderName: string) => string;
declare const isSamePath: (a: string, b: string) => boolean;
declare const matchesInstanceKey: (given: unknown, key: string) => boolean;
declare const readInstanceBuild: (appDir: string) => InstanceBuild;
declare const getInstancesExample: (name?: string) => string;
declare const readInstances: (repoDir: string) => InstanceDefinitions;
declare const ensureInstance: (repoDir: string, name: string) => Promise<InstanceDefinitions>;
declare const readOrCreateInstanceKey: (folder: string) => string;
declare const connectInstance: <Router>({ defaultPort, folder, }: {
    defaultPort: number;
    folder: string;
}) => Promise<RpcClient<Router>>;
declare const installBuild: ({ from, instances, name, }: {
    from: string;
    instances: InstanceMap;
    name: string;
}) => Promise<void>;
declare const findInstanceClash: (own: InstanceResources, others: OtherInstanceResources[]) => string;
declare const pickInstancePorts: <Ports extends Record<string, number>>(ports: Ports, usedPorts: number[], step?: number) => Ports;
declare const pickInstanceColor: (usedColors: string[]) => string;

declare const setLogsPath: (filePath: string) => Promise<void>;
declare const fileLog: (args: any | any[], options?: {
    type: "debug" | "error" | "warn";
}) => Promise<void>;
declare const makePerfLog: (logTag: string, toFile?: boolean) => {
    perfLog: (logStr: string) => void;
    perfLogTotal: (logStr: string) => void;
};

export { APP_FILES_FILE, INSTANCES_FILE, INSTANCE_BUILD_FILE, INSTANCE_KEY_FILE, INSTANCE_TEMP_FOLDER, checkFileExists, connectInstance, createTree, deleteFile, dirToFilePaths, dirToFolderPaths, ensureInstance, extendFileName, fileLog, findInstanceClash, getInstanceId, getInstanceKey, getInstanceTempPath, getInstancesExample, hasInstance, installBuild, isSamePath, isWithinFolder, makeFolder, makePerfLog, matchesInstanceKey, pickInstanceColor, pickInstancePorts, readInstanceBuild, readInstances, readOrCreateInstanceKey, removeEmptyFolders, setLogsPath };
export type { InstanceBuild, InstanceDefinitions, InstanceMap, InstanceResources, OtherInstanceResources, TreeNode };
