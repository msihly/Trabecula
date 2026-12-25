var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};

// trabecula/utils/server/index.ts
var server_exports = {};
__export(server_exports, {
  APP_FILES_FILE: () => APP_FILES_FILE,
  INSTANCES_FILE: () => INSTANCES_FILE,
  INSTANCE_BUILD_FILE: () => INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE: () => INSTANCE_KEY_FILE,
  INSTANCE_TEMP_FOLDER: () => INSTANCE_TEMP_FOLDER,
  checkFileExists: () => checkFileExists,
  connectInstance: () => connectInstance,
  createTree: () => createTree,
  deleteFile: () => deleteFile,
  dirToFilePaths: () => dirToFilePaths,
  dirToFolderPaths: () => dirToFolderPaths,
  ensureInstance: () => ensureInstance,
  extendFileName: () => extendFileName,
  fileLog: () => fileLog,
  findInstanceClash: () => findInstanceClash,
  getInstanceId: () => getInstanceId,
  getInstanceKey: () => getInstanceKey,
  getInstanceTempPath: () => getInstanceTempPath,
  getInstancesExample: () => getInstancesExample,
  hasInstance: () => hasInstance,
  installBuild: () => installBuild,
  isSamePath: () => isSamePath,
  isWithinFolder: () => isWithinFolder,
  makeFolder: () => makeFolder,
  makePerfLog: () => makePerfLog,
  matchesInstanceKey: () => matchesInstanceKey,
  md5File: () => import_md5_file.default,
  pickInstanceColor: () => pickInstanceColor,
  pickInstancePorts: () => pickInstancePorts,
  readInstanceBuild: () => readInstanceBuild,
  readInstances: () => readInstances,
  readOrCreateInstanceKey: () => readOrCreateInstanceKey,
  removeEmptyFolders: () => removeEmptyFolders,
  setLogsPath: () => setLogsPath
});
module.exports = __toCommonJS(server_exports);

// trabecula/utils/server/files.ts
var import_fs = require("fs");
var import_path = __toESM(require("path"));
var import_fdir = require("fdir");
var import_trash = __toESM(require("trash"));

