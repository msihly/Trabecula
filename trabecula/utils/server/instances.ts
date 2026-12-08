import fs from "fs";
import path from "path";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import os from "os";
import readline from "readline";
import { PALETTE } from "trabecula/utils/common";

/** Each instance's folder by its name, in the order instances are listed. */
export type InstanceMap = Record<string, string>;

/** What a build carries beside its executable: the instance it runs as and every instance's folder. */
export interface InstanceBuild {
  instances: InstanceMap;
  name: string;
}

/** A repository's instances. */
export interface InstanceDefinitions {
  instances: InstanceMap;
}

/** The folders and ports an instance's config gives it, which no other instance may share. */
export interface InstanceResources {
  /** Folders the instance keeps its data in, which may neither match nor hold another instance's. */
  folders: string[];
  ports: number[];
}

/** Another instance's resources, with its name. */
export interface OtherInstanceResources {
  name: string;
  resources: InstanceResources;
}

/** The manifest in an instance's folder listing the files its last build installed. */
export const APP_FILES_FILE = "app-files.json";

/** The file beside a build's executable naming the instance it runs as. */
export const INSTANCE_BUILD_FILE = "instance.json";

/** The file in an instance's user data folder holding the key its servers require. */
export const INSTANCE_KEY_FILE = "instance.key";

/** The folder in an instance's folder holding the temp files of the instance and every program it starts, emptied each time the instance starts. */
export const INSTANCE_TEMP_FOLDER = "temp";

/** The file in a repository defining its instances. */
export const INSTANCES_FILE = "instances.json";

/** Instance names appear in titles, taskbar IDs, and script arguments, so they take only letters, digits, underscores, and hyphens. */
const INSTANCE_NAME_REGEX = /^[\w-]+$/;

/** Top-level entries of an instance's folder that hold its own data, which builds never install or remove. */
const INSTANCE_DATA_NAMES = [
  APP_FILES_FILE,
  "config.json",
  INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE,
  "logs",
  INSTANCE_TEMP_FOLDER,
  "userData",
].map((name) => name.toLowerCase());

/** A folder's absolute path ending in a separator, in lower case on Windows, so a folder's key starts with the keys of the folders holding it. */
const getFolderKey = (folder: string) => {
  const resolved = `${path.resolve(folder).replace(/[\\/]+$/, "")}${path.sep}`;

  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
};

/** Whether either folder is or holds the other. */
const getIsOverlapping = (a: string, b: string) => {
  const aKey = getFolderKey(a);
  const bKey = getFolderKey(b);

  return aKey.startsWith(bKey) || bKey.startsWith(aKey);
};

/** Whether the map lists the instance itself, never a name every object inherits, such as `toString`. */
export const hasInstance = (instances: InstanceMap, name: string) =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(instances, name);

/** A short ID from an instance's folder, the same for every spelling of it that differs only in case on Windows. */
export const getInstanceId = (folder: string) =>
  createHash("sha1").update(getFolderKey(folder)).digest("hex").slice(0, 12);

/** Where the key is kept once read, a global slot that every bundled copy of this module in a process shares. */
const INSTANCE_KEY_SLOT = Symbol.for("trabecula.instanceKey");

/** The key a server process requires of its clients, read once from `INSTANCE_KEY`, which is then removed so the programs the process starts never inherit it. */
export const getInstanceKey = (): string => {
  const slots = globalThis as unknown as Record<symbol, string>;

  if (slots[INSTANCE_KEY_SLOT] === undefined && process.env.INSTANCE_KEY) {
    slots[INSTANCE_KEY_SLOT] = process.env.INSTANCE_KEY;
    delete process.env.INSTANCE_KEY;
  }

  return slots[INSTANCE_KEY_SLOT] ?? null;
};

/** A folder in the instance's temp folder, which the main process makes the temp folder of every process it starts. */
export const getInstanceTempPath = (folderName: string) => path.join(os.tmpdir(), folderName);

/** Whether two paths name the same file or folder. */
export const isSamePath = (a: string, b: string) => getFolderKey(a) === getFolderKey(b);

