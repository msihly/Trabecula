export { default as md5File } from 'md5-file';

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

/** Each instance's folder by its name, in the order instances are listed. */
type InstanceMap = Record<string, string>;
/** What a build carries beside its executable: the instance it runs as and every instance's folder. */
interface InstanceBuild {
    instances: InstanceMap;
    name: string;
}
/** A repository's instances, with the one its development runs use unless told otherwise. */
interface InstanceDefinitions {
    dev?: string;
    instances: InstanceMap;
}
/** The folders and ports an instance's config gives it, which no other instance may share. */
interface InstanceResources {
    /** Folders the instance keeps its data in, which may neither match nor hold another instance's. */
    folders: string[];
    ports: number[];
}
/** Another instance's resources, with its name. */
interface OtherInstanceResources {
    name: string;
    resources: InstanceResources;
}
/** The manifest in an instance's folder listing the files its last build installed. */
declare const APP_FILES_FILE = "app-files.json";
/** The file beside a build's executable naming the instance it runs as. */
declare const INSTANCE_BUILD_FILE = "instance.json";
/** The file in an instance's user data folder holding the key its servers require. */
declare const INSTANCE_KEY_FILE = "instance.key";
/** The folder in an instance's folder holding the temp files of the instance and every program it starts, emptied each time the instance starts. */
declare const INSTANCE_TEMP_FOLDER = "temp";
/** The file in a repository defining its instances. */
declare const INSTANCES_FILE = "instances.json";
/** Whether the map lists the instance itself, never a name every object inherits, such as `toString`. */
declare const hasInstance: (instances: InstanceMap, name: string) => any;
/** A short ID from an instance's folder, the same for every spelling of it that differs only in case on Windows. */
declare const getInstanceId: (folder: string) => string;
/** The key a server process requires of its clients, read once from `INSTANCE_KEY`, which is then removed so the programs the process starts never inherit it. */
declare const getInstanceKey: () => string;
/** A folder in the instance's temp folder, which the main process makes the temp folder of every process it starts. */
declare const getInstanceTempPath: (folderName: string) => string;
/** Whether two paths name the same file or folder. */
declare const isSamePath: (a: string, b: string) => boolean;
/** Whether a client's key is the instance's, compared in constant time. An empty instance key matches nothing. */
declare const matchesInstanceKey: (given: unknown, key: string) => boolean;
/** The instance a build runs as, from the instance file beside its executable, or null when it has none. */
declare const readInstanceBuild: (appDir: string) => InstanceBuild;
/** An instances file listing one instance, as messages show the file's format. */
declare const getInstancesExample: (name?: string) => string;
/** A repository's instance definitions from its instances file, which every instance build and development run needs. */
declare const readInstances: (repoDir: string) => InstanceDefinitions;
/**
 * The repository's instance definitions with the named instance in them. An instance the instances file doesn't list yet, or a missing file, is set up by asking in the terminal for the instance's folder, which is added to the file, as the dev instance when it's the first, and to the instance file of every other instance with a build installed.
 * Without a terminal to ask in, it says what to add instead. Instances already listed are never changed.
 */
declare const ensureInstance: (repoDir: string, name: string) => Promise<InstanceDefinitions>;
/** The key in the folder's key file, which is created with a new random key when missing. */
declare const readOrCreateInstanceKey: (folder: string) => string;
/**
 * Installs a build into the instance's folder: removes the files its last build installed and the folders they leave empty, copies in the new build's, and lists them for the next build, with the instance file naming the instance. Every other instance with a build installed gets the instance list in its instance file too.
 * The instance's config, key, logs, user data, and anything else in its folder stay as they are. A file the install would remove or replace that can't be opened for writing, such as one a running instance holds, stops it before anything changes.
 * The build may sit in the instance's folder, such as a dist folder kept there, but not in an entry the build installs, and the instance's folder may not sit in the build.
 */
declare const installBuild: ({ from, instances, name, }: {
    from: string;
    instances: InstanceMap;
    name: string;
}) => Promise<void>;
/** The first port or folder this instance shares with another, described with that instance, or null when it shares none. */
declare const findInstanceClash: (own: InstanceResources, others: OtherInstanceResources[]) => string;
/** The ports moved up together by the smallest multiple of `step` at which none is in `usedPorts`. */
declare const pickInstancePorts: <Ports extends Record<string, number>>(ports: Ports, usedPorts: number[], step?: number) => Ports;
/** The badge color other instances use least, the earliest listed on a tie, so an instance's badge differs from every other's while any color is free. */
declare const pickInstanceColor: (usedColors: string[]) => string;

declare const setLogsPath: (filePath: string) => Promise<void>;
declare const fileLog: (args: any | any[], options?: {
    type: "debug" | "error" | "warn";
}) => Promise<void>;
declare const makePerfLog: (logTag: string, toFile?: boolean) => {
    perfLog: (logStr: string) => void;
    perfLogTotal: (logStr: string) => void;
};

export { APP_FILES_FILE, INSTANCES_FILE, INSTANCE_BUILD_FILE, INSTANCE_KEY_FILE, INSTANCE_TEMP_FOLDER, checkFileExists, createTree, deleteFile, dirToFilePaths, dirToFolderPaths, ensureInstance, extendFileName, fileLog, findInstanceClash, getInstanceId, getInstanceKey, getInstanceTempPath, getInstancesExample, hasInstance, installBuild, isSamePath, isWithinFolder, makeFolder, makePerfLog, matchesInstanceKey, pickInstanceColor, pickInstancePorts, readInstanceBuild, readInstances, readOrCreateInstanceKey, removeEmptyFolders, setLogsPath };
export type { InstanceBuild, InstanceDefinitions, InstanceMap, InstanceResources, OtherInstanceResources, TreeNode };