// trabecula/utils/common/constants.ts
var AUDIO_CODECS_COMMON = [
  "None",
  "aac_he",
  "aac_ld",
  "aac",
  "ac3",
  "aiff",
  "alac",
  "avc",
  "dts",
  "flac",
  "mp2",
  "mp3",
  "mp4als",
  "opus",
  "pcm_alaw",
  "pcm_bluray",
  "pcm_dvd",
  "pcm_s16be",
  "pcm_s16le",
  "pcm_s24le",
  "pcm_s32le",
  "pcm_u8",
  "pcm",
  "tta",
  "vorbis",
  "wav",
  "wmapro",
  "wmav1",
  "wmav2"
];
var AUDIO_CODECS_UNCOMMON = [
  "aac_latm",
  "ape",
  "aptx_hd",
  "aptx",
  "avs",
  "binkaudio_dct",
  "binkaudio_rdft",
  "cavs",
  "cook",
  "hcom",
  "iac",
  "mace3",
  "mace6",
  "paf_audio",
  "ra_144",
  "ra_288",
  "ralf",
  "sipr",
  "tak",
  "westwood_snd1",
  "wmalossless",
  "wmavoice",
  "xma1",
  "xma2"
];
var AUDIO_CODECS = [...AUDIO_CODECS_COMMON, ...AUDIO_CODECS_UNCOMMON];
var AUDIO_EXTS_COMMON = [
  "aac",
  "flac",
  "m4a",
  "m4b",
  "mp3",
  "ogg",
  "opus",
  "wav",
  "wma"
];
var AUDIO_EXTS_UNCOMMON = [
  "ac3",
  "aif",
  "aiff",
  "amr",
  "ape",
  "au",
  "caf",
  "dsf",
  "mka",
  "mp2",
  "mpa",
  "oga",
  "tta",
  "wv"
];
var AUDIO_EXTS = [...AUDIO_EXTS_COMMON, ...AUDIO_EXTS_UNCOMMON];
var IMAGE_EXTS_COMMON = ["heic", "jpeg", "jpg", "png", "webp"];
var IMAGE_EXTS_UNCOMMON = ["apng", "avif", "bmp", "jfif", "jif", "jiff", "svg", "tiff"];
var IMAGE_EXTS = [...IMAGE_EXTS_COMMON, ...IMAGE_EXTS_UNCOMMON];
var VIDEO_CODECS_COMMON = [
  "av1",
  "h264",
  "hevc",
  "mpeg4",
  "prores",
  "vp8",
  "vp9",
  "wmv1"
];
var VIDEO_CODECS_UNCOMMON = [
  "amv",
  "asv1",
  "asv2",
  "auravision",
  "binkvideo",
  "camstudio",
  "cinepak",
  "dirac",
  "dnxhd",
  "dnxhr",
  "dvvideo",
  "ffv1",
  "flv1",
  "h263",
  "h263p",
  "huffyuv",
  "indeo3",
  "indeo5",
  "jpeg2000",
  "jpegls",
  "lagarith",
  "mjpeg",
  "mjpegb",
  "mpeg1video",
  "mpeg2video",
  "msmpeg4v1",
  "msmpeg4v2",
  "msmpeg4v3",
  "rawvideo",
  "rv10",
  "rv20",
  "rv30",
  "rv40",
  "smacker",
  "snow",
  "sp5x",
  "svq1",
  "svq3",
  "theora",
  "tscc",
  "utvideo",
  "uyvy422",
  "v210",
  "vixl",
  "vp6",
  "vp6f",
  "wmv2",
  "wmv3",
  "yuyv422",
  "zlib",
  "zmbv"
];
var VIDEO_CODECS = [...VIDEO_CODECS_COMMON, ...VIDEO_CODECS_UNCOMMON];
var VIDEO_EXTS_COMMON = [
  "3gp",
  "avi",
  "f4v",
  "flv",
  "gif",
  "m4v",
  "mkv",
  "mov",
  "mp4",
  "ts",
  "webm",
  "wmv"
];
var VIDEO_EXTS_UNCOMMON = [
  "3gp2",
  "3gpp",
  "amv",
  "asf",
  "divx",
  "m2t",
  "m2ts",
  "m2v",
  "m4p",
  "mpeg",
  "mpg",
  "mts",
  "ogv",
  "qt",
  "vob",
  "wm",
  "wmp"
];
var VIDEO_EXTS = [...VIDEO_EXTS_COMMON, ...VIDEO_EXTS_UNCOMMON];

// trabecula/utils/common/date-and-time.ts
var import_dayjs = __toESM(require("dayjs"));
var import_customParseFormat = __toESM(require("dayjs/plugin/customParseFormat"));
var import_duration = __toESM(require("dayjs/plugin/duration"));
var import_relativeTime = __toESM(require("dayjs/plugin/relativeTime"));
var import_utc = __toESM(require("dayjs/plugin/utc"));
import_dayjs.default.extend(import_customParseFormat.default);
import_dayjs.default.extend(import_duration.default);
import_dayjs.default.extend(import_relativeTime.default);
import_dayjs.default.extend(import_utc.default);

// trabecula/utils/common/math.ts
var round = (num, decimals = 2) => {
  const n = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * n) / n;
};

// trabecula/utils/common/miscellaneous.ts
var import_es_toolkit = require("es-toolkit");
var import_compat = require("es-toolkit/compat");
var handleErrors = (fn) => __async(null, null, function* () {
  var _a2;
  try {
    return { data: yield fn(), success: true };
  } catch (err) {
    const errorStr = (_a2 = err == null ? void 0 : err.message) != null ? _a2 : String(err);
    console.error(errorStr);
    return { error: errorStr, success: false };
  }
});
var rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
var sleep = (min, max) => new Promise((resolve) => setTimeout(resolve, max > 0 ? rng(min, max) : min));