/** Whether a client's key is the instance's, compared in constant time. An empty instance key matches nothing. */
export const matchesInstanceKey = (given: unknown, key: string) => {
  if (!key || typeof given !== "string") return false;

  const givenBuffer = Buffer.from(given);
  const keyBuffer = Buffer.from(key);

  return givenBuffer.length === keyBuffer.length && timingSafeEqual(givenBuffer, keyBuffer);
};

/** The instance map, checked for valid names and full, separate folders, or an error naming the file it came from. */
const parseInstanceMap = (value: unknown, source: string) => {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error(`${source} needs an "instances" object naming each instance's folder.`);

  const entries = Object.entries(value);

  for (const [index, [name, folder]] of entries.entries()) {
    if (!INSTANCE_NAME_REGEX.test(name))
      throw new Error(
        `"${name}" in ${source} isn't a valid instance name. Use letters, digits, underscores, and hyphens.`,
      );

    if (typeof folder !== "string" || !path.isAbsolute(folder))
      throw new Error(`The ${name} instance in ${source} needs a full folder path.`);

    const overlapping = entries
      .slice(0, index)
      .find(([, other]) => getIsOverlapping(folder, other));
    if (overlapping)
      throw new Error(`The ${name} and ${overlapping[0]} instances in ${source} share a folder.`);
  }

  return value as InstanceMap;
};

