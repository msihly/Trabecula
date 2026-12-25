import fs from "fs";
import path from "path";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import os from "os";
import readline from "readline";
import { PALETTE } from "trabecula/utils/common";
import { createHttpRpcClient } from "trabecula/utils/rpc";

export type InstanceMap = Record<string, string>;

export interface InstanceBuild {
  folder?: string;
  instances: InstanceMap;
  name: string;
}

export interface InstanceDefinitions {
  instances: InstanceMap;
}

export interface InstanceResources {
  folders: string[];
  ports: number[];
}

export interface OtherInstanceResources {
  name: string;
  resources: InstanceResources;
}

export const APP_FILES_FILE = "app-files.json";

export const INSTANCE_BUILD_FILE = "instance.json";

export const INSTANCE_KEY_FILE = "instance.key";

export const INSTANCE_TEMP_FOLDER = "temp";

export const INSTANCES_FILE = "instances.json";

const INSTANCE_NAME_REGEX = /^[\w-]+$/;

const INSTANCE_DATA_NAMES = [
  APP_FILES_FILE,
  "config.json",
  INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE,
  "logs",
  INSTANCE_TEMP_FOLDER,
  "userData",
].map((name) => name.toLowerCase());

const getFolderKey = (folder: string) => {
  const resolved = `${path.resolve(folder).replace(/[\\/]+$/, "")}${path.sep}`;

  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
};

const getIsOverlapping = (a: string, b: string) => {
  const aKey = getFolderKey(a);
  const bKey = getFolderKey(b);

  return aKey.startsWith(bKey) || bKey.startsWith(aKey);
};

export const hasInstance = (instances: InstanceMap, name: string) =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(instances, name);

export const getInstanceId = (folder: string) =>
  createHash("sha1").update(getFolderKey(folder)).digest("hex").slice(0, 12);

const INSTANCE_KEY_SLOT = Symbol.for("trabecula.instanceKey");

export const getInstanceKey = (): string => {
  const slots = globalThis as unknown as Record<symbol, string>;

  if (slots[INSTANCE_KEY_SLOT] === undefined && process.env.INSTANCE_KEY) {
    slots[INSTANCE_KEY_SLOT] = process.env.INSTANCE_KEY;
    delete process.env.INSTANCE_KEY;
  }

  return slots[INSTANCE_KEY_SLOT] ?? null;
};

export const getInstanceTempPath = (folderName: string) => path.join(os.tmpdir(), folderName);

export const isSamePath = (a: string, b: string) => getFolderKey(a) === getFolderKey(b);

export const matchesInstanceKey = (given: unknown, key: string) => {
  if (!key || typeof given !== "string") return false;

  const givenBuffer = Buffer.from(given);
  const keyBuffer = Buffer.from(key);

  return givenBuffer.length === keyBuffer.length && timingSafeEqual(givenBuffer, keyBuffer);
};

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

  if (build.folder !== undefined) {
    const relative =
      typeof build.folder === "string" && path.relative(appDir, path.resolve(appDir, build.folder));
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
      throw new Error(`${buildPath} needs "folder" to name a folder inside ${appDir}.`);
  }

  return { folder: build.folder, instances, name: build.name };
};

const updateOtherInstanceBuilds = async (instances: InstanceMap, name: string) => {
  for (const [otherName, folder] of Object.entries(instances)) {
    const buildPath = path.resolve(folder, INSTANCE_BUILD_FILE);

    if (otherName !== name && fs.existsSync(buildPath)) {
      try {
        const build: Partial<InstanceBuild> = JSON.parse(
          await fs.promises.readFile(buildPath, "utf-8"),
        );

        await fs.promises.writeFile(
          buildPath,
          JSON.stringify(
            { folder: build.folder, instances, name: otherName } satisfies InstanceBuild,
            null,
            2,
          ),
        );
      } catch (error) {
        console.error(`${buildPath} couldn't take the instance list: ${error.message}`);
      }
    }
  }
};

export const getInstancesExample = (name = "main") =>
  JSON.stringify({ instances: { [name]: `C:\\Instances\\${name}` } });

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

  const file = isNewFile ? {} : JSON.parse(fs.readFileSync(definitionsPath, "utf-8"));
  const prompt = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log(
    `${definitionsPath} doesn't list the ${name} instance yet. Its folder holds its config, logs, and user data, and its builds are installed there.`,
  );

  try {
    for (;;) {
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

export const connectInstance = async <Router>({
  defaultPort,
  folder,
}: {
  defaultPort: number;
  folder: string;
}) => {
  const configPath = path.resolve(folder, "config.json");
  const keyPath = path.resolve(folder, "userData", INSTANCE_KEY_FILE);

  let config: { ports?: { server?: number | string } };
  let key: string;

  try {
    config = JSON.parse(await fs.promises.readFile(configPath, "utf-8"));
    key = (await fs.promises.readFile(keyPath, "utf-8")).trim();
  } catch (error) {
    throw new Error(
      error.code === "ENOENT"
        ? `${folder} isn't the folder of an instance that has run. Start that instance once, then try again.`
        : `${folder} can't be read as an instance folder: ${error.message}`,
    );
  }

  if (!key) throw new Error(`${keyPath} is empty.`);

  return createHttpRpcClient<Router>({
    key,
    url: `http://127.0.0.1:${+(config?.ports?.server ?? defaultPort)}`,
  });
};

const getIsAppFilePath = (relativePath: string) => {
  const parts = path.normalize(relativePath).split(path.sep);

  return (
    !path.isAbsolute(relativePath) &&
    !parts.includes("..") &&
    !parts.some((part) => /:|[. ]$/.test(part)) &&
    !INSTANCE_DATA_NAMES.includes(parts[0].toLowerCase())
  );
};

const listParentFolders = (relativePath: string) => {
  const folders: string[] = [];

  for (let folder = path.dirname(relativePath); folder !== "."; folder = path.dirname(folder))
    folders.push(folder);

  return folders;
};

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

const statOrNull = async (entryPath: string) => {
  try {
    return await fs.promises.stat(entryPath);
  } catch (error) {
    if (error.code === "ENOENT") return null;

    throw error;
  }
};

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

export const pickInstanceColor = (usedColors: string[]) => {
  const used = usedColors.filter(Boolean).map((color) => color.toLowerCase());
  const getUseCount = (color: string) => used.filter((usedColor) => usedColor === color).length;

  return INSTANCE_COLORS.reduce((picked, color) =>
    getUseCount(color) < getUseCount(picked) ? color : picked,
  );
};