// trabecula/utils/common/palette.ts
var import_color = __toESM(require("color"));
var PALETTE = {
  red: {
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
    800: "#991b1b",
    900: "#7f1d1d"
  },
  orange: {
    300: "#fdba74",
    400: "#fb923c",
    500: "#f97316",
    600: "#ea580c",
    700: "#c2410c",
    800: "#9a3412",
    900: "#7c2d12"
  },
  amber: {
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
    800: "#92400e",
    900: "#78350f"
  },
  yellow: {
    300: "#fde047",
    400: "#facc15",
    500: "#eab308",
    600: "#ca8a04",
    700: "#a16207",
    800: "#854d0e",
    900: "#713f12"
  },
  lime: {
    300: "#bef264",
    400: "#a3e635",
    500: "#84cc16",
    600: "#65a30d",
    700: "#4d7c0f",
    800: "#3f6212",
    900: "#365314"
  },
  green: {
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#14532d"
  },
  emerald: {
    300: "#6ee7b7",
    400: "#34d399",
    500: "#10b981",
    600: "#059669",
    700: "#047857",
    800: "#065f46",
    900: "#064e3b"
  },
  teal: {
    300: "#5eead4",
    400: "#2dd4bf",
    500: "#14b8a6",
    600: "#0d9488",
    700: "#0f766e",
    800: "#115e59",
    900: "#134e4a"
  },
  cyan: {
    300: "#67e8f9",
    400: "#22d3ee",
    500: "#06b6d4",
    600: "#0891b2",
    700: "#0e7490",
    800: "#155e75",
    900: "#164e63"
  },
  sky: {
    300: "#7dd3fc",
    400: "#38bdf8",
    500: "#0ea5e9",
    600: "#0284c7",
    700: "#0369a1",
    800: "#075985",
    900: "#0c4a6e"
  },
  blue: {
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a"
  },
  indigo: {
    300: "#a5b4fc",
    400: "#818cf8",
    500: "#6366f1",
    600: "#4f46e5",
    700: "#4338ca",
    800: "#3730a3",
    900: "#312e81"
  },
  violet: {
    300: "#c4b5fd",
    400: "#a78bfa",
    500: "#8b5cf6",
    600: "#7c3aed",
    700: "#6d28d9",
    800: "#5b21b6",
    900: "#4c1d95"
  },
  purple: {
    300: "#d8b4fe",
    400: "#c084fc",
    500: "#a855f7",
    600: "#9333ea",
    700: "#7e22ce",
    800: "#6b21a8",
    900: "#581c87"
  },
  fuchsia: {
    300: "#f0abfc",
    400: "#e879f9",
    500: "#d946ef",
    600: "#c026d3",
    700: "#a21caf",
    800: "#86198f",
    900: "#701a75"
  },
  pink: {
    300: "#f9a8d4",
    400: "#f472b6",
    500: "#ec4899",
    600: "#db2777",
    700: "#be185d",
    800: "#9d174d",
    900: "#831843"
  },
  rose: {
    300: "#fda4af",
    400: "#fb7185",
    500: "#f43f5e",
    600: "#e11d48",
    700: "#be123c",
    800: "#9f1239",
    900: "#881337"
  },
  slate: {
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a"
  },
  stone: {
    300: "#d6d3d1",
    400: "#a8a29e",
    500: "#78716c",
    600: "#57534e",
    700: "#44403c",
    800: "#292524",
    900: "#1c1917"
  },
  neutral: {
    300: "#d4d4d4",
    400: "#a3a3a3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717"
  }
};
var PALETTE_SWATCHES = Object.values(PALETTE).map(
  (shades) => Object.values(shades)
);
var PALETTE_NAMES = new Map(
  Object.entries(PALETTE).flatMap(
    ([hue, shades]) => Object.entries(shades).map(([shade, hex]) => [hex, `${hue} ${shade}`])
  )
);
var PALETTE_LABS = [...PALETTE_NAMES.keys()].map((hex) => ({
  hex,
  lab: (0, import_color.default)(hex).lab().array()
}));

