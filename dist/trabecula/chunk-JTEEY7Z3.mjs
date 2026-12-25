import {
  createHttpRpcClient
} from "./chunk-CA5WSLL7.mjs";
import {
  PALETTE,
  dayjs,
  handleErrors,
  round,
  sleep
} from "./chunk-TDTQKTIU.mjs";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-5Q6I7MMU.mjs";

// trabecula/utils/server/files.ts
import { promises as fs } from "fs";
import path from "path";
import { fdir } from "fdir";
import trashModule from "trash";
import { default as default2 } from "md5-file";
var _a;
var trash = (_a = trashModule.default) != null ? _a : trashModule;
var checkFileExists = (path4) => __async(null, null, function* () {
  return !!(yield fs.stat(path4).catch(() => false));
});
var createTreeNode = (dirPath, tree) => {
  const dirNames = path.normalize(dirPath).split(path.sep);
  const [rootDirName, ...remainingDirNames] = dirNames;
  const treeNode = tree.find((t) => t.name === rootDirName);
  if (!treeNode) tree.push({ children: [], name: rootDirName });
  if (remainingDirNames.length > 0)
    createTreeNode(path.join(...remainingDirNames), (treeNode != null ? treeNode : tree[tree.length - 1]).children);
};
var createTree = (paths) => paths.reduce((acc, cur) => {
  createTreeNode(cur, acc);
  return acc;
}, []);
var deleteFile = (path4, copiedPath) => handleErrors(() => __async(null, null, function* () {
  if (!(yield checkFileExists(path4))) return false;
  if (copiedPath && !(yield checkFileExists(copiedPath)))
    throw new Error(
      `Failed to delete ${path4}. File does not exist at copied path ${copiedPath}.`
    );
  yield fs.unlink(path4);
  return true;
}));
var dirToFilePaths = (dirPath, filterFn) => __async(null, null, function* () {
  const crawler = new fdir().withFullPaths();
  return yield (filterFn ? crawler.filter(filterFn) : crawler).crawl(dirPath).withPromise();
});
var dirToFolderPaths = (dirPath) => __async(null, null, function* () {
  return (yield new fdir().onlyDirs().withFullPaths().crawl(dirPath).withPromise()).map((dir) => dir.split(path.sep).slice(0, -1).join(path.sep)).filter((dir) => path.normalize(dir) !== path.normalize(dirPath));
});
var extendFileName = (fileName, ext) => `${path.relative(".", fileName).replace(/\.\w+$/, "")}.${ext}`;
var isWithinFolder = (parent, child) => {
  const relative = path.relative(parent, child);
  return !path.isAbsolute(relative) && relative !== ".." && !relative.startsWith(`..${path.sep}`);
};
var makeFolder = (path4) => __async(null, null, function* () {
  return yield fs.mkdir(path4, { recursive: true });
});
var PENDING_REMOVAL_DELAY = 100;
var PENDING_REMOVAL_RETRIES = 20;
var removeEmptyFolder = (dir, removedFolders) => __async(null, null, function* () {
  for (let attempt = 0; ; attempt++) {
    try {
      yield fs.rmdir(dir);
      return true;
    } catch (error) {
      if (error.code === "ENOENT") return true;
      if (!["EBUSY", "EEXIST", "ENOTEMPTY", "EPERM"].includes(error.code)) throw error;
      let entries;
      try {
        entries = yield fs.readdir(dir);
      } catch (readError) {
        if (readError.code === "ENOENT") return true;
        throw readError;
      }
      const isPendingRemoval = entries.every((name) => removedFolders.has(path.join(dir, name)));
      if (!isPendingRemoval || attempt === PENDING_REMOVAL_RETRIES) {
        if (["EBUSY", "EPERM"].includes(error.code)) throw error;
        return false;
      }
      yield sleep(PENDING_REMOVAL_DELAY);
    }
  }
});
var removeEmptyFolders = (..._0) => __async(null, [..._0], function* (dirPath = ".", options = {}) {
  var _a2;
  const excludedPaths = ((_a2 = options.excludedPaths) != null ? _a2 : []).map((excluded) => path.resolve(excluded));
  const rootDir = path.resolve(dirPath);
  const dirPathsDeepToShallow = [
    ...new Set([rootDir, ...yield dirToFolderPaths(rootDir)].map((dir) => path.resolve(dir)))
  ].filter(
    (dir) => isWithinFolder(rootDir, dir) && !excludedPaths.some(
      (excluded) => isWithinFolder(dir, excluded) || isWithinFolder(excluded, dir)
    )
  ).sort((a, b) => b.split(path.sep).length - a.split(path.sep).length);
  if (options.hardDelete) {
    const removedFolders = /* @__PURE__ */ new Set();
    for (const dir of dirPathsDeepToShallow) {
      if (yield removeEmptyFolder(dir, removedFolders)) removedFolders.add(dir);
    }
  } else {
    const emptyFolders = /* @__PURE__ */ new Set();
    for (const dir of dirPathsDeepToShallow) {
      let entries;
      try {
        entries = yield fs.readdir(dir, { withFileTypes: true });
      } catch (error) {
        if (error.code === "ENOENT") continue;
        throw error;
      }
      if (entries.every(
        (entry) => entry.isDirectory() && emptyFolders.has(path.join(dir, entry.name))
      ))
        emptyFolders.add(dir);
    }
    const rootDirsToEmpty = [...emptyFolders].filter((dir) => !emptyFolders.has(path.dirname(dir)));
    yield Promise.all(rootDirsToEmpty.map((dir) => trash(dir)));
  }
});