/** The instance a build runs as, from the instance file beside its executable, or null when it has none. */
export const readInstanceBuild = (appDir: string): InstanceBuild => {
  const buildPath = path.resolve(appDir, INSTANCE_BUILD_FILE);

  let build: Partial<InstanceBuild>;

  try {
    build = JSON.parse(fs.readFileSync(buildPath, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;

    throw new Error(`${buildPath} can't be read: ${error.message}`);
  }

  const instances = parseInstanceMap(build?.instances, buildPath);
  if (!hasInstance(instances, build.name))
    throw new Error(`${buildPath} doesn't name one of its instances.`);

  return { instances, name: build.name };
};

/** Writes the instance list into the instance file of every other listed instance with a build installed, so a build made before an instance was added sees it from its next start. A file that can't be written is reported and left as it is. */
const updateOtherInstanceBuilds = async (instances: InstanceMap, name: string) => {
  for (const [otherName, folder] of Object.entries(instances)) {
    const buildPath = path.resolve(folder, INSTANCE_BUILD_FILE);

    if (otherName !== name && fs.existsSync(buildPath)) {
      try {
        await fs.promises.writeFile(
          buildPath,
          JSON.stringify({ instances, name: otherName } satisfies InstanceBuild, null, 2),
        );
      } catch (error) {
        console.error(`${buildPath} couldn't take the instance list: ${error.message}`);
      }
    }
  }
};

/** An instances file listing one instance, as messages show the file's format. */
export const getInstancesExample = (name = "main") =>
  JSON.stringify({ instances: { [name]: `C:\\Instances\\${name}` } });

/** A repository's instance definitions from its instances file, which every instance build and development run needs. */
export const readInstances = (repoDir: string): InstanceDefinitions => {
  const definitionsPath = path.resolve(repoDir, INSTANCES_FILE);

  let definitions: Partial<InstanceDefinitions>;

  try {
    definitions = JSON.parse(fs.readFileSync(definitionsPath, "utf-8"));
  } catch (error) {
    throw new Error(
      error.code === "ENOENT"
        ? `${definitionsPath} is missing. It names each instance's folder, such as ${getInstancesExample()}.`
        : `${definitionsPath} can't be read: ${error.message}`,
    );
  }

  return { instances: parseInstanceMap(definitions?.instances, definitionsPath) };
};

/**
 * The repository's instance definitions with the named instance in them. An instance the instances file doesn't list yet, or a missing file, is set up by asking in the terminal for the instance's folder, which is added to the file and to the instance file of every other instance with a build installed.
 * Without a terminal to ask in, it says what to add instead. Instances already listed are never changed.
 */
export const ensureInstance = async (repoDir: string, name: string) => {
  const definitionsPath = path.resolve(repoDir, INSTANCES_FILE);
  const isNewFile = !fs.existsSync(definitionsPath);
  const definitions: InstanceDefinitions = isNewFile ? { instances: {} } : readInstances(repoDir);

  if (!INSTANCE_NAME_REGEX.test(name))
    throw new Error(
      `"${name}" isn't a valid instance name. Use letters, digits, underscores, and hyphens.`,
    );
  else if (hasInstance(definitions.instances, name)) return definitions;
  else if (!process.stdin.isTTY || !process.stdout.isTTY)
    throw new Error(
      `${definitionsPath} doesn't list the ${name} instance. Add its folder, such as ${getInstancesExample(name)}, or run this in a terminal to be asked for it.`,
    );

  // Other settings in an existing file are kept as they are.
  const file = isNewFile ? {} : JSON.parse(fs.readFileSync(definitionsPath, "utf-8"));
  const prompt = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log(
    `${definitionsPath} doesn't list the ${name} instance yet. Its folder holds its config, logs, and user data, and its builds are installed there.`,
  );

  try {
    // A folder that isn't a full path, or that overlaps another instance's, is asked for again.
    // The callback readline is used because bundlers such as esbuild don't count readline/promises as a Node built-in.
    for (;;) {
      // Explorer's Copy As Path wraps the path in quotes.
      const answer = await new Promise<string>((resolve) =>
        prompt.question(`Full path of the ${name} instance's folder: `, resolve),
      );
      const folder = answer.trim().replace(/^"(.*)"$/, "$1");

      let instances: InstanceMap = null;

      try {
        instances = parseInstanceMap({ ...definitions.instances, [name]: folder }, definitionsPath);
      } catch (error) {
        console.error(error.message);
      }

      if (instances) {
        fs.writeFileSync(
          definitionsPath,
          `${JSON.stringify({ ...file, instances: { ...file.instances, [name]: folder } }, null, 2)}\n`,
        );
        console.log(`Added the ${name} instance to ${definitionsPath}.`);
        await updateOtherInstanceBuilds(instances, name);

        return { instances } satisfies InstanceDefinitions;
      }
    }
  } finally {
    prompt.close();
  }
};

/** The key in the folder's key file, which is created with a new random key when missing. */
export const readOrCreateInstanceKey = (folder: string) => {
  const keyPath = path.resolve(folder, INSTANCE_KEY_FILE);

  try {
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(keyPath, randomBytes(32).toString("hex"), { flag: "wx", mode: 0o600 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }

  const key = fs.readFileSync(keyPath, "utf-8").trim();
  if (!key) throw new Error(`${keyPath} is empty.`);

  return key;
};

/** Whether a path, relative to an instance's folder, stays inside it and outside the instance's own data, refusing colons and names ending in a dot or space, which Windows reads as other names. */
const getIsAppFilePath = (relativePath: string) => {
  const parts = path.normalize(relativePath).split(path.sep);

  return (
    !path.isAbsolute(relativePath) &&
    !parts.includes("..") &&
    !parts.some((part) => /:|[. ]$/.test(part)) &&
    !INSTANCE_DATA_NAMES.includes(parts[0].toLowerCase())
  );
};

/** The folders holding a relative path, deepest first, up to but not including the folder it's relative to. */
const listParentFolders = (relativePath: string) => {
  const folders: string[] = [];

  for (let folder = path.dirname(relativePath); folder !== "."; folder = path.dirname(folder))
    folders.push(folder);

  return folders;
};

/** Moves a file, replacing any file at its destination, copying and then removing it when it crosses drives, which renaming can't. */
const moveFile = async (from: string, to: string) => {
  await fs.promises.mkdir(path.dirname(to), { recursive: true });
  await fs.promises.rm(to, { force: true });

  try {
    await fs.promises.rename(from, to);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;

    await fs.promises.copyFile(from, to);
    await fs.promises.rm(from);
  }
};

/** Every file below the folder, relative to it. */
const listFiles = async (folder: string, relativeFolder = ""): Promise<string[]> => {
  const files: string[] = [];

  for (const entry of await fs.promises.readdir(path.join(folder, relativeFolder), {
    withFileTypes: true,
  })) {
    const relativePath = path.join(relativeFolder, entry.name);

    if (entry.isDirectory()) files.push(...(await listFiles(folder, relativePath)));
    else files.push(relativePath);
  }

  return files;
};

/** The files the folder's last build installed, or none before its first, refusing a manifest that lists anything outside the instance's app. */
const readAppFiles = async (folder: string) => {
  const manifestPath = path.join(folder, APP_FILES_FILE);

  let listed: unknown;

  try {
    listed = JSON.parse(await fs.promises.readFile(manifestPath, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];

    throw new Error(`${manifestPath} can't be read: ${error.message}`);
  }

  if (
    !Array.isArray(listed) ||
    !listed.every((entry) => typeof entry === "string" && getIsAppFilePath(entry))
  )
    throw new Error(`${manifestPath} lists files outside the instance's app.`);

  return listed as string[];
};

/** The entry's stats, or null when nothing is there. */
const statOrNull = async (entryPath: string) => {
  try {
    return await fs.promises.stat(entryPath);
  } catch (error) {
    if (error.code === "ENOENT") return null;

    throw error;
  }
};

/**
 * Throws before an install changes anything when a file it would remove or replace can't be opened for writing, a folder sits where the build has a file, or a file the last build didn't install sits where the build has a folder.
 */
const assertInstallable = async (
  folder: string,
  name: string,
  previousFiles: string[],
  files: string[],
) => {
  const previousKeys = new Set(previousFiles.map((file) => path.normalize(file).toLowerCase()));

  for (const file of files) {
    for (const parent of listParentFolders(file)) {
      const parentStats = await statOrNull(path.join(folder, parent));

      if (
        parentStats &&
        !parentStats.isDirectory() &&
        !previousKeys.has(path.normalize(parent).toLowerCase())
      )
        throw new Error(`${path.join(folder, parent)} is a file where the build has a folder.`);
    }

    if ((await statOrNull(path.join(folder, file)))?.isDirectory())
      throw new Error(`${path.join(folder, file)} is a folder where the build has a file.`);
  }

  for (const file of new Set([...previousFiles, ...files])) {
    const filePath = path.join(folder, file);
    const stats = await statOrNull(filePath);

    if (stats && !stats.isDirectory()) {
      try {
        await (await fs.promises.open(filePath, "r+")).close();
      } catch (error) {
        throw new Error(
          `Close the ${name} instance, or free ${filePath}, before building it: ${error.message}`,
        );
      }
    }
  }
};

/**
 * Installs a build into the instance's folder: removes the files its last build installed and the folders they leave empty, moves in the new build's, removing the build's folder so no second copy remains, and lists them for the next build, with the instance file naming the instance. Every other instance with a build installed gets the instance list in its instance file too.
 * The instance's config, key, logs, user data, and anything else in its folder stay as they are. A file the install would remove or replace that can't be opened for writing, such as one a running instance holds, stops it before anything changes.
 * The build may sit in the instance's folder, such as a dist folder kept there, but not in an entry the build installs, and the instance's folder may not sit in the build.
 */
export const installBuild = async ({
  from,
  instances,
  name,
}: {
  from: string;
  instances: InstanceMap;
  name: string;
}) => {
  if (!hasInstance(instances, name)) throw new Error(`"${name}" isn't one of the instances.`);

  const folder = instances[name];
  if (getFolderKey(folder).startsWith(getFolderKey(from)))
    throw new Error(`The ${name} instance's folder is in the build in ${from}.`);

  const files = await listFiles(from);

  const dataFile = files.find((file) => !getIsAppFilePath(file));
  if (dataFile)
    throw new Error(
      `The build in ${from} has ${dataFile}, which only the instance's own data uses.`,
    );

  const previousFiles = await readAppFiles(folder);

  // A build inside the instance's folder can't sit in an entry the install removes or moves into, which would reach the build itself.
  const buildEntry = getIsOverlapping(from, folder)
    ? path.relative(folder, from).split(path.sep)[0]
    : null;
  if (
    buildEntry &&
    [...previousFiles, ...files].some(
      (file) => path.normalize(file).split(path.sep)[0].toLowerCase() === buildEntry.toLowerCase(),
    )
  )
    throw new Error(
      `The build in ${from} is in ${path.join(folder, buildEntry)}, which the ${name} instance's builds install.`,
    );

  await assertInstallable(folder, name, previousFiles, files);

  for (const file of previousFiles) await fs.promises.rm(path.join(folder, file), { force: true });

  const emptiedFolders = [...new Set(previousFiles.flatMap(listParentFolders))].sort(
    (a, b) => b.length - a.length,
  );

  for (const emptied of emptiedFolders) {
    try {
      await fs.promises.rmdir(path.join(folder, emptied));
    } catch (error) {
      if (!["ENOENT", "ENOTEMPTY"].includes(error.code)) throw error;
    }
  }

  await fs.promises.mkdir(folder, { recursive: true });
  await fs.promises.writeFile(path.join(folder, APP_FILES_FILE), JSON.stringify(files, null, 2));

  for (const file of files) await moveFile(path.join(from, file), path.join(folder, file));

  await fs.promises.rm(from, { force: true, recursive: true });
  await fs.promises.writeFile(
    path.join(folder, INSTANCE_BUILD_FILE),
    JSON.stringify({ instances, name } satisfies InstanceBuild, null, 2),
  );
  await updateOtherInstanceBuilds(instances, name);
};

/** The first port or folder this instance shares with another, described with that instance, or null when it shares none. */
export const findInstanceClash = (own: InstanceResources, others: OtherInstanceResources[]) => {
  const ownFolders = own.folders.filter(Boolean);

  for (const { name, resources } of others) {
    const port = own.ports.find((ownPort) => resources.ports.includes(ownPort));
    if (port !== undefined) return `Port ${port} is also set for the ${name} instance.`;

    for (const folder of ownFolders) {
      const shared = resources.folders
        .filter(Boolean)
        .find((otherFolder) => getIsOverlapping(folder, otherFolder));

      if (shared) return `${folder} overlaps ${shared}, which the ${name} instance uses.`;
    }
  }

  return null;
};

/** The ports moved up together by the smallest multiple of `step` at which none is in `usedPorts`. */
export const pickInstancePorts = <Ports extends Record<string, number>>(
  ports: Ports,
  usedPorts: number[],
  step = 10,
) => {
  const used = new Set(usedPorts);
  const highestPort = Math.max(...Object.values(ports));

  for (let offset = step; highestPort + offset <= 65535; offset += step) {
    const moved = Object.fromEntries(
      Object.entries(ports).map(([key, port]) => [key, port + offset]),
    ) as Ports;

    if (!Object.values(moved).some((port) => used.has(port))) return moved;
  }

  throw new Error("No free set of ports is left for another instance.");
};

/** Badge colors in the order instances take them, each of a different hue so instances' badges stay apart. */
const INSTANCE_COLORS: string[] = [
  PALETTE.blue[500],
  PALETTE.red[500],
  PALETTE.green[500],
  PALETTE.amber[500],
  PALETTE.violet[500],
  PALETTE.cyan[500],
  PALETTE.pink[500],
  PALETTE.lime[500],
  PALETTE.orange[500],
  PALETTE.teal[500],
  PALETTE.indigo[500],
  PALETTE.fuchsia[500],
];

/** The badge color other instances use least, the earliest listed on a tie, so an instance's badge differs from every other's while any color is free. */
export const pickInstanceColor = (usedColors: string[]) => {
  const used = usedColors.filter(Boolean).map((color) => color.toLowerCase());
  const getUseCount = (color: string) => used.filter((usedColor) => usedColor === color).length;

  return INSTANCE_COLORS.reduce((picked, color) =>
    getUseCount(color) < getUseCount(picked) ? color : picked,
  );
};