// trabecula/utils/server/files.ts
var import_md5_file = __toESM(require("md5-file"));
var _a;
var trash = (_a = import_trash.default.default) != null ? _a : import_trash.default;
var checkFileExists = (path4) => __async(null, null, function* () {
  return !!(yield import_fs.promises.stat(path4).catch(() => false));
});
var createTreeNode = (dirPath, tree) => {
  const dirNames = import_path.default.normalize(dirPath).split(import_path.default.sep);
  const [rootDirName, ...remainingDirNames] = dirNames;
  const treeNode = tree.find((t) => t.name === rootDirName);
  if (!treeNode) tree.push({ children: [], name: rootDirName });
  if (remainingDirNames.length > 0)
    createTreeNode(import_path.default.join(...remainingDirNames), (treeNode != null ? treeNode : tree[tree.length - 1]).children);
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
  yield import_fs.promises.unlink(path4);
  return true;
}));
var dirToFilePaths = (dirPath, filterFn) => __async(null, null, function* () {
  const crawler = new import_fdir.fdir().withFullPaths();
  return yield (filterFn ? crawler.filter(filterFn) : crawler).crawl(dirPath).withPromise();
});
var dirToFolderPaths = (dirPath) => __async(null, null, function* () {
  return (yield new import_fdir.fdir().onlyDirs().withFullPaths().crawl(dirPath).withPromise()).map((dir) => dir.split(import_path.default.sep).slice(0, -1).join(import_path.default.sep)).filter((dir) => import_path.default.normalize(dir) !== import_path.default.normalize(dirPath));
});
var extendFileName = (fileName, ext) => `${import_path.default.relative(".", fileName).replace(/\.\w+$/, "")}.${ext}`;
var isWithinFolder = (parent, child) => {
  const relative = import_path.default.relative(parent, child);
  return !import_path.default.isAbsolute(relative) && relative !== ".." && !relative.startsWith(`..${import_path.default.sep}`);
};
var makeFolder = (path4) => __async(null, null, function* () {
  return yield import_fs.promises.mkdir(path4, { recursive: true });
});
var PENDING_REMOVAL_DELAY = 100;
var PENDING_REMOVAL_RETRIES = 20;
var removeEmptyFolder = (dir, removedFolders) => __async(null, null, function* () {
  for (let attempt = 0; ; attempt++) {
    try {
      yield import_fs.promises.rmdir(dir);
      return true;
    } catch (error) {
      if (error.code === "ENOENT") return true;
      if (!["EBUSY", "EEXIST", "ENOTEMPTY", "EPERM"].includes(error.code)) throw error;
      let entries;
      try {
        entries = yield import_fs.promises.readdir(dir);
      } catch (readError) {
        if (readError.code === "ENOENT") return true;
        throw readError;
      }
      const isPendingRemoval = entries.every((name) => removedFolders.has(import_path.default.join(dir, name)));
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
  const excludedPaths = ((_a2 = options.excludedPaths) != null ? _a2 : []).map((excluded) => import_path.default.resolve(excluded));
  const rootDir = import_path.default.resolve(dirPath);
  const dirPathsDeepToShallow = [
    ...new Set([rootDir, ...yield dirToFolderPaths(rootDir)].map((dir) => import_path.default.resolve(dir)))
  ].filter(
    (dir) => isWithinFolder(rootDir, dir) && !excludedPaths.some(
      (excluded) => isWithinFolder(dir, excluded) || isWithinFolder(excluded, dir)
    )
  ).sort((a, b) => b.split(import_path.default.sep).length - a.split(import_path.default.sep).length);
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
        entries = yield import_fs.promises.readdir(dir, { withFileTypes: true });
      } catch (error) {
        if (error.code === "ENOENT") continue;
        throw error;
      }
      if (entries.every(
        (entry) => entry.isDirectory() && emptyFolders.has(import_path.default.join(dir, entry.name))
      ))
        emptyFolders.add(dir);
    }
    const rootDirsToEmpty = [...emptyFolders].filter((dir) => !emptyFolders.has(import_path.default.dirname(dir)));
    yield Promise.all(rootDirsToEmpty.map((dir) => trash(dir)));
  }
});

// trabecula/utils/server/instances.ts
var import_fs2 = __toESM(require("fs"));
var import_path2 = __toESM(require("path"));
var import_crypto = require("crypto");
var import_os = __toESM(require("os"));
var import_readline = __toESM(require("readline"));

// trabecula/utils/rpc/rpc-router.ts
var INSTANCE_KEY_HEADER = "x-instance-key";