// trabecula/utils/server/instances.ts
import fs2 from "fs";
import path2 from "path";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import os from "os";
import readline from "readline";
var APP_FILES_FILE = "app-files.json";
var INSTANCE_BUILD_FILE = "instance.json";
var INSTANCE_KEY_FILE = "instance.key";
var INSTANCE_TEMP_FOLDER = "temp";
var INSTANCES_FILE = "instances.json";
var INSTANCE_NAME_REGEX = /^[\w-]+$/;
var INSTANCE_DATA_NAMES = [
  APP_FILES_FILE,
  "config.json",
  INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE,
  "logs",
  INSTANCE_TEMP_FOLDER,
  "userData"
].map((name) => name.toLowerCase());
var getFolderKey = (folder) => {
  const resolved = `${path2.resolve(folder).replace(/[\\/]+$/, "")}${path2.sep}`;
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
};
var getIsOverlapping = (a, b) => {
  const aKey = getFolderKey(a);
  const bKey = getFolderKey(b);
  return aKey.startsWith(bKey) || bKey.startsWith(aKey);
};
var hasInstance = (instances, name) => typeof name === "string" && Object.prototype.hasOwnProperty.call(instances, name);
var getInstanceId = (folder) => createHash("sha1").update(getFolderKey(folder)).digest("hex").slice(0, 12);
var INSTANCE_KEY_SLOT = /* @__PURE__ */ Symbol.for("trabecula.instanceKey");
var getInstanceKey = () => {
  var _a2;
  const slots = globalThis;
  if (slots[INSTANCE_KEY_SLOT] === void 0 && process.env.INSTANCE_KEY) {
    slots[INSTANCE_KEY_SLOT] = process.env.INSTANCE_KEY;
    delete process.env.INSTANCE_KEY;
  }
  return (_a2 = slots[INSTANCE_KEY_SLOT]) != null ? _a2 : null;
};
var getInstanceTempPath = (folderName) => path2.join(os.tmpdir(), folderName);
var isSamePath = (a, b) => getFolderKey(a) === getFolderKey(b);
var matchesInstanceKey = (given, key) => {
  if (!key || typeof given !== "string") return false;
  const givenBuffer = Buffer.from(given);
  const keyBuffer = Buffer.from(key);
  return givenBuffer.length === keyBuffer.length && timingSafeEqual(givenBuffer, keyBuffer);
};
var parseInstanceMap = (value, source) => {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error(`${source} needs an "instances" object naming each instance's folder.`);
  const entries = Object.entries(value);
  for (const [index, [name, folder]] of entries.entries()) {
    if (!INSTANCE_NAME_REGEX.test(name))
      throw new Error(
        `"${name}" in ${source} isn't a valid instance name. Use letters, digits, underscores, and hyphens.`
      );
    if (typeof folder !== "string" || !path2.isAbsolute(folder))
      throw new Error(`The ${name} instance in ${source} needs a full folder path.`);
    const overlapping = entries.slice(0, index).find(([, other]) => getIsOverlapping(folder, other));
    if (overlapping)
      throw new Error(`The ${name} and ${overlapping[0]} instances in ${source} share a folder.`);
  }
  return value;
};
var readInstanceBuild = (appDir) => {
  const buildPath = path2.resolve(appDir, INSTANCE_BUILD_FILE);
  let build;
  try {
    build = JSON.parse(fs2.readFileSync(buildPath, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw new Error(`${buildPath} can't be read: ${error.message}`);
  }
  const instances = parseInstanceMap(build == null ? void 0 : build.instances, buildPath);
  if (!hasInstance(instances, build.name))
    throw new Error(`${buildPath} doesn't name one of its instances.`);
  if (build.folder !== void 0) {
    const relative = typeof build.folder === "string" && path2.relative(appDir, path2.resolve(appDir, build.folder));
    if (!relative || relative.startsWith("..") || path2.isAbsolute(relative))
      throw new Error(`${buildPath} needs "folder" to name a folder inside ${appDir}.`);
  }
  return { folder: build.folder, instances, name: build.name };
};
var updateOtherInstanceBuilds = (instances, name) => __async(null, null, function* () {
  for (const [otherName, folder] of Object.entries(instances)) {
    const buildPath = path2.resolve(folder, INSTANCE_BUILD_FILE);
    if (otherName !== name && fs2.existsSync(buildPath)) {
      try {
        const build = JSON.parse(
          yield fs2.promises.readFile(buildPath, "utf-8")
        );
        yield fs2.promises.writeFile(
          buildPath,
          JSON.stringify(
            { folder: build.folder, instances, name: otherName },
            null,
            2
          )
        );
      } catch (error) {
        console.error(`${buildPath} couldn't take the instance list: ${error.message}`);
      }
    }
  }
});
var getInstancesExample = (name = "main") => JSON.stringify({ instances: { [name]: `C:\\Instances\\${name}` } });
var readInstances = (repoDir) => {
  const definitionsPath = path2.resolve(repoDir, INSTANCES_FILE);
  let definitions;
  try {
    definitions = JSON.parse(fs2.readFileSync(definitionsPath, "utf-8"));
  } catch (error) {
    throw new Error(
      error.code === "ENOENT" ? `${definitionsPath} is missing. It names each instance's folder, such as ${getInstancesExample()}.` : `${definitionsPath} can't be read: ${error.message}`
    );
  }
  return { instances: parseInstanceMap(definitions == null ? void 0 : definitions.instances, definitionsPath) };
};
var ensureInstance = (repoDir, name) => __async(null, null, function* () {
  const definitionsPath = path2.resolve(repoDir, INSTANCES_FILE);
  const isNewFile = !fs2.existsSync(definitionsPath);
  const definitions = isNewFile ? { instances: {} } : readInstances(repoDir);
  if (!INSTANCE_NAME_REGEX.test(name))
    throw new Error(
      `"${name}" isn't a valid instance name. Use letters, digits, underscores, and hyphens.`
    );
  else if (hasInstance(definitions.instances, name)) return definitions;
  else if (!process.stdin.isTTY || !process.stdout.isTTY)
    throw new Error(
      `${definitionsPath} doesn't list the ${name} instance. Add its folder, such as ${getInstancesExample(name)}, or run this in a terminal to be asked for it.`
    );
  const file = isNewFile ? {} : JSON.parse(fs2.readFileSync(definitionsPath, "utf-8"));
  const prompt = readline.createInterface({ input: process.stdin, output: process.stdout });
  console.log(
    `${definitionsPath} doesn't list the ${name} instance yet. Its folder holds its config, logs, and user data, and its builds are installed there.`
  );
  try {
    for (; ; ) {
      const answer = yield new Promise(
        (resolve) => prompt.question(`Full path of the ${name} instance's folder: `, resolve)
      );
      const folder = answer.trim().replace(/^"(.*)"$/, "$1");
      let instances = null;
      try {
        instances = parseInstanceMap(__spreadProps(__spreadValues({}, definitions.instances), { [name]: folder }), definitionsPath);
      } catch (error) {
        console.error(error.message);
      }
      if (instances) {
        fs2.writeFileSync(
          definitionsPath,
          `${JSON.stringify(__spreadProps(__spreadValues({}, file), { instances: __spreadProps(__spreadValues({}, file.instances), { [name]: folder }) }), null, 2)}
`
        );
        console.log(`Added the ${name} instance to ${definitionsPath}.`);
        yield updateOtherInstanceBuilds(instances, name);
        return { instances };
      }
    }
  } finally {
    prompt.close();
  }
});
var readOrCreateInstanceKey = (folder) => {
  const keyPath = path2.resolve(folder, INSTANCE_KEY_FILE);
  try {
    fs2.mkdirSync(folder, { recursive: true });
    fs2.writeFileSync(keyPath, randomBytes(32).toString("hex"), { flag: "wx", mode: 384 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
  const key = fs2.readFileSync(keyPath, "utf-8").trim();
  if (!key) throw new Error(`${keyPath} is empty.`);
  return key;
};
var connectInstance = (_0) => __async(null, [_0], function* ({
  defaultPort,
  folder
}) {
  var _a2, _b;
  const configPath = path2.resolve(folder, "config.json");
  const keyPath = path2.resolve(folder, "userData", INSTANCE_KEY_FILE);
  let config;
  let key;
  try {
    config = JSON.parse(yield fs2.promises.readFile(configPath, "utf-8"));
    key = (yield fs2.promises.readFile(keyPath, "utf-8")).trim();
  } catch (error) {
    throw new Error(
      error.code === "ENOENT" ? `${folder} isn't the folder of an instance that has run. Start that instance once, then try again.` : `${folder} can't be read as an instance folder: ${error.message}`
    );
  }
  if (!key) throw new Error(`${keyPath} is empty.`);
  return createHttpRpcClient({
    key,
    url: `http://127.0.0.1:${+((_b = (_a2 = config == null ? void 0 : config.ports) == null ? void 0 : _a2.server) != null ? _b : defaultPort)}`
  });
});
var getIsAppFilePath = (relativePath) => {
  const parts = path2.normalize(relativePath).split(path2.sep);
  return !path2.isAbsolute(relativePath) && !parts.includes("..") && !parts.some((part) => /:|[. ]$/.test(part)) && !INSTANCE_DATA_NAMES.includes(parts[0].toLowerCase());
};
var listParentFolders = (relativePath) => {
  const folders = [];
  for (let folder = path2.dirname(relativePath); folder !== "."; folder = path2.dirname(folder))
    folders.push(folder);
  return folders;
};
var moveFile = (from, to) => __async(null, null, function* () {
  yield fs2.promises.mkdir(path2.dirname(to), { recursive: true });
  yield fs2.promises.rm(to, { force: true });
  try {
    yield fs2.promises.rename(from, to);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;
    yield fs2.promises.copyFile(from, to);
    yield fs2.promises.rm(from);
  }
});
var listFiles = (folder, relativeFolder = "") => __async(null, null, function* () {
  const files = [];
  for (const entry of yield fs2.promises.readdir(path2.join(folder, relativeFolder), {
    withFileTypes: true
  })) {
    const relativePath = path2.join(relativeFolder, entry.name);
    if (entry.isDirectory()) files.push(...yield listFiles(folder, relativePath));
    else files.push(relativePath);
  }
  return files;
});
var readAppFiles = (folder) => __async(null, null, function* () {
  const manifestPath = path2.join(folder, APP_FILES_FILE);
  let listed;
  try {
    listed = JSON.parse(yield fs2.promises.readFile(manifestPath, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw new Error(`${manifestPath} can't be read: ${error.message}`);
  }
  if (!Array.isArray(listed) || !listed.every((entry) => typeof entry === "string" && getIsAppFilePath(entry)))
    throw new Error(`${manifestPath} lists files outside the instance's app.`);
  return listed;
});
var statOrNull = (entryPath) => __async(null, null, function* () {
  try {
    return yield fs2.promises.stat(entryPath);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
});
var assertInstallable = (folder, name, previousFiles, files) => __async(null, null, function* () {
  var _a2;
  const previousKeys = new Set(previousFiles.map((file) => path2.normalize(file).toLowerCase()));
  for (const file of files) {
    for (const parent of listParentFolders(file)) {
      const parentStats = yield statOrNull(path2.join(folder, parent));
      if (parentStats && !parentStats.isDirectory() && !previousKeys.has(path2.normalize(parent).toLowerCase()))
        throw new Error(`${path2.join(folder, parent)} is a file where the build has a folder.`);
    }
    if ((_a2 = yield statOrNull(path2.join(folder, file))) == null ? void 0 : _a2.isDirectory())
      throw new Error(`${path2.join(folder, file)} is a folder where the build has a file.`);
  }
  for (const file of /* @__PURE__ */ new Set([...previousFiles, ...files])) {
    const filePath = path2.join(folder, file);
    const stats = yield statOrNull(filePath);
    if (stats && !stats.isDirectory()) {
      try {
        yield (yield fs2.promises.open(filePath, "r+")).close();
      } catch (error) {
        throw new Error(
          `Close the ${name} instance, or free ${filePath}, before building it: ${error.message}`
        );
      }
    }
  }
});
var installBuild = (_0) => __async(null, [_0], function* ({
  from,
  instances,
  name
}) {
  if (!hasInstance(instances, name)) throw new Error(`"${name}" isn't one of the instances.`);
  const folder = instances[name];
  if (getFolderKey(folder).startsWith(getFolderKey(from)))
    throw new Error(`The ${name} instance's folder is in the build in ${from}.`);
  const files = yield listFiles(from);
  const dataFile = files.find((file) => !getIsAppFilePath(file));
  if (dataFile)
    throw new Error(
      `The build in ${from} has ${dataFile}, which only the instance's own data uses.`
    );
  const previousFiles = yield readAppFiles(folder);
  const buildEntry = getIsOverlapping(from, folder) ? path2.relative(folder, from).split(path2.sep)[0] : null;
  if (buildEntry && [...previousFiles, ...files].some(
    (file) => path2.normalize(file).split(path2.sep)[0].toLowerCase() === buildEntry.toLowerCase()
  ))
    throw new Error(
      `The build in ${from} is in ${path2.join(folder, buildEntry)}, which the ${name} instance's builds install.`
    );
  yield assertInstallable(folder, name, previousFiles, files);
  for (const file of previousFiles) yield fs2.promises.rm(path2.join(folder, file), { force: true });
  const emptiedFolders = [...new Set(previousFiles.flatMap(listParentFolders))].sort(
    (a, b) => b.length - a.length
  );
  for (const emptied of emptiedFolders) {
    try {
      yield fs2.promises.rmdir(path2.join(folder, emptied));
    } catch (error) {
      if (!["ENOENT", "ENOTEMPTY"].includes(error.code)) throw error;
    }
  }
  yield fs2.promises.mkdir(folder, { recursive: true });
  yield fs2.promises.writeFile(path2.join(folder, APP_FILES_FILE), JSON.stringify(files, null, 2));
  for (const file of files) yield moveFile(path2.join(from, file), path2.join(folder, file));
  yield fs2.promises.rm(from, { force: true, recursive: true });
  yield fs2.promises.writeFile(
    path2.join(folder, INSTANCE_BUILD_FILE),
    JSON.stringify({ instances, name }, null, 2)
  );
  yield updateOtherInstanceBuilds(instances, name);
});
var findInstanceClash = (own, others) => {
  const ownFolders = own.folders.filter(Boolean);
  for (const { name, resources } of others) {
    const port = own.ports.find((ownPort) => resources.ports.includes(ownPort));
    if (port !== void 0) return `Port ${port} is also set for the ${name} instance.`;
    for (const folder of ownFolders) {
      const shared = resources.folders.filter(Boolean).find((otherFolder) => getIsOverlapping(folder, otherFolder));
      if (shared) return `${folder} overlaps ${shared}, which the ${name} instance uses.`;
    }
  }
  return null;
};
var pickInstancePorts = (ports, usedPorts, step = 10) => {
  const used = new Set(usedPorts);
  const highestPort = Math.max(...Object.values(ports));
  for (let offset = step; highestPort + offset <= 65535; offset += step) {
    const moved = Object.fromEntries(
      Object.entries(ports).map(([key, port]) => [key, port + offset])
    );
    if (!Object.values(moved).some((port) => used.has(port))) return moved;
  }
  throw new Error("No free set of ports is left for another instance.");
};
var INSTANCE_COLORS = [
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
  PALETTE.fuchsia[500]
];
var pickInstanceColor = (usedColors) => {
  const used = usedColors.filter(Boolean).map((color) => color.toLowerCase());
  const getUseCount = (color) => used.filter((usedColor) => usedColor === color).length;
  return INSTANCE_COLORS.reduce(
    (picked, color) => getUseCount(color) < getUseCount(picked) ? color : picked
  );
};

// trabecula/utils/server/logging.ts
import fs3 from "fs";
import fsPromises from "fs/promises";
import path3 from "path";
var logsPath;
var logStream = null;
var setLogsPath = (filePath) => __async(null, null, function* () {
  const nextLogsPath = path3.resolve(filePath);
  yield fsPromises.mkdir(path3.dirname(nextLogsPath), { recursive: true });
  const previousStream = logStream;
  const stream = fs3.createWriteStream(nextLogsPath, { encoding: "utf8", flags: "a" });
  stream.on("error", (err) => {
    console.error("Log stream error:", err);
    if (logStream === stream) logStream = null;
  });
  logsPath = nextLogsPath;
  logStream = stream;
  previousStream == null ? void 0 : previousStream.end();
});
var stringify = (args) => {
  try {
    if (Array.isArray(args)) return args.map((arg) => JSON.stringify(arg, null, 2)).join(" ");
    else return JSON.stringify(args, null, 2);
  } catch (e) {
    return String(args);
  }
};
var fileLog = (args, options) => __async(null, null, function* () {
  var _a2, _b;
  try {
    if (!logsPath) return console[(_a2 = options == null ? void 0 : options.type) != null ? _a2 : "debug"]("[LOG]", args);
    const timestamp = dayjs().format("YYYY-MM-DD HH:mm:ss");
    const logType = ((_b = options == null ? void 0 : options.type) != null ? _b : "debug").toUpperCase();
    const logContent = `[${timestamp}] [${logType}] ${stringify(args)}
`;
    if (!logStream) yield setLogsPath(logsPath);
    const stream = logStream;
    yield new Promise((resolve, reject) => {
      stream.write(logContent, (error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  } catch (err) {
    console.error("Failed to log to file:", err);
  }
});
var makePerfLog = (logTag, toFile = false) => {
  const funcPerfStart = performance.now();
  let perfStart = performance.now();
  const perfLog = (logStr) => {
    const str = `${logTag} ${round(performance.now() - perfStart, 0)} ms - ${logStr}`;
    if (toFile) fileLog(str);
    else console.debug(str);
    perfStart = performance.now();
  };
  const perfLogTotal = (logStr) => {
    const str = `${logTag} Total: ${round(performance.now() - funcPerfStart, 0)} ms - ${logStr}`;
    if (toFile) fileLog(str);
    else console.debug(str);
  };
  return { perfLog, perfLogTotal };
};

export {
  checkFileExists,
  createTree,
  deleteFile,
  dirToFilePaths,
  dirToFolderPaths,
  extendFileName,
  isWithinFolder,
  makeFolder,
  removeEmptyFolders,
  default2 as default,
  APP_FILES_FILE,
  INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE,
  INSTANCE_TEMP_FOLDER,
  INSTANCES_FILE,
  hasInstance,
  getInstanceId,
  getInstanceKey,
  getInstanceTempPath,
  isSamePath,
  matchesInstanceKey,
  readInstanceBuild,
  getInstancesExample,
  readInstances,
  ensureInstance,
  readOrCreateInstanceKey,
  connectInstance,
  installBuild,
  findInstanceClash,
  pickInstancePorts,
  pickInstanceColor,
  setLogsPath,
  fileLog,
  makePerfLog
};
//# sourceMappingURL=chunk-JTEEY7Z3.mjs.map