// trabecula/utils/rpc/rpc-client.ts
var postJson = (url, key, body, signal) => __async(null, null, function* () {
  var _a2;
  const res = yield fetch(url, {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", [INSTANCE_KEY_HEADER]: key },
    method: "POST",
    signal
  });
  if (!((_a2 = res.headers.get("Content-Type")) == null ? void 0 : _a2.startsWith("application/json")))
    throw new Error(`RPC request to ${url} failed with HTTP ${res.status}`);
  return yield res.json();
});
var readRpcResponse = (response) => {
  if ("error" in response) throw new Error(response.error.message);
  return response.data;
};
var createRpcClient = (send) => {
  const makeProxy = (path4) => new Proxy(() => {
  }, {
    apply: (_target, _thisArg, [input, options]) => send({ input, path: path4.join(".") }, options),
    get: (_target, key) => typeof key === "string" && key !== "then" ? makeProxy([...path4, key]) : void 0
  });
  return makeProxy([]);
};
var createHttpRpcClient = ({ batch, key, url }) => {
  let queue = [];
  const sendQueue = () => __async(null, null, function* () {
    const calls = queue;
    queue = [];
    try {
      const responses = yield postJson(
        `${url}/?batch=1`,
        key,
        calls.map((call) => call.request)
      );
      if ("error" in responses) throw new Error(responses.error.message);
      calls.forEach((call, index) => call.resolve(responses[index]));
    } catch (error) {
      calls.forEach((call) => call.reject(error));
    }
  });
  const queueCall = (request) => new Promise((resolve, reject) => {
    if (!queue.length) setTimeout(sendQueue);
    queue.push({ reject, request, resolve });
  });
  const send = (request, options) => __async(null, null, function* () {
    var _a2;
    const isBatched = batch && !(options == null ? void 0 : options.signal) && !((_a2 = batch.exclude) == null ? void 0 : _a2.includes(request.path));
    const response = isBatched ? yield queueCall(request) : yield postJson(`${url}/${request.path}`, key, request.input, options == null ? void 0 : options.signal);
    return readRpcResponse(response);
  });
  return createRpcClient(send);
};

// trabecula/utils/server/instances.ts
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
  const resolved = `${import_path2.default.resolve(folder).replace(/[\\/]+$/, "")}${import_path2.default.sep}`;
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
};
var getIsOverlapping = (a, b) => {
  const aKey = getFolderKey(a);
  const bKey = getFolderKey(b);
  return aKey.startsWith(bKey) || bKey.startsWith(aKey);
};
var hasInstance = (instances, name) => typeof name === "string" && Object.prototype.hasOwnProperty.call(instances, name);
var getInstanceId = (folder) => (0, import_crypto.createHash)("sha1").update(getFolderKey(folder)).digest("hex").slice(0, 12);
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
var getInstanceTempPath = (folderName) => import_path2.default.join(import_os.default.tmpdir(), folderName);
var isSamePath = (a, b) => getFolderKey(a) === getFolderKey(b);
var matchesInstanceKey = (given, key) => {
  if (!key || typeof given !== "string") return false;
  const givenBuffer = Buffer.from(given);
  const keyBuffer = Buffer.from(key);
  return givenBuffer.length === keyBuffer.length && (0, import_crypto.timingSafeEqual)(givenBuffer, keyBuffer);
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
    if (typeof folder !== "string" || !import_path2.default.isAbsolute(folder))
      throw new Error(`The ${name} instance in ${source} needs a full folder path.`);
    const overlapping = entries.slice(0, index).find(([, other]) => getIsOverlapping(folder, other));
    if (overlapping)
      throw new Error(`The ${name} and ${overlapping[0]} instances in ${source} share a folder.`);
  }
  return value;
};
var readInstanceBuild = (appDir) => {
  const buildPath = import_path2.default.resolve(appDir, INSTANCE_BUILD_FILE);
  let build;
  try {
    build = JSON.parse(import_fs2.default.readFileSync(buildPath, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw new Error(`${buildPath} can't be read: ${error.message}`);
  }
  const instances = parseInstanceMap(build == null ? void 0 : build.instances, buildPath);
  if (!hasInstance(instances, build.name))
    throw new Error(`${buildPath} doesn't name one of its instances.`);
  if (build.folder !== void 0) {
    const relative = typeof build.folder === "string" && import_path2.default.relative(appDir, import_path2.default.resolve(appDir, build.folder));
    if (!relative || relative.startsWith("..") || import_path2.default.isAbsolute(relative))
      throw new Error(`${buildPath} needs "folder" to name a folder inside ${appDir}.`);
  }
  return { folder: build.folder, instances, name: build.name };
};
var updateOtherInstanceBuilds = (instances, name) => __async(null, null, function* () {
  for (const [otherName, folder] of Object.entries(instances)) {
    const buildPath = import_path2.default.resolve(folder, INSTANCE_BUILD_FILE);
    if (otherName !== name && import_fs2.default.existsSync(buildPath)) {
      try {
        const build = JSON.parse(
          yield import_fs2.default.promises.readFile(buildPath, "utf-8")
        );
        yield import_fs2.default.promises.writeFile(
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
  const definitionsPath = import_path2.default.resolve(repoDir, INSTANCES_FILE);
  let definitions;
  try {
    definitions = JSON.parse(import_fs2.default.readFileSync(definitionsPath, "utf-8"));
  } catch (error) {
    throw new Error(
      error.code === "ENOENT" ? `${definitionsPath} is missing. It names each instance's folder, such as ${getInstancesExample()}.` : `${definitionsPath} can't be read: ${error.message}`
    );
  }
  return { instances: parseInstanceMap(definitions == null ? void 0 : definitions.instances, definitionsPath) };
};
var ensureInstance = (repoDir, name) => __async(null, null, function* () {
  const definitionsPath = import_path2.default.resolve(repoDir, INSTANCES_FILE);
  const isNewFile = !import_fs2.default.existsSync(definitionsPath);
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
  const file = isNewFile ? {} : JSON.parse(import_fs2.default.readFileSync(definitionsPath, "utf-8"));
  const prompt = import_readline.default.createInterface({ input: process.stdin, output: process.stdout });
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
        import_fs2.default.writeFileSync(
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
  const keyPath = import_path2.default.resolve(folder, INSTANCE_KEY_FILE);
  try {
    import_fs2.default.mkdirSync(folder, { recursive: true });
    import_fs2.default.writeFileSync(keyPath, (0, import_crypto.randomBytes)(32).toString("hex"), { flag: "wx", mode: 384 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
  const key = import_fs2.default.readFileSync(keyPath, "utf-8").trim();
  if (!key) throw new Error(`${keyPath} is empty.`);
  return key;
};
var connectInstance = (_0) => __async(null, [_0], function* ({
  defaultPort,
  folder
}) {
  var _a2, _b;
  const configPath = import_path2.default.resolve(folder, "config.json");
  const keyPath = import_path2.default.resolve(folder, "userData", INSTANCE_KEY_FILE);
  let config;
  let key;
  try {
    config = JSON.parse(yield import_fs2.default.promises.readFile(configPath, "utf-8"));
    key = (yield import_fs2.default.promises.readFile(keyPath, "utf-8")).trim();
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
  const parts = import_path2.default.normalize(relativePath).split(import_path2.default.sep);
  return !import_path2.default.isAbsolute(relativePath) && !parts.includes("..") && !parts.some((part) => /:|[. ]$/.test(part)) && !INSTANCE_DATA_NAMES.includes(parts[0].toLowerCase());
};
var listParentFolders = (relativePath) => {
  const folders = [];
  for (let folder = import_path2.default.dirname(relativePath); folder !== "."; folder = import_path2.default.dirname(folder))
    folders.push(folder);
  return folders;
};
var moveFile = (from, to) => __async(null, null, function* () {
  yield import_fs2.default.promises.mkdir(import_path2.default.dirname(to), { recursive: true });
  yield import_fs2.default.promises.rm(to, { force: true });
  try {
    yield import_fs2.default.promises.rename(from, to);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;
    yield import_fs2.default.promises.copyFile(from, to);
    yield import_fs2.default.promises.rm(from);
  }
});
var listFiles = (folder, relativeFolder = "") => __async(null, null, function* () {
  const files = [];
  for (const entry of yield import_fs2.default.promises.readdir(import_path2.default.join(folder, relativeFolder), {
    withFileTypes: true
  })) {
    const relativePath = import_path2.default.join(relativeFolder, entry.name);
    if (entry.isDirectory()) files.push(...yield listFiles(folder, relativePath));
    else files.push(relativePath);
  }
  return files;
});
var readAppFiles = (folder) => __async(null, null, function* () {
  const manifestPath = import_path2.default.join(folder, APP_FILES_FILE);
  let listed;
  try {
    listed = JSON.parse(yield import_fs2.default.promises.readFile(manifestPath, "utf-8"));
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
    return yield import_fs2.default.promises.stat(entryPath);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
});
var assertInstallable = (folder, name, previousFiles, files) => __async(null, null, function* () {
  var _a2;
  const previousKeys = new Set(previousFiles.map((file) => import_path2.default.normalize(file).toLowerCase()));
  for (const file of files) {
    for (const parent of listParentFolders(file)) {
      const parentStats = yield statOrNull(import_path2.default.join(folder, parent));
      if (parentStats && !parentStats.isDirectory() && !previousKeys.has(import_path2.default.normalize(parent).toLowerCase()))
        throw new Error(`${import_path2.default.join(folder, parent)} is a file where the build has a folder.`);
    }
    if ((_a2 = yield statOrNull(import_path2.default.join(folder, file))) == null ? void 0 : _a2.isDirectory())
      throw new Error(`${import_path2.default.join(folder, file)} is a folder where the build has a file.`);
  }
  for (const file of /* @__PURE__ */ new Set([...previousFiles, ...files])) {
    const filePath = import_path2.default.join(folder, file);
    const stats = yield statOrNull(filePath);
    if (stats && !stats.isDirectory()) {
      try {
        yield (yield import_fs2.default.promises.open(filePath, "r+")).close();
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
  const buildEntry = getIsOverlapping(from, folder) ? import_path2.default.relative(folder, from).split(import_path2.default.sep)[0] : null;
  if (buildEntry && [...previousFiles, ...files].some(
    (file) => import_path2.default.normalize(file).split(import_path2.default.sep)[0].toLowerCase() === buildEntry.toLowerCase()
  ))
    throw new Error(
      `The build in ${from} is in ${import_path2.default.join(folder, buildEntry)}, which the ${name} instance's builds install.`
    );
  yield assertInstallable(folder, name, previousFiles, files);
  for (const file of previousFiles) yield import_fs2.default.promises.rm(import_path2.default.join(folder, file), { force: true });
  const emptiedFolders = [...new Set(previousFiles.flatMap(listParentFolders))].sort(
    (a, b) => b.length - a.length
  );
  for (const emptied of emptiedFolders) {
    try {
      yield import_fs2.default.promises.rmdir(import_path2.default.join(folder, emptied));
    } catch (error) {
      if (!["ENOENT", "ENOTEMPTY"].includes(error.code)) throw error;
    }
  }
  yield import_fs2.default.promises.mkdir(folder, { recursive: true });
  yield import_fs2.default.promises.writeFile(import_path2.default.join(folder, APP_FILES_FILE), JSON.stringify(files, null, 2));
  for (const file of files) yield moveFile(import_path2.default.join(from, file), import_path2.default.join(folder, file));
  yield import_fs2.default.promises.rm(from, { force: true, recursive: true });
  yield import_fs2.default.promises.writeFile(
    import_path2.default.join(folder, INSTANCE_BUILD_FILE),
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
var import_fs3 = __toESM(require("fs"));
var import_promises = __toESM(require("fs/promises"));
var import_path3 = __toESM(require("path"));
var logsPath;
var logStream = null;
var setLogsPath = (filePath) => __async(null, null, function* () {
  const nextLogsPath = import_path3.default.resolve(filePath);
  yield import_promises.default.mkdir(import_path3.default.dirname(nextLogsPath), { recursive: true });
  const previousStream = logStream;
  const stream = import_fs3.default.createWriteStream(nextLogsPath, { encoding: "utf8", flags: "a" });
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
    const timestamp = (0, import_dayjs.default)().format("YYYY-MM-DD HH:mm:ss");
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  APP_FILES_FILE,
  INSTANCES_FILE,
  INSTANCE_BUILD_FILE,
  INSTANCE_KEY_FILE,
  INSTANCE_TEMP_FOLDER,
  checkFileExists,
  connectInstance,
  createTree,
  deleteFile,
  dirToFilePaths,
  dirToFolderPaths,
  ensureInstance,
  extendFileName,
  fileLog,
  findInstanceClash,
  getInstanceId,
  getInstanceKey,
  getInstanceTempPath,
  getInstancesExample,
  hasInstance,
  installBuild,
  isSamePath,
  isWithinFolder,
  makeFolder,
  makePerfLog,
  matchesInstanceKey,
  md5File,
  pickInstanceColor,
  pickInstancePorts,
  readInstanceBuild,
  readInstances,
  readOrCreateInstanceKey,
  removeEmptyFolders,
  setLogsPath
});
//# sourceMappingURL=index.js.map