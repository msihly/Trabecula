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
var __pow = Math.pow;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop2 in b || (b = {}))
    if (__hasOwnProp.call(b, prop2))
      __defNormalProp(a, prop2, b[prop2]);
  if (__getOwnPropSymbols)
    for (var prop2 of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop2))
        __defNormalProp(a, prop2, b[prop2]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop2 in source)
    if (__hasOwnProp.call(source, prop2) && exclude.indexOf(prop2) < 0)
      target[prop2] = source[prop2];
  if (source != null && __getOwnPropSymbols)
    for (var prop2 of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop2) < 0 && __propIsEnum.call(source, prop2))
        target[prop2] = source[prop2];
    }
  return target;
};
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
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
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

// trabecula/components/index.ts
var components_exports = {};
__export(components_exports, {
  Accordion: () => Accordion,
  AccordionGroup: () => AccordionGroup,
  ActivityModal: () => ActivityModal,
  ActivityOperationCard: () => ActivityOperationCard,
  AreaChart: () => AreaChart,
  AutoComplete: () => AutoComplete,
  Button: () => Button,
  ButtonWithInset: () => ButtonWithInset,
  Card: () => Card,
  CardBase: () => CardBase,
  CardGrid: () => CardGrid,
  CenteredText: () => CenteredText,
  Checkbox: () => Checkbox,
  Chip: () => Chip2,
  ChipInput: () => ChipInput,
  ColorPicker: () => ColorPicker,
  Comp: () => Comp,
  ConditionalWrap: () => ConditionalWrap,
  ConfirmModal: () => ConfirmModal,
  ContextMenu: () => ContextMenu,
  ContextMenuItem: () => ContextMenuItem,
  ContextMenuSubItem: () => ContextMenuSubItem,
  DASHBOARD_DRAG_HANDLE_CLASS: () => DASHBOARD_DRAG_HANDLE_CLASS,
  DASHBOARD_HOVER_ONLY_CLASS: () => DASHBOARD_HOVER_ONLY_CLASS,
  DEFAULT_INPUT_HEADER_PROPS: () => DEFAULT_INPUT_HEADER_PROPS,
  DENSE_INPUT_PADDING: () => DENSE_INPUT_PADDING,
  DashboardCard: () => DashboardCard,
  DashboardEditingContext: () => DashboardEditingContext,
  DashboardGrid: () => DashboardGrid,
  DataGrid: () => DataGrid,
  DataGridHeader: () => DataGridHeader,
  DataGridRow: () => DataGridRow,
  DateDetail: () => DateDetail,
  DateInput: () => DateInput,
  DateRange: () => DateRange,
  DeselectAllButton: () => DeselectAllButton,
  Detail: () => Detail,
  DetailRows: () => DetailRows,
  DisabledOverlay: () => DisabledOverlay,
  Divider: () => Divider,
  DropOverlay: () => DropOverlay,
  Dropdown: () => Dropdown,
  Field: () => Field,
  FilterHeader: () => FilterHeader,
  FilterMenu: () => FilterMenu,
  HeaderContent: () => HeaderContent,
  HeaderWrapper: () => HeaderWrapper,
  Icon: () => Icon,
  IconButton: () => IconButton,
  IconPicker: () => IconPicker,
  InfoTooltip: () => InfoTooltip,
  Input: () => Input,
  KANBAN_PRIORITY_META: () => KANBAN_PRIORITY_META,
  Kanban: () => Kanban,
  KanbanCard: () => KanbanCard,
  KanbanCardEditor: () => KanbanCardEditor,
  KanbanColumn: () => KanbanColumn,
  LabelColumns: () => LabelColumns,
  LabelColumnsContext: () => LabelColumnsContext,
  Link: () => Link,
  List: () => List2,
  ListItem: () => ListItem,
  LoadingOverlay: () => LoadingOverlay,
  LogOpsInput: () => LogOpsInput,
  MULTI_INPUT_ROW_HEIGHT: () => MULTI_INPUT_ROW_HEIGHT,
  MenuButton: () => MenuButton,
  Modal: () => Modal,
  ModalGroupContext: () => ModalGroupContext,
  MuiProvider: () => MuiProvider,
  MultiActionButton: () => MultiActionButton,
  MultiInput: () => MultiInput,
  MultiInputList: () => MultiInputList,
  MultiInputListRow: () => MultiInputListRow,
  MultiInputRow: () => MultiInputRow,
  NumInput: () => NumInput,
  NumRange: () => NumRange,
  Pagination: () => Pagination,
  PickerField: () => PickerField,
  Pill: () => Pill,
  ProgressBar: () => ProgressBar,
  ProgressCircle: () => ProgressCircle,
  Radio: () => Radio2,
  RangeWrapper: () => RangeWrapper,
  SelectAllButton: () => SelectAllButton,
  SelectAllInQueryButton: () => SelectAllInQueryButton,
  SelectionButtons: () => SelectionButtons,
  ServerStatusSync: () => ServerStatusSync,
  SideScroller: () => SideScroller,
  Slider: () => Slider,
  SortMenu: () => SortMenu,
  SortRow: () => SortRow,
  SortableHandle: () => SortableHandle,
  SortableList: () => SortableList,
  TEXT_PRESETS: () => PRESETS,
  TabContainer: () => TabContainer,
  Table: () => Table,
  TaskQueue: () => TaskQueue,
  TaskQueueRow: () => TaskQueueRow,
  Text: () => Text,
  TimeInput: () => TimeInput,
  Tooltip: () => Tooltip,
  TooltipWrapper: () => TooltipWrapper,
  TruncatedText: () => TruncatedText,
  UNCHECKED_TOGGLE_COLOR: () => UNCHECKED_TOGGLE_COLOR,
  UniformList: () => UniformList,
  View: () => View,
  clampDataGridColumnWidth: () => clampDataGridColumnWidth,
  compareDataGridValues: () => compareDataGridValues,
  createAutoCompleteOptions: () => createAutoCompleteOptions,
  dataGridCellClasses: () => dataGridCellClasses,
  deselectAll: () => deselectAll,
  getDataGridCellLayout: () => getDataGridCellLayout,
  getDataGridColumnValue: () => getDataGridColumnValue,
  getDataGridValueText: () => getDataGridValueText,
  getTextTruncation: () => getTextTruncation,
  makeTheme: () => makeTheme,
  selectAllInQuery: () => selectAllInQuery,
  selectAllInView: () => selectAllInView,
  useAccordionGroup: () => useAccordionGroup,
  useAccordionGroupSection: () => useAccordionGroupSection,
  usePortalContainer: () => usePortalContainer
});
module.exports = __toCommonJS(components_exports);

// trabecula/components/comp.tsx
var import_react = require("react");
var import_mobx_react_lite = require("mobx-react-lite");
function Comp(component) {
  const Wrapped = (0, import_react.forwardRef)((props, ref) => component(props, ref));
  return (0, import_mobx_react_lite.observer)(Wrapped);
}

// trabecula/utils/client/css.ts
var import_material = require("@mui/material");
var import_styles = require("@mui/material/styles");
var import_color2 = __toESM(require("color"));
var import_tss_react = require("tss-react");

// trabecula/utils/common/arrays.ts
var chunkArray = (arr, size) => [...Array(Math.ceil(arr.length / size))].map((_, i) => arr.slice(i * size, i * size + size));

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
var AUDIO_EXTS_COMMON = ["aac", "flac", "m4a", "mp3", "ogg", "opus", "wav", "wma"];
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
var IMAGE_EXTS_COMMON = ["gif", "heic", "jpeg", "jpg", "png", "webp"];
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
  "m4b",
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
var WEB_VIDEO_CODECS = ["av1", "h264", "hevc", "theora", "vp8", "vp9"];
var WEB_VIDEO_EXTS = ["mp4", "ogv", "wav", "webm"];
var CONTROL_RADIUS = "0.4rem";
var DENSE_FORM_ROW_HEIGHT = "1.8rem";
var FORM_ROW_HEIGHT = "2.25rem";
var _CONSTANTS = {
  AUDIO: {
    CODECS: AUDIO_CODECS,
    CODECS_COMMON: AUDIO_CODECS_COMMON,
    CODECS_UNCOMMON: AUDIO_CODECS_UNCOMMON,
    EXTS: AUDIO_EXTS,
    EXTS_COMMON: AUDIO_EXTS_COMMON,
    EXTS_UNCOMMON: AUDIO_EXTS_UNCOMMON
  },
  IMAGE: {
    EXTS: IMAGE_EXTS,
    EXTS_COMMON: IMAGE_EXTS_COMMON,
    EXTS_UNCOMMON: IMAGE_EXTS_UNCOMMON
  },
  TOOLTIP: {
    ENTER_DELAY: 1e3,
    ENTER_NEXT_DELAY: 500
  },
  VIDEO: {
    CODECS: VIDEO_CODECS,
    CODECS_COMMON: VIDEO_CODECS_COMMON,
    CODECS_UNCOMMON: VIDEO_CODECS_UNCOMMON,
    EXTS: VIDEO_EXTS,
    EXTS_COMMON: VIDEO_EXTS_COMMON,
    EXTS_UNCOMMON: VIDEO_EXTS_UNCOMMON
  },
  WEB_VIDEO: {
    CODECS: WEB_VIDEO_CODECS,
    EXTS: WEB_VIDEO_EXTS
  }
};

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

// trabecula/utils/common/formatting.ts
var abbrevNum = (num) => Intl.NumberFormat("en", { notation: "compact" }).format(num);
var bytes = (bytes2) => {
  if (bytes2 < 1) return "0 B";
  const power = Math.floor(Math.log2(bytes2) / 10);
  return `${(bytes2 / __pow(1024, power)).toFixed(2)} ${"KMGTPEZY"[power - 1] || ""}B`;
};
var camelCase = (str) => `${str.charAt(0).toLowerCase()}${str.slice(1)}`;
var capitalize = (str, restLower = false) => str.charAt(0).toUpperCase() + (restLower ? str.substring(1).toLocaleLowerCase() : str.substring(1));
var commas = (num) => Intl.NumberFormat().format(num);
var decodeHtmlEntities = (s) => s.replace(htmlEntityRegex, (m) => {
  var _a;
  let decoded = m;
  if (m.startsWith("&#")) {
    const isHex = m[2].toLowerCase() === "x";
    const codePoint = parseInt(m.slice(isHex ? 3 : 2, -1), isHex ? 16 : 10);
    decoded = codePoint > 0 && codePoint <= 1114111 && !(codePoint >= 55296 && codePoint <= 57343) ? String.fromCodePoint(codePoint) : "\uFFFD";
  } else {
    decoded = (_a = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' }[m.slice(1, -1)]) != null ? _a : m;
  }
  return decoded;
});
var duration2 = (val, isMs = false) => {
  if (isNaN(val)) return null;
  const dur = import_dayjs.default.duration(val, isMs ? "ms" : "s");
  return `${leadZeros(Math.floor(dur.asHours()), 2)}:${dur.format("mm:ss")}`;
};
var frameToSec = (frame, frameRate) => round(frame / frameRate, 3);
var htmlEntityRegex = /&(#\d+|#[xX][0-9a-fA-F]+|[a-zA-Z]+);/g;
var jstr = (val) => JSON.stringify(val, null, 2);
var leadZeros = (num, places) => String(num).padStart(places, "0");
var pascalToSnake = (str) => !(str == null ? void 0 : str.length) ? "" : str.split(/(?=[A-Z])/).join("_").toLowerCase();
var regexEscape = (string, replacementOnly = false) => string ? replacementOnly ? String(string).replace(/(^|[^\\])(\/)/g, "$1\\$2") : String(string).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : string;
var sanitizeWinPath = (winPath, isBasename = false, isFolderOnly = false) => {
  if (!winPath) return winPath;
  const sanitize = (part, isBase = false) => {
    return part.replaceAll(".", isBase ? "." : "\u2024").replaceAll("<", "\uFE64").replaceAll(">", "\uFE65").replaceAll(":", " \u02D0 ").replaceAll('"', "\u201C").replaceAll("/", " \u2044 ").replaceAll("\\", " \uFF3C ").replaceAll("|", "\u2F01").replaceAll("?", "\uFE56").replaceAll("*", "\uFE61").replace(/[\u0000-\u001f]/g, "").trim().replace(/\.+$/, (dots) => "\u2024".repeat(dots.length)).replace(/^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?=\.|$)/i, "_$1");
  };
  return isBasename ? sanitize(winPath, true) : winPath.split(/[/\\]/).map(
    (part, idx, parts) => idx === 0 && /^[a-zA-Z]:$/.test(part) ? part : sanitize(part, isFolderOnly ? false : idx === parts.length - 1)
  ).join("\\");
};
var snakeToPascal = (str) => !(str == null ? void 0 : str.length) ? "" : str.split("_").map((s) => capitalize(s)).join("");
var titleCase = (str) => str.split(" ").map((s) => capitalize(s)).join(" ");
var Fmt = {
  abbrevNum,
  bytes,
  camelCase,
  capitalize,
  commas,
  decodeHtmlEntities,
  duration: duration2,
  frameToSec,
  htmlEntityRegex,
  jstr,
  leadZeros,
  pascalToSnake,
  regexEscape,
  sanitizeWinPath,
  snakeToPascal,
  titleCase
};
var getCountLabel = (count, noun) => `${commas(count)} ${noun}${count === 1 ? "" : "s"}`;

// trabecula/utils/common/kanban.ts
var KANBAN_PRIORITIES = ["highest", "high", "medium", "low", "lowest"];

// trabecula/utils/common/math.ts
var LOGICAL_OPS = ["=", "!=", ">", ">=", "<", "<="];
var round = (num, decimals = 2) => {
  const n = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * n) / n;
};

// trabecula/utils/common/miscellaneous.ts
var import_es_toolkit = require("es-toolkit");
var import_compat = require("es-toolkit/compat");
var debounce = import_es_toolkit.debounce;
var deepMerge = import_es_toolkit.toMerged;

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
var getPaletteColorName = (color) => {
  var _a;
  return (_a = PALETTE_NAMES.get(color == null ? void 0 : color.toLowerCase())) != null ? _a : null;
};

// trabecula/utils/common/server-status.ts
var SERVER_STATUS_IPC = {
  changed: "server-status-changed",
  get: "getServerStatuses"
};

// trabecula/utils/client/css.ts
var makeBorders = (props) => ({
  border: props == null ? void 0 : props.all,
  borderTop: props == null ? void 0 : props.top,
  borderBottom: props == null ? void 0 : props.bottom,
  borderRight: props == null ? void 0 : props.right,
  borderLeft: props == null ? void 0 : props.left
});
var makeBorderRadiuses = (radiuses) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  return {
    borderTopLeftRadius: (_c = (_b = (_a = radiuses == null ? void 0 : radiuses.topLeft) != null ? _a : radiuses == null ? void 0 : radiuses.top) != null ? _b : radiuses == null ? void 0 : radiuses.left) != null ? _c : radiuses == null ? void 0 : radiuses.all,
    borderTopRightRadius: (_f = (_e = (_d = radiuses == null ? void 0 : radiuses.topRight) != null ? _d : radiuses == null ? void 0 : radiuses.top) != null ? _e : radiuses == null ? void 0 : radiuses.right) != null ? _f : radiuses == null ? void 0 : radiuses.all,
    borderBottomLeftRadius: (_i = (_h = (_g = radiuses == null ? void 0 : radiuses.bottomLeft) != null ? _g : radiuses == null ? void 0 : radiuses.bottom) != null ? _h : radiuses == null ? void 0 : radiuses.left) != null ? _i : radiuses == null ? void 0 : radiuses.all,
    borderBottomRightRadius: (_l = (_k = (_j = radiuses == null ? void 0 : radiuses.bottomRight) != null ? _j : radiuses == null ? void 0 : radiuses.bottom) != null ? _k : radiuses == null ? void 0 : radiuses.right) != null ? _l : radiuses == null ? void 0 : radiuses.all
  };
};
var makeMargins = (props) => ({
  margin: props == null ? void 0 : props.all,
  marginTop: props == null ? void 0 : props.top,
  marginBottom: props == null ? void 0 : props.bottom,
  marginRight: props == null ? void 0 : props.right,
  marginLeft: props == null ? void 0 : props.left
});
var makePadding = (props) => ({
  padding: props == null ? void 0 : props.all,
  paddingTop: props == null ? void 0 : props.top,
  paddingBottom: props == null ? void 0 : props.bottom,
  paddingRight: props == null ? void 0 : props.right,
  paddingLeft: props == null ? void 0 : props.left
});
var { makeStyles } = (0, import_tss_react.createMakeAndWithStyles)({ useTheme: import_styles.useTheme });
var makeClasses = (fnOrObj) => {
  const useStyles = makeStyles()(
    (theme, params) => typeof fnOrObj === "function" ? fnOrObj(params, theme) : fnOrObj
  );
  return (params) => {
    const { classes: css, cx } = useStyles(params);
    return { css, cx };
  };
};
var PRIMARY_BLUE = "#578cdd";
var customColors = {
  black: "#131313",
  blue: PRIMARY_BLUE,
  blueGrey: "#546e7a",
  brown: "#6d4c41",
  darkGrey: "#2b2b2b",
  green: "#3d8b45",
  grey: "#4b4b4b",
  lightBlue: PRIMARY_BLUE,
  lightGrey: "#bdbdbd",
  orange: "#b9772f",
  purple: "#71438e",
  red: "#b33c3c",
  white: "#ededef",
  yellow: "#e3c648"
};
var colors = {
  background: "#1B1B1E",
  border: "rgba(255, 255, 255, 0.07)",
  control: "rgba(255, 255, 255, 0.07)",
  custom: customColors,
  foreground: "#222225",
  foregroundCard: "#29292D",
  input: "#161618",
  mui: import_material.colors,
  overlay: "#303035",
  palette: PALETTE,
  swatches: PALETTE_SWATCHES
};
var getChipColors = (color, opacity = 0.5) => {
  const tint = (0, import_color2.default)(color).lighten(0.2);
  return {
    background: tint.fade(1 - opacity).toString(),
    border: `2px solid ${color}`,
    color: getContrastText(tint.mix((0, import_color2.default)(colors.foreground), 0.5).hex())
  };
};
var getContrastText = (background) => {
  const color = (0, import_color2.default)(background);
  return color.contrast((0, import_color2.default)(customColors.white)) >= color.contrast((0, import_color2.default)(customColors.black)) ? customColors.white : customColors.black;
};

// trabecula/utils/client/hooks.ts
var import_react2 = require("react");
var import_mobx = require("mobx");
var import_mobx_keystone = require("mobx-keystone");
var useElementResize = (ref, condition) => {
  const [dimensions, setDimensions] = (0, import_react2.useState)({ height: 0, left: 0, top: 0, width: 0 });
  (0, import_react2.useEffect)(() => {
    const nodeRef = ref == null ? void 0 : ref.current;
    const handleResize = () => {
      var _a;
      const rect = (_a = nodeRef == null ? void 0 : nodeRef.getBoundingClientRect) == null ? void 0 : _a.call(nodeRef);
      const next = {
        height: (nodeRef == null ? void 0 : nodeRef.offsetHeight) || 0,
        left: (rect == null ? void 0 : rect.left) || 0,
        top: (rect == null ? void 0 : rect.top) || 0,
        width: (nodeRef == null ? void 0 : nodeRef.offsetWidth) || 0
      };
      setDimensions(
        (prev) => prev.height === next.height && prev.left === next.left && prev.top === next.top && prev.width === next.width ? prev : next
      );
    };
    const observer2 = new ResizeObserver(handleResize);
    if (nodeRef) {
      handleResize();
      observer2.observe(nodeRef, { box: "border-box" });
    }
    window.addEventListener("resize", handleResize);
    return () => {
      observer2.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [ref, condition]);
  return dimensions;
};

// trabecula/utils/client/pagination.ts
var import_react3 = require("react");

// trabecula/utils/client/scrolling.ts
var import_react4 = require("react");

// trabecula/utils/client/store.ts
var import_mobx_keystone2 = require("mobx-keystone");

// trabecula/utils/client/toast.tsx
var import_unstyled = require("react-toastify/unstyled");
var import_jsx_runtime = require("react/jsx-runtime");
var toast = {
  error: import_unstyled.toast.error,
  info: import_unstyled.toast.info,
  success: import_unstyled.toast.success,
  warn: import_unstyled.toast.warn
};
var Toaster = class {
  constructor() {
    __publicField(this, "toastRef", null);
    __publicField(this, "toastTimeoutRef", null);
  }
  toast(text, options) {
    const autoClose = (options == null ? void 0 : options.autoClose) === false ? false : (options == null ? void 0 : options.autoClose) || 1e3;
    clearTimeout(this.toastTimeoutRef);
    if (autoClose) this.toastTimeoutRef = setTimeout(() => this.toastRef = null, autoClose);
    if (this.toastRef)
      import_unstyled.toast.update(this.toastRef, { autoClose, render: text, type: (options == null ? void 0 : options.type) || "info" });
    else this.toastRef = (0, import_unstyled.toast)(() => text, { autoClose, type: (options == null ? void 0 : options.type) || "info" });
  }
};
var STATUSES = {
  default: {
    color: colors.custom.blue,
    icon: "CircleNotifications"
  },
  error: {
    color: colors.custom.red,
    icon: "Error"
  },
  info: {
    color: colors.custom.blue,
    icon: "Info"
  },
  success: {
    color: colors.custom.green,
    icon: "CheckCircle"
  },
  warning: {
    color: colors.custom.orange,
    icon: "NewReleases"
  }
};
var useClasses = makeClasses({
  toast: {
    "& .Toastify__toast": {
      border: "none",
      color: colors.custom.white,
      fontFamily: "Karla",
      fontSize: "1.1rem",
      fontWeight: 500,
      whiteSpace: "break-spaces",
      "&-icon": { marginRight: "1em" },
      "&--default": { backgroundColor: STATUSES.default.color },
      "&--error": { backgroundColor: STATUSES.error.color },
      "&--info": { backgroundColor: STATUSES.info.color },
      "&--success": { backgroundColor: STATUSES.success.color },
      "&--warning": { backgroundColor: STATUSES.warning.color },
      "& .Toastify__close-button": {
        margin: 0,
        lineHeight: 1,
        color: colors.custom.lightGrey,
        "&:hover": {
          backgroundColor: "transparent",
          color: colors.custom.red
        }
      }
    },
    bottom: "3rem"
  }
});

// trabecula/components/activity/activity-modal.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ActivityModal = Comp(
  ({
    children,
    error,
    isEmpty,
    isLoading,
    onClose,
    onPageChange,
    onRefresh,
    page,
    pageCount,
    title = "Activity Log"
  }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Modal.Container, { onClose, height: "90%", width: "90%", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Modal.Header, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { preset: "title", children: title }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Modal.Content, { flex: 1, minHeight: 0, minWidth: 0, overflow: "hidden auto", spacing: "0.5rem", children: [
      error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { color: colors.custom.red, overflowWrap: "anywhere", whiteSpace: "pre-wrap", children: error }),
      isLoading && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { children: "Loading background operations..." }),
      !isLoading && !error && isEmpty && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { children: "No background operations." }),
      children
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Pagination, { inline: true, count: pageCount, page, onChange: onPageChange, siblingCount: 2 }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Modal.Footer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { text: "Refresh", icon: "Refresh", onClick: onRefresh, disabled: isLoading }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { text: "Close", icon: "Close", onClick: onClose })
    ] })
  ] })
);

// trabecula/components/activity/operation-card.tsx
var import_material2 = require("@mui/material");
var import_jsx_runtime3 = require("react/jsx-runtime");
var ActivityOperationCard = Comp(
  ({
    children,
    controls,
    dateText,
    error,
    icon,
    isActive,
    label,
    message,
    processedCount,
    statusColor,
    statusText,
    totalCount
  }) => {
    const { css } = useClasses2(null);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Card, { flex: "none", minWidth: 0, padding: { all: "0.6rem" }, spacing: "0.4rem", width: "100%", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(View, { row: true, align: "center", justify: "space-between", spacing: "1rem", wrap: "wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(View, { row: true, flex: 1, align: "center", minWidth: 0, spacing: "0.5rem", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { color: statusColor, name: icon }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { minWidth: 0, overflowWrap: "anywhere", whiteSpace: "normal", children: label })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(View, { row: true, align: "center", spacing: "0.75rem", wrap: "wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { color: statusColor, fontSize: "0.8em", whiteSpace: "nowrap", children: statusText }),
          controls
        ] })
      ] }),
      isActive && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_material2.LinearProgress,
        {
          value: totalCount > 0 ? Math.min(100, Math.max(0, processedCount / totalCount * 100)) : 0,
          variant: totalCount > 0 ? "determinate" : "indeterminate"
        }
      ),
      (error || message) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(View, { maxHeight: "12rem", minWidth: 0, overflow: "hidden auto", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Text,
        {
          className: css.message,
          color: error ? colors.custom.red : colors.custom.lightGrey,
          fontSize: "0.8em",
          minWidth: 0,
          overflowWrap: "anywhere",
          whiteSpace: "pre-wrap",
          children: error || message
        }
      ) }),
      dateText && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { color: colors.custom.lightGrey, flex: "none", fontSize: "0.8em", whiteSpace: "normal", children: dateText }),
      children
    ] });
  }
);
var useClasses2 = makeClasses({
  message: { userSelect: "text" }
});

// trabecula/components/buttons/button.tsx
var import_material3 = require("@mui/material");
var import_color3 = __toESM(require("color"));
var import_jsx_runtime4 = require("react/jsx-runtime");
var Button = (_a) => {
  var _b = _a, {
    borderColorOnHover,
    borderRadiuses = { all: CONTROL_RADIUS },
    borders,
    boxShadow,
    className,
    color = colors.control,
    colorOnHover,
    dense = false,
    endNode,
    fontFamily,
    fontSize = "1.15em",
    fontWeight = 400,
    height,
    href,
    icon,
    iconProps,
    iconRight,
    iconSize = "1.15em",
    justify = "center",
    loading = false,
    margins,
    maxWidth,
    minWidth = "fit-content",
    outlined = false,
    outlineFill = "transparent",
    outlineFillOnHover,
    padding,
    pill,
    pillPosition = "right",
    pillWidth,
    size = "small",
    startNode,
    text,
    textClassName,
    textColor,
    textColorOnHover,
    textProps = {},
    textTransform = "none",
    tooltip,
    tooltipProps,
    type = "button",
    underline = type === "link" ? "hover" : "none",
    variant = "contained",
    whiteSpace = "nowrap",
    width
  } = _b, props = __objRest(_b, [
    "borderColorOnHover",
    "borderRadiuses",
    "borders",
    "boxShadow",
    "className",
    "color",
    "colorOnHover",
    "dense",
    "endNode",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "height",
    "href",
    "icon",
    "iconProps",
    "iconRight",
    "iconSize",
    "justify",
    "loading",
    "margins",
    "maxWidth",
    "minWidth",
    "outlined",
    "outlineFill",
    "outlineFillOnHover",
    "padding",
    "pill",
    "pillPosition",
    "pillWidth",
    "size",
    "startNode",
    "text",
    "textClassName",
    "textColor",
    "textColorOnHover",
    "textProps",
    "textTransform",
    "tooltip",
    "tooltipProps",
    "type",
    "underline",
    "variant",
    "whiteSpace",
    "width"
  ]);
  const hasPill = pill !== void 0;
  const isLinkDisplay = type === "link";
  const defaultPadding = isLinkDisplay ? "0" : dense ? "0 0.5rem" : !text ? "0.3rem" : "0.3rem 0.7rem";
  const defaultHeight = !isLinkDisplay && dense ? DENSE_FORM_ROW_HEIGHT : void 0;
  const resolvedTextColor = textColor != null ? textColor : outlined ? color : isLinkDisplay ? colors.custom.lightBlue : colors.custom.white;
  const resolvedPadding = __spreadValues({ all: defaultPadding }, padding);
  const resolvedTextColorOnHover = textColorOnHover != null ? textColorOnHover : colorOnHover && outlined ? colorOnHover : resolvedTextColor;
  const { css, cx } = useClasses3({
    borderColorOnHover,
    borderRadiuses,
    borders,
    boxShadow,
    color,
    colorOnHover,
    height: height != null ? height : defaultHeight,
    isLinkDisplay,
    justify,
    margins,
    maxWidth,
    minWidth,
    outlined,
    outlineFill,
    outlineFillOnHover,
    padding: hasPill ? { all: 0 } : resolvedPadding,
    textColor: resolvedTextColor,
    textColorOnHover: resolvedTextColorOnHover,
    textTransform,
    underline,
    whiteSpace,
    width
  });
  const pillNode = hasPill && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    Pill,
    {
      className: css.pill,
      fontFamily,
      fontSize,
      fontWeight,
      width: pillWidth,
      children: pill
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    import_material3.Button,
    __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, props), {
      size,
      variant
    }), href ? { component: "a", href } : {}), {
      className: cx(css.root, className),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LoadingOverlay, { isLoading: loading, spinnerSize: iconSize }),
        pillPosition === "left" && pillNode,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          View,
          {
            row: true,
            justify,
            spacing: "0.3rem",
            height: "100%",
            width: "100%",
            minWidth: 0,
            padding: hasPill ? resolvedPadding : void 0,
            children: [
              startNode,
              icon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, __spreadValues({ name: icon, size: iconSize }, iconProps)),
              typeof text === "string" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                Text,
                __spreadProps(__spreadValues({
                  fontFamily,
                  fontSize,
                  fontWeight,
                  textTransform
                }, textProps), {
                  className: cx(css.text, textClassName, textProps.className),
                  children: text
                })
              ) : text,
              iconRight && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, __spreadValues({ name: iconRight, size: iconSize }, iconProps)),
              endNode
            ]
          }
        ),
        pillPosition === "right" && pillNode
      ]
    })
  ) });
};
var getHoverColor = (color) => {
  const fill = (0, import_color3.default)(color);
  const alpha = fill.alpha();
  if (alpha > 0 && alpha < 1) return fill.alpha(Math.min(alpha + 0.05, 1)).string();
  else return fill.lighten(0.1).string();
};
var useClasses3 = makeClasses((props) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const bgColor = props.outlined ? props.outlineFill : props.isLinkDisplay ? "transparent" : props.color;
  const bgColorOnHover = props.isLinkDisplay ? "transparent" : props.outlined ? (_a = props.outlineFillOnHover) != null ? _a : (0, import_color3.default)(props.outlineFill).lighten(0.1).string() : (_b = props.colorOnHover) != null ? _b : getHoverColor(props.color);
  const borderColor = props.outlined ? props.color : props.isLinkDisplay || (0, import_color3.default)(props.color).alpha() === 0 ? "transparent" : colors.border;
  const borderColorOnHover = (_c = props.borderColorOnHover) != null ? _c : props.outlined && props.colorOnHover ? props.colorOnHover : void 0;
  const linkPadding = props.isLinkDisplay && !((_d = props.padding) == null ? void 0 : _d.all) ? 0 : void 0;
  const textDecoration = props.underline === "always" ? "underline" : "none";
  const textDecorationOnHover = props.underline === "none" ? "none" : "underline";
  return {
    pill: {
      alignSelf: "stretch"
    },
    root: __spreadProps(__spreadValues(__spreadValues(__spreadValues({
      position: "relative",
      display: "flex",
      flexDirection: "row",
      justifyContent: props.justify,
      alignItems: "center"
    }, makeBorderRadiuses(props.borderRadiuses)), makeBorders(__spreadValues({ all: `1px solid ${borderColor}` }, props.borders))), makeMargins(props.margins)), {
      padding: (_e = props.padding) == null ? void 0 : _e.all,
      paddingTop: (_g = (_f = props.padding) == null ? void 0 : _f.top) != null ? _g : linkPadding,
      paddingBottom: (_i = (_h = props.padding) == null ? void 0 : _h.bottom) != null ? _i : linkPadding,
      paddingRight: (_k = (_j = props.padding) == null ? void 0 : _j.right) != null ? _k : linkPadding,
      paddingLeft: (_m = (_l = props.padding) == null ? void 0 : _l.left) != null ? _m : linkPadding,
      maxWidth: props.maxWidth,
      minWidth: props.minWidth,
      height: props.height,
      width: props.width,
      backgroundColor: bgColor,
      boxShadow: (_n = props.boxShadow) != null ? _n : "none",
      color: props.textColor,
      textDecoration,
      textTransform: props.textTransform,
      overflow: "hidden",
      "&:active": {
        color: props.textColor,
        textDecoration
      },
      "&:link": {
        color: props.textColor
      },
      "&:hover, &:link:hover, &:visited:hover": {
        backgroundColor: bgColorOnHover,
        borderColor: borderColorOnHover,
        color: props.textColorOnHover,
        boxShadow: (_o = props.boxShadow) != null ? _o : props.isLinkDisplay ? "none" : void 0,
        textDecoration: `${textDecorationOnHover} !important`
      },
      "&:visited": {
        color: props.textColor,
        textDecoration
      },
      "&.Mui-disabled": {
        backgroundColor: bgColor,
        color: props.textColor,
        opacity: 0.5
      }
    }),
    text: {
      alignSelf: "center",
      lineHeight: 1.1,
      overflow: "hidden",
      textOverflow: "ellipsis",
      transition: "all 100ms ease-in-out",
      textTransform: props.textTransform,
      whiteSpace: props.whiteSpace
    }
  };
});

// trabecula/components/buttons/button-with-inset.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var ButtonWithInset = Comp(
  (_a) => {
    var _b = _a, { insetText, insetWidth = "2.5rem" } = _b, props = __objRest(_b, ["insetText", "insetWidth"]);
    const { css } = useClasses4({ insetWidth });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      Button,
      __spreadValues({
        startNode: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(View, { column: true, className: css.insetContainer, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Text, { fontSize: "0.7em", children: insetText }) }),
        justify: "flex-start",
        width: "100%",
        padding: { all: 0 }
      }, props)
    );
  }
);
var useClasses4 = makeClasses((props) => ({
  insetContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: "0.5rem",
    padding: "0.5rem 0.4rem 0.5rem 0.5rem",
    width: props.insetWidth,
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    "& > span": {
      whiteSpace: "nowrap",
      cursor: "pointer"
    }
  }
}));

// trabecula/components/buttons/color-picker.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var ColorPicker = Comp(
  (_a) => {
    var _b = _a, {
      label = "Color",
      menuProps = {},
      noIcon = false,
      setValue,
      swatches = [],
      usedColors = [],
      value,
      viewProps = {},
      width = "fit-content"
    } = _b, buttonProps = __objRest(_b, [
      "label",
      "menuProps",
      "noIcon",
      "setValue",
      "swatches",
      "usedColors",
      "value",
      "viewProps",
      "width"
    ]);
    var _a2;
    const { css } = useClasses5(null);
    const handleNoColor = () => setValue(null);
    const renderSwatch = (c) => {
      var _a3;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        IconButton,
        {
          name: "Circle",
          iconProps: { color: c, size: "1.4em" },
          size: "small",
          sx: { border: `3px solid ${value === c ? c : "transparent"}` },
          title: (_a3 = getPaletteColorName(c)) != null ? _a3 : c,
          onClick: () => setValue(c)
        },
        c
      );
    };
    const renderButton = (onOpen) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Button,
      __spreadProps(__spreadValues({}, buttonProps), {
        onClick: onOpen,
        justify: "center",
        padding: { left: "0.5em", right: "0.5em" },
        width,
        text: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { row: true, spacing: "0.5rem", align: "center", children: [
          !noIcon && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "Palette", size: "1.15em" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { lineHeight: 1, children: label }),
          value !== null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "Circle", color: value, size: "1.15em" })
        ] })
      })
    );
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(MenuButton, __spreadProps(__spreadValues({ button: renderButton, keepMounted: false }, menuProps), { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      View,
      __spreadProps(__spreadValues({
        column: true,
        maxHeight: "30rem",
        padding: { all: "0.5rem" },
        spacing: "0.5rem",
        overflow: "hidden"
      }, viewProps), {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            Button,
            {
              text: "No Color",
              icon: "Close",
              onClick: handleNoColor,
              color: value === null ? colors.control : "transparent",
              colorOnHover: colors.control,
              textColor: value === null ? colors.custom.white : colors.custom.lightGrey
            }
          ),
          usedColors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(HeaderWrapper, { header: "In Use", column: true, flex: "none", bgColor: colors.foreground, children: chunkArray([...new Set(usedColors)], ((_a2 = swatches[0]) == null ? void 0 : _a2.length) || 7).map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(View, { row: true, children: row.map(renderSwatch) }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            HeaderWrapper,
            {
              header: "Palette",
              column: true,
              flex: "0 1 auto",
              minHeight: 0,
              overflow: "hidden",
              bgColor: colors.foreground,
              children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                View,
                {
                  column: true,
                  flex: "0 1 auto",
                  minHeight: 0,
                  overflow: "hidden auto",
                  className: css.palette,
                  children: swatches.map((swatch, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(View, { row: true, children: swatch.map(renderSwatch) }, i))
                }
              )
            }
          )
        ]
      })
    ) }));
  }
);
var useClasses5 = makeClasses({
  palette: {
    scrollbarGutter: "stable"
  }
});

// trabecula/components/buttons/icon.tsx
var import_material4 = require("@mui/material");
var import_jsx_runtime7 = require("react/jsx-runtime");
var IconButton = (_a) => {
  var _b = _a, {
    children,
    className,
    color,
    disabled,
    iconProps = {},
    margins,
    name,
    padding = {},
    tooltip,
    tooltipProps
  } = _b, props = __objRest(_b, [
    "children",
    "className",
    "color",
    "disabled",
    "iconProps",
    "margins",
    "name",
    "padding",
    "tooltip",
    "tooltipProps"
  ]);
  const { css, cx } = useClasses6({ disabled, margins, padding });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_material4.IconButton, __spreadProps(__spreadValues({}, props), { disabled, className: cx(css.root, className), children: [
    name && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, __spreadProps(__spreadValues({}, iconProps), { color: color != null ? color : iconProps.color, name })),
    children
  ] })) });
};
var useClasses6 = makeClasses((props) => ({
  root: __spreadProps(__spreadValues(__spreadValues({}, makeMargins(props.margins)), makePadding(props.padding)), {
    borderRadius: CONTROL_RADIUS,
    opacity: props.disabled ? 0.5 : 1,
    transition: "all 100ms ease-in-out"
  })
}));

// trabecula/components/buttons/icon-picker.tsx
var import_react5 = require("react");
var import_material5 = require("@mui/material");

// trabecula/_generated/client/icons.ts
var COUNTRY_FLAG_LIGATURES = {
  FlagAd: "flag_ad",
  FlagAe: "flag_ae",
  FlagAf: "flag_af",
  FlagAfghanistan: "flag_afghanistan",
  FlagAg: "flag_ag",
  FlagAi: "flag_ai",
  FlagAl: "flag_al",
  FlagAlandIslands: "flag_aland_islands",
  FlagAlbania: "flag_albania",
  FlagAlgeria: "flag_algeria",
  FlagAm: "flag_am",
  FlagAmericanSamoa: "flag_american_samoa",
  FlagAndorra: "flag_andorra",
  FlagAngola: "flag_angola",
  FlagAnguilla: "flag_anguilla",
  FlagAntarctica: "flag_antarctica",
  FlagAntiguaAndBarbuda: "flag_antigua_and_barbuda",
  FlagAo: "flag_ao",
  FlagAq: "flag_aq",
  FlagAr: "flag_ar",
  FlagArgentina: "flag_argentina",
  FlagArmenia: "flag_armenia",
  FlagAruba: "flag_aruba",
  FlagAs: "flag_as",
  FlagAt: "flag_at",
  FlagAu: "flag_au",
  FlagAustralia: "flag_australia",
  FlagAustria: "flag_austria",
  FlagAw: "flag_aw",
  FlagAx: "flag_ax",
  FlagAz: "flag_az",
  FlagAzerbaijan: "flag_azerbaijan",
  FlagBa: "flag_ba",
  FlagBahamas: "flag_bahamas",
  FlagBahrain: "flag_bahrain",
  FlagBangladesh: "flag_bangladesh",
  FlagBarbados: "flag_barbados",
  FlagBb: "flag_bb",
  FlagBd: "flag_bd",
  FlagBe: "flag_be",
  FlagBelarus: "flag_belarus",
  FlagBelgium: "flag_belgium",
  FlagBelize: "flag_belize",
  FlagBenin: "flag_benin",
  FlagBermuda: "flag_bermuda",
  FlagBf: "flag_bf",
  FlagBg: "flag_bg",
  FlagBh: "flag_bh",
  FlagBhutan: "flag_bhutan",
  FlagBi: "flag_bi",
  FlagBj: "flag_bj",
  FlagBl: "flag_bl",
  FlagBm: "flag_bm",
  FlagBn: "flag_bn",
  FlagBo: "flag_bo",
  FlagBolivia: "flag_bolivia",
  FlagBonaireSintEustatiusAndSaba: "flag_bonaire_sint_eustatius_and_saba",
  FlagBosniaAndHerzegovina: "flag_bosnia_and_herzegovina",
  FlagBotswana: "flag_botswana",
  FlagBouvetIsland: "flag_bouvet_island",
  FlagBq: "flag_bq",
  FlagBr: "flag_br",
  FlagBrazil: "flag_brazil",
  FlagBritishIndianOceanTerritory: "flag_british_indian_ocean_territory",
  FlagBruneiDarussalam: "flag_brunei_darussalam",
  FlagBs: "flag_bs",
  FlagBt: "flag_bt",
  FlagBulgaria: "flag_bulgaria",
  FlagBurkinaFaso: "flag_burkina_faso",
  FlagBurundi: "flag_burundi",
  FlagBv: "flag_bv",
  FlagBw: "flag_bw",
  FlagBy: "flag_by",
  FlagBz: "flag_bz",
  FlagCa: "flag_ca",
  FlagCaboVerde: "flag_cabo_verde",
  FlagCambodia: "flag_cambodia",
  FlagCameroon: "flag_cameroon",
  FlagCanada: "flag_canada",
  FlagCaymanIslands: "flag_cayman_islands",
  FlagCc: "flag_cc",
  FlagCd: "flag_cd",
  FlagCentralAfricanRepublic: "flag_central_african_republic",
  FlagCf: "flag_cf",
  FlagCg: "flag_cg",
  FlagCh: "flag_ch",
  FlagChad: "flag_chad",
  FlagChile: "flag_chile",
  FlagChina: "flag_china",
  FlagChristmasIsland: "flag_christmas_island",
  FlagCi: "flag_ci",
  FlagCk: "flag_ck",
  FlagCl: "flag_cl",
  FlagCm: "flag_cm",
  FlagCn: "flag_cn",
  FlagCo: "flag_co",
  FlagCocosKeelingIslands: "flag_cocos_keeling_islands",
  FlagColombia: "flag_colombia",
  FlagComoros: "flag_comoros",
  FlagCookIslands: "flag_cook_islands",
  FlagCostaRica: "flag_costa_rica",
  FlagCoteDIvoire: "flag_cote_d_ivoire",
  FlagCr: "flag_cr",
  FlagCroatia: "flag_croatia",
  FlagCu: "flag_cu",
  FlagCuba: "flag_cuba",
  FlagCuracao: "flag_curacao",
  FlagCv: "flag_cv",
  FlagCw: "flag_cw",
  FlagCx: "flag_cx",
  FlagCy: "flag_cy",
  FlagCyprus: "flag_cyprus",
  FlagCz: "flag_cz",
  FlagCzechRepublic: "flag_czech_republic",
  FlagDe: "flag_de",
  FlagDemocraticRepublicOfTheCongo: "flag_democratic_republic_of_the_congo",
  FlagDenmark: "flag_denmark",
  FlagDj: "flag_dj",
  FlagDjibouti: "flag_djibouti",
  FlagDk: "flag_dk",
  FlagDm: "flag_dm",
  FlagDo: "flag_do",
  FlagDominica: "flag_dominica",
  FlagDominicanRepublic: "flag_dominican_republic",
  FlagDz: "flag_dz",
  FlagEc: "flag_ec",
  FlagEcuador: "flag_ecuador",
  FlagEe: "flag_ee",
  FlagEg: "flag_eg",
  FlagEgypt: "flag_egypt",
  FlagEh: "flag_eh",
  FlagElSalvador: "flag_el_salvador",
  FlagEngland: "flag_england",
  FlagEquatorialGuinea: "flag_equatorial_guinea",
  FlagEr: "flag_er",
  FlagEritrea: "flag_eritrea",
  FlagEs: "flag_es",
  FlagEstonia: "flag_estonia",
  FlagEswatini: "flag_eswatini",
  FlagEt: "flag_et",
  FlagEthiopia: "flag_ethiopia",
  FlagFalklandIslands: "flag_falkland_islands",
  FlagFaroeIslands: "flag_faroe_islands",
  FlagFederatedStatesOfMicronesia: "flag_federated_states_of_micronesia",
  FlagFi: "flag_fi",
  FlagFiji: "flag_fiji",
  FlagFinland: "flag_finland",
  FlagFj: "flag_fj",
  FlagFk: "flag_fk",
  FlagFm: "flag_fm",
  FlagFo: "flag_fo",
  FlagFr: "flag_fr",
  FlagFrance: "flag_france",
  FlagFrenchGuiana: "flag_french_guiana",
  FlagFrenchPolynesia: "flag_french_polynesia",
  FlagFrenchSouthernTerritories: "flag_french_southern_territories",
  FlagGa: "flag_ga",
  FlagGabon: "flag_gabon",
  FlagGambia: "flag_gambia",
  FlagGb: "flag_gb",
  FlagGbEng: "flag_gb_eng",
  FlagGbSct: "flag_gb_sct",
  FlagGbWls: "flag_gb_wls",
  FlagGd: "flag_gd",
  FlagGe: "flag_ge",
  FlagGeorgia: "flag_georgia",
  FlagGermany: "flag_germany",
  FlagGf: "flag_gf",
  FlagGg: "flag_gg",
  FlagGh: "flag_gh",
  FlagGhana: "flag_ghana",
  FlagGi: "flag_gi",
  FlagGibraltar: "flag_gibraltar",
  FlagGl: "flag_gl",
  FlagGm: "flag_gm",
  FlagGn: "flag_gn",
  FlagGp: "flag_gp",
  FlagGq: "flag_gq",
  FlagGr: "flag_gr",
  FlagGreece: "flag_greece",
  FlagGreenland: "flag_greenland",
  FlagGrenada: "flag_grenada",
  FlagGs: "flag_gs",
  FlagGt: "flag_gt",
  FlagGu: "flag_gu",
  FlagGuadeloupe: "flag_guadeloupe",
  FlagGuam: "flag_guam",
  FlagGuatemala: "flag_guatemala",
  FlagGuernsey: "flag_guernsey",
  FlagGuinea: "flag_guinea",
  FlagGuineaBissau: "flag_guinea_bissau",
  FlagGuyana: "flag_guyana",
  FlagGw: "flag_gw",
  FlagGy: "flag_gy",
  FlagHaiti: "flag_haiti",
  FlagHeardIslandAndMcdonaldIslands: "flag_heard_island_and_mcdonald_islands",
  FlagHk: "flag_hk",
  FlagHm: "flag_hm",
  FlagHn: "flag_hn",
  FlagHolySee: "flag_holy_see",
  FlagHonduras: "flag_honduras",
  FlagHongKong: "flag_hong_kong",
  FlagHr: "flag_hr",
  FlagHt: "flag_ht",
  FlagHu: "flag_hu",
  FlagHungary: "flag_hungary",
  FlagIceland: "flag_iceland",
  FlagId: "flag_id",
  FlagIe: "flag_ie",
  FlagIl: "flag_il",
  FlagIm: "flag_im",
  FlagIn: "flag_in",
  FlagIndia: "flag_india",
  FlagIndonesia: "flag_indonesia",
  FlagIo: "flag_io",
  FlagIq: "flag_iq",
  FlagIr: "flag_ir",
  FlagIran: "flag_iran",
  FlagIraq: "flag_iraq",
  FlagIreland: "flag_ireland",
  FlagIs: "flag_is",
  FlagIsleOfMan: "flag_isle_of_man",
  FlagIsrael: "flag_israel",
  FlagIt: "flag_it",
  FlagItaly: "flag_italy",
  FlagJamaica: "flag_jamaica",
  FlagJapan: "flag_japan",
  FlagJe: "flag_je",
  FlagJersey: "flag_jersey",
  FlagJm: "flag_jm",
  FlagJo: "flag_jo",
  FlagJordan: "flag_jordan",
  FlagJp: "flag_jp",
  FlagKazakhstan: "flag_kazakhstan",
  FlagKe: "flag_ke",
  FlagKenya: "flag_kenya",
  FlagKg: "flag_kg",
  FlagKh: "flag_kh",
  FlagKi: "flag_ki",
  FlagKiribati: "flag_kiribati",
  FlagKm: "flag_km",
  FlagKn: "flag_kn",
  FlagKosovo: "flag_kosovo",
  FlagKp: "flag_kp",
  FlagKr: "flag_kr",
  FlagKuwait: "flag_kuwait",
  FlagKw: "flag_kw",
  FlagKy: "flag_ky",
  FlagKyrgyzstan: "flag_kyrgyzstan",
  FlagKz: "flag_kz",
  FlagLa: "flag_la",
  FlagLaos: "flag_laos",
  FlagLatvia: "flag_latvia",
  FlagLb: "flag_lb",
  FlagLc: "flag_lc",
  FlagLebanon: "flag_lebanon",
  FlagLesotho: "flag_lesotho",
  FlagLi: "flag_li",
  FlagLiberia: "flag_liberia",
  FlagLibya: "flag_libya",
  FlagLiechtenstein: "flag_liechtenstein",
  FlagLithuania: "flag_lithuania",
  FlagLk: "flag_lk",
  FlagLr: "flag_lr",
  FlagLs: "flag_ls",
  FlagLt: "flag_lt",
  FlagLu: "flag_lu",
  FlagLuxembourg: "flag_luxembourg",
  FlagLv: "flag_lv",
  FlagLy: "flag_ly",
  FlagMa: "flag_ma",
  FlagMacau: "flag_macau",
  FlagMadagascar: "flag_madagascar",
  FlagMalawi: "flag_malawi",
  FlagMalaysia: "flag_malaysia",
  FlagMaldives: "flag_maldives",
  FlagMali: "flag_mali",
  FlagMalta: "flag_malta",
  FlagMarshallIslands: "flag_marshall_islands",
  FlagMartinique: "flag_martinique",
  FlagMauritania: "flag_mauritania",
  FlagMauritius: "flag_mauritius",
  FlagMayotte: "flag_mayotte",
  FlagMc: "flag_mc",
  FlagMd: "flag_md",
  FlagMe: "flag_me",
  FlagMexico: "flag_mexico",
  FlagMf: "flag_mf",
  FlagMg: "flag_mg",
  FlagMh: "flag_mh",
  FlagMk: "flag_mk",
  FlagMl: "flag_ml",
  FlagMm: "flag_mm",
  FlagMn: "flag_mn",
  FlagMo: "flag_mo",
  FlagMoldova: "flag_moldova",
  FlagMonaco: "flag_monaco",
  FlagMongolia: "flag_mongolia",
  FlagMontenegro: "flag_montenegro",
  FlagMontserrat: "flag_montserrat",
  FlagMorocco: "flag_morocco",
  FlagMozambique: "flag_mozambique",
  FlagMp: "flag_mp",
  FlagMq: "flag_mq",
  FlagMr: "flag_mr",
  FlagMs: "flag_ms",
  FlagMt: "flag_mt",
  FlagMu: "flag_mu",
  FlagMv: "flag_mv",
  FlagMw: "flag_mw",
  FlagMx: "flag_mx",
  FlagMy: "flag_my",
  FlagMyanmar: "flag_myanmar",
  FlagMz: "flag_mz",
  FlagNa: "flag_na",
  FlagNamibia: "flag_namibia",
  FlagNauru: "flag_nauru",
  FlagNc: "flag_nc",
  FlagNe: "flag_ne",
  FlagNepal: "flag_nepal",
  FlagNetherlands: "flag_netherlands",
  FlagNewCaledonia: "flag_new_caledonia",
  FlagNewZealand: "flag_new_zealand",
  FlagNf: "flag_nf",
  FlagNg: "flag_ng",
  FlagNi: "flag_ni",
  FlagNicaragua: "flag_nicaragua",
  FlagNiger: "flag_niger",
  FlagNigeria: "flag_nigeria",
  FlagNiue: "flag_niue",
  FlagNl: "flag_nl",
  FlagNo: "flag_no",
  FlagNorfolkIsland: "flag_norfolk_island",
  FlagNorthKorea: "flag_north_korea",
  FlagNorthMacedonia: "flag_north_macedonia",
  FlagNorthernMarianaIslands: "flag_northern_mariana_islands",
  FlagNorway: "flag_norway",
  FlagNp: "flag_np",
  FlagNr: "flag_nr",
  FlagNu: "flag_nu",
  FlagNz: "flag_nz",
  FlagOm: "flag_om",
  FlagOman: "flag_oman",
  FlagPa: "flag_pa",
  FlagPakistan: "flag_pakistan",
  FlagPalau: "flag_palau",
  FlagPanama: "flag_panama",
  FlagPapuaNewGuinea: "flag_papua_new_guinea",
  FlagParaguay: "flag_paraguay",
  FlagPe: "flag_pe",
  FlagPeru: "flag_peru",
  FlagPf: "flag_pf",
  FlagPg: "flag_pg",
  FlagPh: "flag_ph",
  FlagPhilippines: "flag_philippines",
  FlagPitcairn: "flag_pitcairn",
  FlagPk: "flag_pk",
  FlagPl: "flag_pl",
  FlagPm: "flag_pm",
  FlagPn: "flag_pn",
  FlagPoland: "flag_poland",
  FlagPortugal: "flag_portugal",
  FlagPr: "flag_pr",
  FlagPs: "flag_ps",
  FlagPt: "flag_pt",
  FlagPuertoRico: "flag_puerto_rico",
  FlagPw: "flag_pw",
  FlagPy: "flag_py",
  FlagQa: "flag_qa",
  FlagQatar: "flag_qatar",
  FlagRe: "flag_re",
  FlagRepublicOfTheCongo: "flag_republic_of_the_congo",
  FlagReunion: "flag_reunion",
  FlagRo: "flag_ro",
  FlagRomania: "flag_romania",
  FlagRs: "flag_rs",
  FlagRu: "flag_ru",
  FlagRussia: "flag_russia",
  FlagRw: "flag_rw",
  FlagRwanda: "flag_rwanda",
  FlagSa: "flag_sa",
  FlagSaintBarthelemy: "flag_saint_barthelemy",
  FlagSaintHelenaAscensionAndTristanDaCunha: "flag_saint_helena_ascension_and_tristan_da_cunha",
  FlagSaintKittsAndNevis: "flag_saint_kitts_and_nevis",
  FlagSaintLucia: "flag_saint_lucia",
  FlagSaintMartin: "flag_saint_martin",
  FlagSaintPierreAndMiquelon: "flag_saint_pierre_and_miquelon",
  FlagSaintVincentAndTheGrenadines: "flag_saint_vincent_and_the_grenadines",
  FlagSamoa: "flag_samoa",
  FlagSanMarino: "flag_san_marino",
  FlagSaoTomeAndPrincipe: "flag_sao_tome_and_principe",
  FlagSaudiArabia: "flag_saudi_arabia",
  FlagSb: "flag_sb",
  FlagSc: "flag_sc",
  FlagScotland: "flag_scotland",
  FlagSd: "flag_sd",
  FlagSe: "flag_se",
  FlagSenegal: "flag_senegal",
  FlagSerbia: "flag_serbia",
  FlagSeychelles: "flag_seychelles",
  FlagSg: "flag_sg",
  FlagSh: "flag_sh",
  FlagSi: "flag_si",
  FlagSierraLeone: "flag_sierra_leone",
  FlagSingapore: "flag_singapore",
  FlagSintMaarten: "flag_sint_maarten",
  FlagSj: "flag_sj",
  FlagSk: "flag_sk",
  FlagSl: "flag_sl",
  FlagSlovakia: "flag_slovakia",
  FlagSlovenia: "flag_slovenia",
  FlagSm: "flag_sm",
  FlagSn: "flag_sn",
  FlagSo: "flag_so",
  FlagSolomonIslands: "flag_solomon_islands",
  FlagSomalia: "flag_somalia",
  FlagSouthAfrica: "flag_south_africa",
  FlagSouthGeorgiaAndTheSouthSandwichIslands: "flag_south_georgia_and_the_south_sandwich_islands",
  FlagSouthKorea: "flag_south_korea",
  FlagSouthSudan: "flag_south_sudan",
  FlagSpain: "flag_spain",
  FlagSr: "flag_sr",
  FlagSriLanka: "flag_sri_lanka",
  FlagSs: "flag_ss",
  FlagSt: "flag_st",
  FlagStateOfPalestine: "flag_state_of_palestine",
  FlagSudan: "flag_sudan",
  FlagSuriname: "flag_suriname",
  FlagSv: "flag_sv",
  FlagSvalbardAndJanMayen: "flag_svalbard_and_jan_mayen",
  FlagSweden: "flag_sweden",
  FlagSwitzerland: "flag_switzerland",
  FlagSx: "flag_sx",
  FlagSy: "flag_sy",
  FlagSyria: "flag_syria",
  FlagSz: "flag_sz",
  FlagTaiwan: "flag_taiwan",
  FlagTajikistan: "flag_tajikistan",
  FlagTanzania: "flag_tanzania",
  FlagTc: "flag_tc",
  FlagTd: "flag_td",
  FlagTf: "flag_tf",
  FlagTg: "flag_tg",
  FlagTh: "flag_th",
  FlagThailand: "flag_thailand",
  FlagTimorLeste: "flag_timor_leste",
  FlagTj: "flag_tj",
  FlagTk: "flag_tk",
  FlagTl: "flag_tl",
  FlagTm: "flag_tm",
  FlagTn: "flag_tn",
  FlagTo: "flag_to",
  FlagTogo: "flag_togo",
  FlagTokelau: "flag_tokelau",
  FlagTonga: "flag_tonga",
  FlagTr: "flag_tr",
  FlagTrinidadAndTobago: "flag_trinidad_and_tobago",
  FlagTt: "flag_tt",
  FlagTunisia: "flag_tunisia",
  FlagTurkiye: "flag_turkiye",
  FlagTurkmenistan: "flag_turkmenistan",
  FlagTurksAndCaicosIslands: "flag_turks_and_caicos_islands",
  FlagTuvalu: "flag_tuvalu",
  FlagTv: "flag_tv",
  FlagTw: "flag_tw",
  FlagTz: "flag_tz",
  FlagUa: "flag_ua",
  FlagUg: "flag_ug",
  FlagUganda: "flag_uganda",
  FlagUkraine: "flag_ukraine",
  FlagUm: "flag_um",
  FlagUnitedArabEmirates: "flag_united_arab_emirates",
  FlagUnitedKingdom: "flag_united_kingdom",
  FlagUnitedStatesMinorOutlyingIslands: "flag_united_states_minor_outlying_islands",
  FlagUnitedStatesOfAmerica: "flag_united_states_of_america",
  FlagUruguay: "flag_uruguay",
  FlagUs: "flag_us",
  FlagUy: "flag_uy",
  FlagUz: "flag_uz",
  FlagUzbekistan: "flag_uzbekistan",
  FlagVa: "flag_va",
  FlagVanuatu: "flag_vanuatu",
  FlagVc: "flag_vc",
  FlagVe: "flag_ve",
  FlagVenezuela: "flag_venezuela",
  FlagVg: "flag_vg",
  FlagVi: "flag_vi",
  FlagVietnam: "flag_vietnam",
  FlagVirginIslandsBritish: "flag_virgin_islands_british",
  FlagVirginIslandsUS: "flag_virgin_islands_u_s",
  FlagVn: "flag_vn",
  FlagVu: "flag_vu",
  FlagWales: "flag_wales",
  FlagWallisAndFutuna: "flag_wallis_and_futuna",
  FlagWesternSahara: "flag_western_sahara",
  FlagWf: "flag_wf",
  FlagWs: "flag_ws",
  FlagXk: "flag_xk",
  FlagYe: "flag_ye",
  FlagYemen: "flag_yemen",
  FlagYt: "flag_yt",
  FlagZa: "flag_za",
  FlagZambia: "flag_zambia",
  FlagZimbabwe: "flag_zimbabwe",
  FlagZm: "flag_zm",
  FlagZw: "flag_zw"
};
var MUI_ICON_LIGATURES = {
  "10k": "10k",
  "10mp": "10mp",
  "11mp": "11mp",
  "123": "123",
  "12mp": "12mp",
  "13mp": "13mp",
  "14mp": "14mp",
  "15mp": "15mp",
  "16mp": "16mp",
  "17mp": "17mp",
  "18UpRating": "18_up_rating",
  "18mp": "18mp",
  "19mp": "19mp",
  "1k": "1k",
  "1kPlus": "1k_plus",
  "1xMobiledata": "1x_mobiledata",
  "1xMobiledataBadge": "1x_mobiledata_badge",
  "20mp": "20mp",
  "21mp": "21mp",
  "22mp": "22mp",
  "23mp": "23mp",
  "24fpsSelect": "24fps_select",
  "24mp": "24mp",
  "2d": "2d",
  "2d2": "2d_2",
  "2k": "2k",
  "2kPlus": "2k_plus",
  "2mp": "2mp",
  "30fps": "30fps",
  "30fpsSelect": "30fps_select",
  "360": "360",
  "3d": "3d",
  "3d2": "3d_2",
  "3dRotation": "3d_rotation",
  "3gMobiledata": "3g_mobiledata",
  "3gMobiledataBadge": "3g_mobiledata_badge",
  "3k": "3k",
  "3kPlus": "3k_plus",
  "3mp": "3mp",
  "3p": "3p",
  "4gMobiledata": "4g_mobiledata",
  "4gMobiledataBadge": "4g_mobiledata_badge",
  "4gPlusMobiledata": "4g_plus_mobiledata",
  "4k": "4k",
  "4kPlus": "4k_plus",
  "4mp": "4mp",
  "50mp": "50mp",
  "5g": "5g",
  "5gMobiledataBadge": "5g_mobiledata_badge",
  "5k": "5k",
  "5kPlus": "5k_plus",
  "5mp": "5mp",
  "60fps": "60fps",
  "60fpsSelect": "60fps_select",
  "6FtApart": "6_ft_apart",
  "6k": "6k",
  "6kPlus": "6k_plus",
  "6mp": "6mp",
  "7k": "7k",
  "7kPlus": "7k_plus",
  "7mp": "7mp",
  "8k": "8k",
  "8kPlus": "8k_plus",
  "8mp": "8mp",
  "9k": "9k",
  "9kPlus": "9k_plus",
  "9mp": "9mp",
  Abc: "abc",
  AcUnit: "ac_unit",
  AccessAlarm: "access_alarm",
  AccessAlarms: "access_alarms",
  AccessTime: "access_time",
  AccessTimeFilled: "access_time_filled",
  Accessibility: "accessibility",
  AccessibilityNew: "accessibility_new",
  Accessible: "accessible",
  AccessibleForward: "accessible_forward",
  AccessibleMenu: "accessible_menu",
  AccountBalance: "account_balance",
  AccountBalanceWallet: "account_balance_wallet",
  AccountBox: "account_box",
  AccountChild: "account_child",
  AccountChildInvert: "account_child_invert",
  AccountCircle: "account_circle",
  AccountCircleFilled: "account_circle_filled",
  AccountCircleOff: "account_circle_off",
  AccountTree: "account_tree",
  ActionKey: "action_key",
  ActivityZone: "activity_zone",
  Acupuncture: "acupuncture",
  Acute: "acute",
  Ad: "ad",
  AdGroup: "ad_group",
  AdGroupOff: "ad_group_off",
  AdOff: "ad_off",
  AdUnits: "ad_units",
  AdaptiveAudioMic: "adaptive_audio_mic",
  AdaptiveAudioMicOff: "adaptive_audio_mic_off",
  Adb: "adb",
  Add: "add",
  Add2: "add_2",
  AddAPhoto: "add_a_photo",
  AddAd: "add_ad",
  AddAlarm: "add_alarm",
  AddAlert: "add_alert",
  AddBox: "add_box",
  AddBusiness: "add_business",
  AddCall: "add_call",
  AddCard: "add_card",
  AddChart: "add_chart",
  AddCircle: "add_circle",
  AddCircleOutline: "add_circle_outline",
  AddColumnLeft: "add_column_left",
  AddColumnRight: "add_column_right",
  AddComment: "add_comment",
  AddDiamond: "add_diamond",
  AddHome: "add_home",
  AddHomeWork: "add_home_work",
  AddIcCall: "add_ic_call",
  AddLink: "add_link",
  AddLocation: "add_location",
  AddLocationAlt: "add_location_alt",
  AddModerator: "add_moderator",
  AddNotes: "add_notes",
  AddPhotoAlternate: "add_photo_alternate",
  AddReaction: "add_reaction",
  AddRoad: "add_road",
  AddRowAbove: "add_row_above",
  AddRowBelow: "add_row_below",
  AddShoppingCart: "add_shopping_cart",
  AddTask: "add_task",
  AddToDrive: "add_to_drive",
  AddToHomeScreen: "add_to_home_screen",
  AddToPhotos: "add_to_photos",
  AddToQueue: "add_to_queue",
  AddTriangle: "add_triangle",
  Addchart: "addchart",
  AdfScanner: "adf_scanner",
  Adjust: "adjust",
  AdminMeds: "admin_meds",
  AdminPanelSettings: "admin_panel_settings",
  Adobe: "adobe",
  AdsClick: "ads_click",
  Agender: "agender",
  Agriculture: "agriculture",
  Air: "air",
  AirFreshener: "air_freshener",
  AirPurifier: "air_purifier",
  AirPurifierGen: "air_purifier_gen",
  AirlineSeatFlat: "airline_seat_flat",
  AirlineSeatFlatAngled: "airline_seat_flat_angled",
  AirlineSeatIndividualSuite: "airline_seat_individual_suite",
  AirlineSeatLegroomExtra: "airline_seat_legroom_extra",
  AirlineSeatLegroomNormal: "airline_seat_legroom_normal",
  AirlineSeatLegroomReduced: "airline_seat_legroom_reduced",
  AirlineSeatReclineExtra: "airline_seat_recline_extra",
  AirlineSeatReclineNormal: "airline_seat_recline_normal",
  AirlineStops: "airline_stops",
  Airlines: "airlines",
  AirplaneTicket: "airplane_ticket",
  AirplanemodeActive: "airplanemode_active",
  AirplanemodeInactive: "airplanemode_inactive",
  AirplanemodeOff: "airplanemode_off",
  AirplanemodeOn: "airplanemode_on",
  Airplay: "airplay",
  AirportShuttle: "airport_shuttle",
  Airware: "airware",
  Airwave: "airwave",
  Alarm: "alarm",
  AlarmAdd: "alarm_add",
  AlarmOff: "alarm_off",
  AlarmOn: "alarm_on",
  AlarmPause: "alarm_pause",
  AlarmSmartWake: "alarm_smart_wake",
  Album: "album",
  AlignCenter: "align_center",
  AlignEnd: "align_end",
  AlignFlexCenter: "align_flex_center",
  AlignFlexEnd: "align_flex_end",
  AlignFlexStart: "align_flex_start",
  AlignHorizontalCenter: "align_horizontal_center",
  AlignHorizontalLeft: "align_horizontal_left",
  AlignHorizontalRight: "align_horizontal_right",
  AlignItemsStretch: "align_items_stretch",
  AlignJustifyCenter: "align_justify_center",
  AlignJustifyFlexEnd: "align_justify_flex_end",
  AlignJustifyFlexStart: "align_justify_flex_start",
  AlignJustifySpaceAround: "align_justify_space_around",
  AlignJustifySpaceBetween: "align_justify_space_between",
  AlignJustifySpaceEven: "align_justify_space_even",
  AlignJustifyStretch: "align_justify_stretch",
  AlignSelfStretch: "align_self_stretch",
  AlignSpaceAround: "align_space_around",
  AlignSpaceBetween: "align_space_between",
  AlignSpaceEven: "align_space_even",
  AlignStart: "align_start",
  AlignStretch: "align_stretch",
  AlignVerticalBottom: "align_vertical_bottom",
  AlignVerticalCenter: "align_vertical_center",
  AlignVerticalTop: "align_vertical_top",
  AllInbox: "all_inbox",
  AllInclusive: "all_inclusive",
  AllMatch: "all_match",
  AllOut: "all_out",
  Allergies: "allergies",
  Allergy: "allergy",
  AltRoute: "alt_route",
  AlternateEmail: "alternate_email",
  Altitude: "altitude",
  AmbientScreen: "ambient_screen",
  Ambulance: "ambulance",
  Amend: "amend",
  AmpStories: "amp_stories",
  Analytics: "analytics",
  Anchor: "anchor",
  Android: "android",
  AndroidCell4Bar: "android_cell_4_bar",
  AndroidCell4BarAlert: "android_cell_4_bar_alert",
  AndroidCell4BarOff: "android_cell_4_bar_off",
  AndroidCell4BarPlus: "android_cell_4_bar_plus",
  AndroidCell5Bar: "android_cell_5_bar",
  AndroidCell5BarAlert: "android_cell_5_bar_alert",
  AndroidCell5BarOff: "android_cell_5_bar_off",
  AndroidCell5BarPlus: "android_cell_5_bar_plus",
  AndroidCellDual4Bar: "android_cell_dual_4_bar",
  AndroidCellDual4BarAlert: "android_cell_dual_4_bar_alert",
  AndroidCellDual4BarPlus: "android_cell_dual_4_bar_plus",
  AndroidCellDual5Bar: "android_cell_dual_5_bar",
  AndroidCellDual5BarAlert: "android_cell_dual_5_bar_alert",
  AndroidCellDual5BarPlus: "android_cell_dual_5_bar_plus",
  AndroidWifi3Bar: "android_wifi_3_bar",
  AndroidWifi3BarAlert: "android_wifi_3_bar_alert",
  AndroidWifi3BarLock: "android_wifi_3_bar_lock",
  AndroidWifi3BarOff: "android_wifi_3_bar_off",
  AndroidWifi3BarPlus: "android_wifi_3_bar_plus",
  AndroidWifi3BarQuestion: "android_wifi_3_bar_question",
  AndroidWifi4Bar: "android_wifi_4_bar",
  AndroidWifi4BarAlert: "android_wifi_4_bar_alert",
  AndroidWifi4BarLock: "android_wifi_4_bar_lock",
  AndroidWifi4BarOff: "android_wifi_4_bar_off",
  AndroidWifi4BarPlus: "android_wifi_4_bar_plus",
  AndroidWifi4BarQuestion: "android_wifi_4_bar_question",
  AnimatedImages: "animated_images",
  Animation: "animation",
  Announcement: "announcement",
  Antigravity: "antigravity",
  Aod: "aod",
  AodTablet: "aod_tablet",
  AodWatch: "aod_watch",
  Apartment: "apartment",
  Api: "api",
  ApkDocument: "apk_document",
  ApkInstall: "apk_install",
  AppBadging: "app_badging",
  AppBlocking: "app_blocking",
  AppPromo: "app_promo",
  AppRegistration: "app_registration",
  AppSettingsAlt: "app_settings_alt",
  AppShortcut: "app_shortcut",
  Apparel: "apparel",
  Apple: "apple",
  Approval: "approval",
  ApprovalDelegation: "approval_delegation",
  ApprovalDelegationOff: "approval_delegation_off",
  Apps: "apps",
  AppsOutage: "apps_outage",
  Aq: "aq",
  AqIndoor: "aq_indoor",
  ArOnYou: "ar_on_you",
  ArStickers: "ar_stickers",
  Architecture: "architecture",
  Archive: "archive",
  AreaChart: "area_chart",
  ArmingCountdown: "arming_countdown",
  ArrowAndEdge: "arrow_and_edge",
  ArrowBack: "arrow_back",
  ArrowBack2: "arrow_back_2",
  ArrowBackIos: "arrow_back_ios",
  ArrowBackIosNew: "arrow_back_ios_new",
  ArrowCircleDown: "arrow_circle_down",
  ArrowCircleLeft: "arrow_circle_left",
  ArrowCircleRight: "arrow_circle_right",
  ArrowCircleUp: "arrow_circle_up",
  ArrowCoolDown: "arrow_cool_down",
  ArrowDownward: "arrow_downward",
  ArrowDownwardAlt: "arrow_downward_alt",
  ArrowDropDown: "arrow_drop_down",
  ArrowDropDownCircle: "arrow_drop_down_circle",
  ArrowDropUp: "arrow_drop_up",
  ArrowForward: "arrow_forward",
  ArrowForwardIos: "arrow_forward_ios",
  ArrowInsert: "arrow_insert",
  ArrowLeft: "arrow_left",
  ArrowLeftAlt: "arrow_left_alt",
  ArrowMenuClose: "arrow_menu_close",
  ArrowMenuOpen: "arrow_menu_open",
  ArrowOrEdge: "arrow_or_edge",
  ArrowOutward: "arrow_outward",
  ArrowRange: "arrow_range",
  ArrowRight: "arrow_right",
  ArrowRightAlt: "arrow_right_alt",
  ArrowSelectorTool: "arrow_selector_tool",
  ArrowShapeUp: "arrow_shape_up",
  ArrowShapeUpStack: "arrow_shape_up_stack",
  ArrowShapeUpStack2: "arrow_shape_up_stack_2",
  ArrowSplit: "arrow_split",
  ArrowTopLeft: "arrow_top_left",
  ArrowTopRight: "arrow_top_right",
  ArrowUploadProgress: "arrow_upload_progress",
  ArrowUploadReady: "arrow_upload_ready",
  ArrowUpward: "arrow_upward",
  ArrowUpwardAlt: "arrow_upward_alt",
  ArrowWarmUp: "arrow_warm_up",
  ArrowsInput: "arrows_input",
  ArrowsLeftRightCircle: "arrows_left_right_circle",
  ArrowsMoreDown: "arrows_more_down",
  ArrowsMoreUp: "arrows_more_up",
  ArrowsOutput: "arrows_output",
  ArrowsOutward: "arrows_outward",
  ArrowsUpDownCircle: "arrows_up_down_circle",
  ArtTrack: "art_track",
  Article: "article",
  ArticlePerson: "article_person",
  ArticleShortcut: "article_shortcut",
  Artist: "artist",
  AspectRatio: "aspect_ratio",
  Assessment: "assessment",
  Assignment: "assignment",
  AssignmentAdd: "assignment_add",
  AssignmentGlobe: "assignment_globe",
  AssignmentInd: "assignment_ind",
  AssignmentLate: "assignment_late",
  AssignmentReturn: "assignment_return",
  AssignmentReturned: "assignment_returned",
  AssignmentTurnedIn: "assignment_turned_in",
  AssistWalker: "assist_walker",
  Assistant: "assistant",
  AssistantDevice: "assistant_device",
  AssistantDirection: "assistant_direction",
  AssistantNavigation: "assistant_navigation",
  AssistantOnHub: "assistant_on_hub",
  AssistantPhoto: "assistant_photo",
  AssuredWorkload: "assured_workload",
  Asterisk: "asterisk",
  AstrophotographyAuto: "astrophotography_auto",
  AstrophotographyOff: "astrophotography_off",
  Atm: "atm",
  Atr: "atr",
  AttachEmail: "attach_email",
  AttachFile: "attach_file",
  AttachFileAdd: "attach_file_add",
  AttachFileOff: "attach_file_off",
  AttachMoney: "attach_money",
  Attachment: "attachment",
  Attractions: "attractions",
  Attribution: "attribution",
  AudioCapture: "audio_capture",
  AudioDescription: "audio_description",
  AudioFile: "audio_file",
  AudioVideoReceiver: "audio_video_receiver",
  Audiotrack: "audiotrack",
  AutoActivityZone: "auto_activity_zone",
  AutoAwesome: "auto_awesome",
  AutoAwesomeMosaic: "auto_awesome_mosaic",
  AutoAwesomeMotion: "auto_awesome_motion",
  AutoDelete: "auto_delete",
  AutoDetectVoice: "auto_detect_voice",
  AutoDrawSolid: "auto_draw_solid",
  AutoFix: "auto_fix",
  AutoFixHigh: "auto_fix_high",
  AutoFixNormal: "auto_fix_normal",
  AutoFixOff: "auto_fix_off",
  AutoGraph: "auto_graph",
  AutoLabel: "auto_label",
  AutoMeetingRoom: "auto_meeting_room",
  AutoMode: "auto_mode",
  AutoReadPause: "auto_read_pause",
  AutoReadPlay: "auto_read_play",
  AutoSchedule: "auto_schedule",
  AutoStories: "auto_stories",
  AutoStoriesOff: "auto_stories_off",
  AutoTimer: "auto_timer",
  AutoTowing: "auto_towing",
  AutoTransmission: "auto_transmission",
  AutoVideocam: "auto_videocam",
  AutofpsSelect: "autofps_select",
  Automation: "automation",
  Autopause: "autopause",
  Autopay: "autopay",
  Autoplay: "autoplay",
  Autorenew: "autorenew",
  Autostop: "autostop",
  Av1: "av1",
  AvTimer: "av_timer",
  Avc: "avc",
  AvgPace: "avg_pace",
  AvgTime: "avg_time",
  AvocadoBean: "avocado_bean",
  AwardMeal: "award_meal",
  AwardStar: "award_star",
  Azm: "azm",
  BCircle: "b_circle",
  BabyChangingStation: "baby_changing_station",
  BackHand: "back_hand",
  BackToTab: "back_to_tab",
  BackgroundDotLarge: "background_dot_large",
  BackgroundDotSmall: "background_dot_small",
  BackgroundGridSmall: "background_grid_small",
  BackgroundReplace: "background_replace",
  BacklightHigh: "backlight_high",
  BacklightHighOff: "backlight_high_off",
  BacklightLow: "backlight_low",
  Backpack: "backpack",
  Backspace: "backspace",
  Backup: "backup",
  BackupTable: "backup_table",
  Badge: "badge",
  BadgeCriticalBattery: "badge_critical_battery",
  Badminton: "badminton",
  BakeryDining: "bakery_dining",
  Balance: "balance",
  Balcony: "balcony",
  Ballot: "ballot",
  BarChart: "bar_chart",
  BarChart4Bars: "bar_chart_4_bars",
  BarChartOff: "bar_chart_off",
  Barcode: "barcode",
  BarcodeReader: "barcode_reader",
  BarcodeScanner: "barcode_scanner",
  Barefoot: "barefoot",
  BatchPrediction: "batch_prediction",
  BathBedrock: "bath_bedrock",
  BathOutdoor: "bath_outdoor",
  BathPrivate: "bath_private",
  BathPublicLarge: "bath_public_large",
  BathSoak: "bath_soak",
  Bathroom: "bathroom",
  Bathtub: "bathtub",
  Battery0Bar: "battery_0_bar",
  Battery1Bar: "battery_1_bar",
  Battery20: "battery_20",
  Battery2Bar: "battery_2_bar",
  Battery30: "battery_30",
  Battery3Bar: "battery_3_bar",
  Battery4Bar: "battery_4_bar",
  Battery50: "battery_50",
  Battery5Bar: "battery_5_bar",
  Battery60: "battery_60",
  Battery6Bar: "battery_6_bar",
  Battery80: "battery_80",
  Battery90: "battery_90",
  BatteryAlert: "battery_alert",
  BatteryAndroid0: "battery_android_0",
  BatteryAndroid1: "battery_android_1",
  BatteryAndroid2: "battery_android_2",
  BatteryAndroid3: "battery_android_3",
  BatteryAndroid4: "battery_android_4",
  BatteryAndroid5: "battery_android_5",
  BatteryAndroid6: "battery_android_6",
  BatteryAndroidAlert: "battery_android_alert",
  BatteryAndroidBolt: "battery_android_bolt",
  BatteryAndroidFrame1: "battery_android_frame_1",
  BatteryAndroidFrame2: "battery_android_frame_2",
  BatteryAndroidFrame3: "battery_android_frame_3",
  BatteryAndroidFrame4: "battery_android_frame_4",
  BatteryAndroidFrame5: "battery_android_frame_5",
  BatteryAndroidFrame6: "battery_android_frame_6",
  BatteryAndroidFrameAlert: "battery_android_frame_alert",
  BatteryAndroidFrameBolt: "battery_android_frame_bolt",
  BatteryAndroidFrameFull: "battery_android_frame_full",
  BatteryAndroidFramePlus: "battery_android_frame_plus",
  BatteryAndroidFrameQuestion: "battery_android_frame_question",
  BatteryAndroidFrameShare: "battery_android_frame_share",
  BatteryAndroidFrameShield: "battery_android_frame_shield",
  BatteryAndroidFull: "battery_android_full",
  BatteryAndroidPlus: "battery_android_plus",
  BatteryAndroidQuestion: "battery_android_question",
  BatteryAndroidShare: "battery_android_share",
  BatteryAndroidShield: "battery_android_shield",
  BatteryChange: "battery_change",
  BatteryCharging20: "battery_charging_20",
  BatteryCharging202: "battery_charging_20_2",
  BatteryCharging30: "battery_charging_30",
  BatteryCharging302: "battery_charging_30_2",
  BatteryCharging50: "battery_charging_50",
  BatteryCharging502: "battery_charging_50_2",
  BatteryCharging60: "battery_charging_60",
  BatteryCharging602: "battery_charging_60_2",
  BatteryCharging80: "battery_charging_80",
  BatteryCharging802: "battery_charging_80_2",
  BatteryCharging90: "battery_charging_90",
  BatteryChargingFull: "battery_charging_full",
  BatteryChargingFull2: "battery_charging_full_2",
  BatteryError: "battery_error",
  BatteryFull: "battery_full",
  BatteryFullAlt: "battery_full_alt",
  BatteryHoriz000: "battery_horiz_000",
  BatteryHoriz050: "battery_horiz_050",
  BatteryHoriz075: "battery_horiz_075",
  BatteryLow: "battery_low",
  BatteryPlus: "battery_plus",
  BatteryProfile: "battery_profile",
  BatterySaver: "battery_saver",
  BatteryShare: "battery_share",
  BatteryStatusGood: "battery_status_good",
  BatteryStd: "battery_std",
  BatteryUnknown: "battery_unknown",
  BatteryVert005: "battery_vert_005",
  BatteryVert020: "battery_vert_020",
  BatteryVert050: "battery_vert_050",
  BatteryVeryLow: "battery_very_low",
  BeachAccess: "beach_access",
  Bed: "bed",
  BedroomBaby: "bedroom_baby",
  BedroomChild: "bedroom_child",
  BedroomParent: "bedroom_parent",
  Bedtime: "bedtime",
  BedtimeOff: "bedtime_off",
  Beenhere: "beenhere",
  BeerMeal: "beer_meal",
  Bento: "bento",
  Bia: "bia",
  BidLandscape: "bid_landscape",
  BidLandscapeDisabled: "bid_landscape_disabled",
  BigtopUpdates: "bigtop_updates",
  BikeDock: "bike_dock",
  BikeLane: "bike_lane",
  BikeScooter: "bike_scooter",
  Biotech: "biotech",
  Blanket: "blanket",
  Blender: "blender",
  Blind: "blind",
  Blinds: "blinds",
  Blinds2: "blinds_2",
  Blinds2Closed: "blinds_2_closed",
  BlindsClosed: "blinds_closed",
  Block: "block",
  BloodPressure: "blood_pressure",
  Bloodtype: "bloodtype",
  Bluetooth: "bluetooth",
  BluetoothAudio: "bluetooth_audio",
  BluetoothConnected: "bluetooth_connected",
  BluetoothDisabled: "bluetooth_disabled",
  BluetoothDrive: "bluetooth_drive",
  BluetoothSearching: "bluetooth_searching",
  BlurCircular: "blur_circular",
  BlurLinear: "blur_linear",
  BlurMedium: "blur_medium",
  BlurOff: "blur_off",
  BlurOn: "blur_on",
  BlurShort: "blur_short",
  BoatBus: "boat_bus",
  BoatRailway: "boat_railway",
  BodyFat: "body_fat",
  BodySystem: "body_system",
  Bolt: "bolt",
  BoltBoost: "bolt_boost",
  Bomb: "bomb",
  Book: "book",
  Book2: "book_2",
  Book3: "book_3",
  Book4: "book_4",
  Book5: "book_5",
  Book6: "book_6",
  BookOnline: "book_online",
  BookRibbon: "book_ribbon",
  Bookmark: "bookmark",
  BookmarkAdd: "bookmark_add",
  BookmarkAdded: "bookmark_added",
  BookmarkBag: "bookmark_bag",
  BookmarkBorder: "bookmark_border",
  BookmarkCheck: "bookmark_check",
  BookmarkFlag: "bookmark_flag",
  BookmarkHeart: "bookmark_heart",
  BookmarkManager: "bookmark_manager",
  BookmarkOutline: "bookmark_outline",
  BookmarkRemove: "bookmark_remove",
  BookmarkStacks: "bookmark_stacks",
  BookmarkStar: "bookmark_star",
  Bookmarks: "bookmarks",
  BooksMoviesAndMusic: "books_movies_and_music",
  BorderAll: "border_all",
  BorderBottom: "border_bottom",
  BorderClear: "border_clear",
  BorderColor: "border_color",
  BorderHorizontal: "border_horizontal",
  BorderInner: "border_inner",
  BorderLeft: "border_left",
  BorderOuter: "border_outer",
  BorderRight: "border_right",
  BorderStyle: "border_style",
  BorderTop: "border_top",
  BorderVertical: "border_vertical",
  Borg: "borg",
  BottomAppBar: "bottom_app_bar",
  BottomDrawer: "bottom_drawer",
  BottomNavigation: "bottom_navigation",
  BottomPanelClose: "bottom_panel_close",
  BottomPanelOpen: "bottom_panel_open",
  BottomRightClick: "bottom_right_click",
  BottomSheets: "bottom_sheets",
  Box: "box",
  BoxAdd: "box_add",
  BoxEdit: "box_edit",
  Boy: "boy",
  BrandAwareness: "brand_awareness",
  BrandFamily: "brand_family",
  BrandingWatermark: "branding_watermark",
  BreakfastDining: "breakfast_dining",
  BreakingNews: "breaking_news",
  BreakingNewsAlt1: "breaking_news_alt_1",
  Breastfeeding: "breastfeeding",
  Brick: "brick",
  BriefcaseMeal: "briefcase_meal",
  Brightness1: "brightness_1",
  Brightness2: "brightness_2",
  Brightness3: "brightness_3",
  Brightness4: "brightness_4",
  Brightness5: "brightness_5",
  Brightness6: "brightness_6",
  Brightness7: "brightness_7",
  BrightnessAlert: "brightness_alert",
  BrightnessAuto: "brightness_auto",
  BrightnessEmpty: "brightness_empty",
  BrightnessHigh: "brightness_high",
  BrightnessLow: "brightness_low",
  BrightnessMedium: "brightness_medium",
  BringYourOwnIp: "bring_your_own_ip",
  BroadcastOnHome: "broadcast_on_home",
  BroadcastOnPersonal: "broadcast_on_personal",
  BrokenImage: "broken_image",
  Browse: "browse",
  BrowseActivity: "browse_activity",
  BrowseGallery: "browse_gallery",
  BrowserNotSupported: "browser_not_supported",
  BrowserUpdated: "browser_updated",
  BrunchDining: "brunch_dining",
  Brush: "brush",
  Bubble: "bubble",
  BubbleChart: "bubble_chart",
  Bubbles: "bubbles",
  BucketCheck: "bucket_check",
  BugReport: "bug_report",
  Build: "build",
  BuildCircle: "build_circle",
  BulletChart: "bullet_chart",
  Bungalow: "bungalow",
  BurstMode: "burst_mode",
  BusAlert: "bus_alert",
  BusMapPin: "bus_map_pin",
  BusRailway: "bus_railway",
  Business: "business",
  BusinessCenter: "business_center",
  BusinessChip: "business_chip",
  BusinessMessages: "business_messages",
  ButtonsAlt: "buttons_alt",
  Cabin: "cabin",
  Cable: "cable",
  CableCar: "cable_car",
  Cached: "cached",
  Cadence: "cadence",
  Cake: "cake",
  CakeAdd: "cake_add",
  Calculate: "calculate",
  CalendarAddOn: "calendar_add_on",
  CalendarAppsScript: "calendar_apps_script",
  CalendarCheck: "calendar_check",
  CalendarClock: "calendar_clock",
  CalendarLock: "calendar_lock",
  CalendarMeal: "calendar_meal",
  CalendarMeal2: "calendar_meal_2",
  CalendarMonth: "calendar_month",
  CalendarToday: "calendar_today",
  CalendarViewDay: "calendar_view_day",
  CalendarViewMonth: "calendar_view_month",
  CalendarViewWeek: "calendar_view_week",
  Call: "call",
  CallEnd: "call_end",
  CallEndAlt: "call_end_alt",
  CallLog: "call_log",
  CallMade: "call_made",
  CallMerge: "call_merge",
  CallMissed: "call_missed",
  CallMissedOutgoing: "call_missed_outgoing",
  CallQuality: "call_quality",
  CallReceived: "call_received",
  CallSplit: "call_split",
  CallToAction: "call_to_action",
  Camera: "camera",
  CameraAlt: "camera_alt",
  CameraEnhance: "camera_enhance",
  CameraFront: "camera_front",
  CameraIndoor: "camera_indoor",
  CameraOutdoor: "camera_outdoor",
  CameraRear: "camera_rear",
  CameraRoll: "camera_roll",
  CameraVideo: "camera_video",
  Cameraswitch: "cameraswitch",
  Campaign: "campaign",
  Camping: "camping",
  Cancel: "cancel",
  CancelPresentation: "cancel_presentation",
  CancelScheduleSend: "cancel_schedule_send",
  Candle: "candle",
  CandlestickChart: "candlestick_chart",
  Cannabis: "cannabis",
  CaptivePortal: "captive_portal",
  Capture: "capture",
  CarCrash: "car_crash",
  CarDefrostLeft: "car_defrost_left",
  CarDefrostLowLeft: "car_defrost_low_left",
  CarDefrostLowRight: "car_defrost_low_right",
  CarDefrostMidLeft: "car_defrost_mid_left",
  CarDefrostMidLowLeft: "car_defrost_mid_low_left",
  CarDefrostMidLowRight: "car_defrost_mid_low_right",
  CarDefrostMidRight: "car_defrost_mid_right",
  CarDefrostRight: "car_defrost_right",
  CarFanLowLeft: "car_fan_low_left",
  CarFanLowMidLeft: "car_fan_low_mid_left",
  CarFanLowRight: "car_fan_low_right",
  CarFanMidLeft: "car_fan_mid_left",
  CarFanMidLowRight: "car_fan_mid_low_right",
  CarFanMidRight: "car_fan_mid_right",
  CarFanRecirculate: "car_fan_recirculate",
  CarFanRecirculate2: "car_fan_recirculate_2",
  CarGear: "car_gear",
  CarLock: "car_lock",
  CarMirrorHeat: "car_mirror_heat",
  CarRental: "car_rental",
  CarRepair: "car_repair",
  CarSeatOff: "car_seat_off",
  CarTag: "car_tag",
  CardGiftcard: "card_giftcard",
  CardMembership: "card_membership",
  CardTravel: "card_travel",
  CardioLoad: "cardio_load",
  Cardiology: "cardiology",
  Cards: "cards",
  CardsStack: "cards_stack",
  CardsStar: "cards_star",
  Carpenter: "carpenter",
  CarryOnBag: "carry_on_bag",
  CarryOnBagChecked: "carry_on_bag_checked",
  CarryOnBagInactive: "carry_on_bag_inactive",
  CarryOnBagQuestion: "carry_on_bag_question",
  Cases: "cases",
  Casino: "casino",
  Cast: "cast",
  CastConnected: "cast_connected",
  CastForEducation: "cast_for_education",
  CastPause: "cast_pause",
  CastWarning: "cast_warning",
  Castle: "castle",
  CatchingPokemon: "catching_pokemon",
  Category: "category",
  CategorySearch: "category_search",
  Celebration: "celebration",
  CellMerge: "cell_merge",
  CellTower: "cell_tower",
  CellWifi: "cell_wifi",
  CenterFocusStrong: "center_focus_strong",
  CenterFocusWeak: "center_focus_weak",
  Chair: "chair",
  ChairAlt: "chair_alt",
  ChairCounter: "chair_counter",
  ChairFireplace: "chair_fireplace",
  ChairUmbrella: "chair_umbrella",
  Chalet: "chalet",
  ChangeCircle: "change_circle",
  ChangeHistory: "change_history",
  Charger: "charger",
  ChargingStation: "charging_station",
  ChartData: "chart_data",
  Chat: "chat",
  ChatAddOn: "chat_add_on",
  ChatAppsScript: "chat_apps_script",
  ChatBubble: "chat_bubble",
  ChatBubbleOff: "chat_bubble_off",
  ChatBubbleOutline: "chat_bubble_outline",
  ChatDashed: "chat_dashed",
  ChatError: "chat_error",
  ChatInfo: "chat_info",
  ChatPasteGo: "chat_paste_go",
  ChatPasteGo2: "chat_paste_go_2",
  Check: "check",
  CheckAlert: "check_alert",
  CheckBox: "check_box",
  CheckBoxOutlineBlank: "check_box_outline_blank",
  CheckCircle: "check_circle",
  CheckCircleFilled: "check_circle_filled",
  CheckCircleOutline: "check_circle_outline",
  CheckCircleUnread: "check_circle_unread",
  CheckInOut: "check_in_out",
  CheckIndeterminateSmall: "check_indeterminate_small",
  CheckSmall: "check_small",
  Checkbook: "checkbook",
  CheckedBag: "checked_bag",
  CheckedBagQuestion: "checked_bag_question",
  Checklist: "checklist",
  ChecklistRtl: "checklist_rtl",
  Checkroom: "checkroom",
  Cheer: "cheer",
  ChefHat: "chef_hat",
  Chess: "chess",
  ChessBishop: "chess_bishop",
  ChessBishop2: "chess_bishop_2",
  ChessKing: "chess_king",
  ChessKing2: "chess_king_2",
  ChessKnight: "chess_knight",
  ChessPawn: "chess_pawn",
  ChessPawn2: "chess_pawn_2",
  ChessQueen: "chess_queen",
  ChessRook: "chess_rook",
  ChevronBackward: "chevron_backward",
  ChevronForward: "chevron_forward",
  ChevronLeft: "chevron_left",
  ChevronLineUp: "chevron_line_up",
  ChevronRight: "chevron_right",
  ChildCare: "child_care",
  ChildFriendly: "child_friendly",
  ChildHat: "child_hat",
  ChipExtraction: "chip_extraction",
  Chips: "chips",
  ChromeReaderMode: "chrome_reader_mode",
  Chromecast2: "chromecast_2",
  ChromecastDevice: "chromecast_device",
  Chronic: "chronic",
  Church: "church",
  CinematicBlur: "cinematic_blur",
  Circle: "circle",
  CircleCircle: "circle_circle",
  CircleNotifications: "circle_notifications",
  Circles: "circles",
  CirclesExt: "circles_ext",
  Clarify: "clarify",
  Class: "class",
  CleanHands: "clean_hands",
  Cleaning: "cleaning",
  CleaningBucket: "cleaning_bucket",
  CleaningServices: "cleaning_services",
  Clear: "clear",
  ClearAll: "clear_all",
  ClearDay: "clear_day",
  ClearNight: "clear_night",
  ClimateMiniSplit: "climate_mini_split",
  ClinicalNotes: "clinical_notes",
  ClockArrowDown: "clock_arrow_down",
  ClockArrowUp: "clock_arrow_up",
  ClockLoader10: "clock_loader_10",
  ClockLoader20: "clock_loader_20",
  ClockLoader40: "clock_loader_40",
  ClockLoader60: "clock_loader_60",
  ClockLoader80: "clock_loader_80",
  ClockLoader90: "clock_loader_90",
  Close: "close",
  CloseFullscreen: "close_fullscreen",
  CloseSmall: "close_small",
  ClosedCaption: "closed_caption",
  ClosedCaptionAdd: "closed_caption_add",
  ClosedCaptionDisabled: "closed_caption_disabled",
  ClosedCaptionOff: "closed_caption_off",
  Cloud: "cloud",
  CloudAlert: "cloud_alert",
  CloudCircle: "cloud_circle",
  CloudDone: "cloud_done",
  CloudDownload: "cloud_download",
  CloudLock: "cloud_lock",
  CloudOff: "cloud_off",
  CloudQueue: "cloud_queue",
  CloudSync: "cloud_sync",
  CloudUpload: "cloud_upload",
  Cloudy: "cloudy",
  CloudyFilled: "cloudy_filled",
  CloudySnowing: "cloudy_snowing",
  Co2: "co2",
  CoPresent: "co_present",
  Code: "code",
  CodeBlocks: "code_blocks",
  CodeOff: "code_off",
  CodeXml: "code_xml",
  Coffee: "coffee",
  CoffeeMaker: "coffee_maker",
  Cognition: "cognition",
  Cognition2: "cognition_2",
  CollapseAll: "collapse_all",
  CollapseContent: "collapse_content",
  Collections: "collections",
  CollectionsBookmark: "collections_bookmark",
  ColorLens: "color_lens",
  Colorize: "colorize",
  Colors: "colors",
  CombineColumns: "combine_columns",
  ComedyMask: "comedy_mask",
  ComicBubble: "comic_bubble",
  Comment: "comment",
  CommentBank: "comment_bank",
  CommentsDisabled: "comments_disabled",
  Commit: "commit",
  Communication: "communication",
  Communities: "communities",
  CommunitiesFilled: "communities_filled",
  Commute: "commute",
  Compare: "compare",
  CompareArrows: "compare_arrows",
  CompassCalibration: "compass_calibration",
  ComponentExchange: "component_exchange",
  Compost: "compost",
  Compress: "compress",
  Computer: "computer",
  ComputerArrowUp: "computer_arrow_up",
  ComputerCancel: "computer_cancel",
  ComputerSound: "computer_sound",
  Concierge: "concierge",
  Conditions: "conditions",
  ConfirmationNum: "confirmation_num",
  ConfirmationNumber: "confirmation_number",
  Congenital: "congenital",
  ConnectWithoutContact: "connect_without_contact",
  ConnectedTv: "connected_tv",
  ConnectingAirports: "connecting_airports",
  Construction: "construction",
  ContactEmergency: "contact_emergency",
  ContactMail: "contact_mail",
  ContactPage: "contact_page",
  ContactPhone: "contact_phone",
  ContactPhoneFilled: "contact_phone_filled",
  ContactSupport: "contact_support",
  Contactless: "contactless",
  ContactlessOff: "contactless_off",
  Contacts: "contacts",
  ContactsProduct: "contacts_product",
  ContentCopy: "content_copy",
  ContentCut: "content_cut",
  ContentPaste: "content_paste",
  ContentPasteGo: "content_paste_go",
  ContentPasteOff: "content_paste_off",
  ContentPasteSearch: "content_paste_search",
  ContextualToken: "contextual_token",
  ContextualTokenAdd: "contextual_token_add",
  Contract: "contract",
  ContractDelete: "contract_delete",
  ContractEdit: "contract_edit",
  Contrast: "contrast",
  ContrastCircle: "contrast_circle",
  ContrastRtlOff: "contrast_rtl_off",
  ContrastSquare: "contrast_square",
  ControlCamera: "control_camera",
  ControlPoint: "control_point",
  ControlPointDuplicate: "control_point_duplicate",
  ControllerGen: "controller_gen",
  Conversation: "conversation",
  ConversionPath: "conversion_path",
  ConversionPathOff: "conversion_path_off",
  ConvertToText: "convert_to_text",
  ConveyorBelt: "conveyor_belt",
  Cookie: "cookie",
  CookieOff: "cookie_off",
  Cooking: "cooking",
  CoolToDry: "cool_to_dry",
  Copy: "copy",
  CopyAll: "copy_all",
  Copyright: "copyright",
  Coronavirus: "coronavirus",
  CorporateFare: "corporate_fare",
  Cottage: "cottage",
  Counter0: "counter_0",
  Counter1: "counter_1",
  Counter2: "counter_2",
  Counter3: "counter_3",
  Counter4: "counter_4",
  Counter5: "counter_5",
  Counter6: "counter_6",
  Counter7: "counter_7",
  Counter8: "counter_8",
  Counter9: "counter_9",
  Countertops: "countertops",
  Create: "create",
  CreateNewFolder: "create_new_folder",
  CreditCard: "credit_card",
  CreditCardClock: "credit_card_clock",
  CreditCardGear: "credit_card_gear",
  CreditCardHeart: "credit_card_heart",
  CreditCardOff: "credit_card_off",
  CreditScore: "credit_score",
  Crib: "crib",
  CrisisAlert: "crisis_alert",
  Crop: "crop",
  Crop169: "crop_16_9",
  Crop219: "crop_21_9",
  Crop23: "crop_2_3",
  Crop32: "crop_3_2",
  Crop54: "crop_5_4",
  Crop75: "crop_7_5",
  Crop916: "crop_9_16",
  CropDin: "crop_din",
  CropFree: "crop_free",
  CropLandscape: "crop_landscape",
  CropOriginal: "crop_original",
  CropPortrait: "crop_portrait",
  CropRotate: "crop_rotate",
  CropSquare: "crop_square",
  Crossword: "crossword",
  Crowdsource: "crowdsource",
  Crown: "crown",
  CrueltyFree: "cruelty_free",
  Css: "css",
  Csv: "csv",
  CurrencyBitcoin: "currency_bitcoin",
  CurrencyExchange: "currency_exchange",
  CurrencyFranc: "currency_franc",
  CurrencyLira: "currency_lira",
  CurrencyPound: "currency_pound",
  CurrencyRuble: "currency_ruble",
  CurrencyRupee: "currency_rupee",
  CurrencyRupeeCircle: "currency_rupee_circle",
  CurrencyYen: "currency_yen",
  CurrencyYuan: "currency_yuan",
  Curtains: "curtains",
  CurtainsClosed: "curtains_closed",
  CustomTypography: "custom_typography",
  Cut: "cut",
  Cycle: "cycle",
  Cyclone: "cyclone",
  Dangerous: "dangerous",
  DarkMode: "dark_mode",
  Dashboard: "dashboard",
  Dashboard2: "dashboard_2",
  Dashboard2Add: "dashboard_2_add",
  Dashboard2Edit: "dashboard_2_edit",
  Dashboard2Gear: "dashboard_2_gear",
  DashboardCustomize: "dashboard_customize",
  DataAlert: "data_alert",
  DataArray: "data_array",
  DataCheck: "data_check",
  DataExploration: "data_exploration",
  DataInfoAlert: "data_info_alert",
  DataLossPrevention: "data_loss_prevention",
  DataObject: "data_object",
  DataSaverOff: "data_saver_off",
  DataSaverOn: "data_saver_on",
  DataTable: "data_table",
  DataThresholding: "data_thresholding",
  DataUsage: "data_usage",
  Database: "database",
  DatabaseOff: "database_off",
  DatabaseSearch: "database_search",
  DatabaseUpload: "database_upload",
  Dataset: "dataset",
  DatasetLinked: "dataset_linked",
  DateRange: "date_range",
  Deblur: "deblur",
  Deceased: "deceased",
  DecimalDecrease: "decimal_decrease",
  DecimalIncrease: "decimal_increase",
  Deck: "deck",
  Dehaze: "dehaze",
  Delete: "delete",
  DeleteForever: "delete_forever",
  DeleteHistory: "delete_history",
  DeleteOutline: "delete_outline",
  DeleteSweep: "delete_sweep",
  DeliveryDining: "delivery_dining",
  DeliveryTruckBolt: "delivery_truck_bolt",
  DeliveryTruckSpeed: "delivery_truck_speed",
  Demography: "demography",
  DensityLarge: "density_large",
  DensityMedium: "density_medium",
  DensitySmall: "density_small",
  Dentistry: "dentistry",
  DepartureBoard: "departure_board",
  DeployedCode: "deployed_code",
  DeployedCodeAccount: "deployed_code_account",
  DeployedCodeAlert: "deployed_code_alert",
  DeployedCodeHistory: "deployed_code_history",
  DeployedCodeUpdate: "deployed_code_update",
  Dermatology: "dermatology",
  Description: "description",
  Deselect: "deselect",
  DesignServices: "design_services",
  Desk: "desk",
  Deskphone: "deskphone",
  DesktopAccessDisabled: "desktop_access_disabled",
  DesktopCloud: "desktop_cloud",
  DesktopCloudStack: "desktop_cloud_stack",
  DesktopLandscape: "desktop_landscape",
  DesktopLandscapeAdd: "desktop_landscape_add",
  DesktopMac: "desktop_mac",
  DesktopPortrait: "desktop_portrait",
  DesktopWindows: "desktop_windows",
  Destruction: "destruction",
  Details: "details",
  DetectionAndZone: "detection_and_zone",
  DetectionAndZoneOff: "detection_and_zone_off",
  Detector: "detector",
  DetectorAlarm: "detector_alarm",
  DetectorBattery: "detector_battery",
  DetectorCo: "detector_co",
  DetectorOffline: "detector_offline",
  DetectorSmoke: "detector_smoke",
  DetectorStatus: "detector_status",
  DeveloperBoard: "developer_board",
  DeveloperBoardOff: "developer_board_off",
  DeveloperGuide: "developer_guide",
  DeveloperMode: "developer_mode",
  DeveloperModeTv: "developer_mode_tv",
  DeviceBand: "device_band",
  DeviceHub: "device_hub",
  DeviceReset: "device_reset",
  DeviceSwooshStar: "device_swoosh_star",
  DeviceThermostat: "device_thermostat",
  DeviceUnknown: "device_unknown",
  Devices: "devices",
  DevicesFold: "devices_fold",
  DevicesFold2: "devices_fold_2",
  DevicesOff: "devices_off",
  DevicesOther: "devices_other",
  DevicesWearables: "devices_wearables",
  DewPoint: "dew_point",
  Diagnosis: "diagnosis",
  DiagonalLine: "diagonal_line",
  DialerSip: "dialer_sip",
  Dialogs: "dialogs",
  Dialpad: "dialpad",
  Diamond: "diamond",
  DiamondShine: "diamond_shine",
  Dictionary: "dictionary",
  Difference: "difference",
  DigitalOutOfHome: "digital_out_of_home",
  DigitalWellbeing: "digital_wellbeing",
  DineHeart: "dine_heart",
  DineIn: "dine_in",
  DineLamp: "dine_lamp",
  Dining: "dining",
  DinnerDining: "dinner_dining",
  Directions: "directions",
  DirectionsAlt: "directions_alt",
  DirectionsAltOff: "directions_alt_off",
  DirectionsBike: "directions_bike",
  DirectionsBoat: "directions_boat",
  DirectionsBoatFilled: "directions_boat_filled",
  DirectionsBus: "directions_bus",
  DirectionsBusFilled: "directions_bus_filled",
  DirectionsCar: "directions_car",
  DirectionsCarFilled: "directions_car_filled",
  DirectionsFerry: "directions_ferry",
  DirectionsOff: "directions_off",
  DirectionsRailway: "directions_railway",
  DirectionsRailway2: "directions_railway_2",
  DirectionsRailwayFilled: "directions_railway_filled",
  DirectionsRun: "directions_run",
  DirectionsSubway: "directions_subway",
  DirectionsSubwayFilled: "directions_subway_filled",
  DirectionsTrain: "directions_train",
  DirectionsTransit: "directions_transit",
  DirectionsTransitFilled: "directions_transit_filled",
  DirectionsWalk: "directions_walk",
  DirectorySync: "directory_sync",
  DirtyLens: "dirty_lens",
  DisabledByDefault: "disabled_by_default",
  DisabledVisible: "disabled_visible",
  DiscFull: "disc_full",
  Discord: "discord",
  Discount: "discount",
  DiscoverTune: "discover_tune",
  Dishwasher: "dishwasher",
  DishwasherGen: "dishwasher_gen",
  DisplayAdd: "display_add",
  DisplayExternalInput: "display_external_input",
  DisplaySettings: "display_settings",
  Distance: "distance",
  Diversity1: "diversity_1",
  Diversity2: "diversity_2",
  Diversity3: "diversity_3",
  Diversity4: "diversity_4",
  DndForwardslash: "dnd_forwardslash",
  Dns: "dns",
  DoDisturb: "do_disturb",
  DoDisturbAlt: "do_disturb_alt",
  DoDisturbOff: "do_disturb_off",
  DoDisturbOn: "do_disturb_on",
  DoNotDisturb: "do_not_disturb",
  DoNotDisturbAlt: "do_not_disturb_alt",
  DoNotDisturbOff: "do_not_disturb_off",
  DoNotDisturbOn: "do_not_disturb_on",
  DoNotDisturbOnTotalSilence: "do_not_disturb_on_total_silence",
  DoNotStep: "do_not_step",
  DoNotTouch: "do_not_touch",
  Dock: "dock",
  DockToBottom: "dock_to_bottom",
  DockToLeft: "dock_to_left",
  DockToRight: "dock_to_right",
  Docs: "docs",
  DocsAddOn: "docs_add_on",
  DocsAppsScript: "docs_apps_script",
  DocumentScanner: "document_scanner",
  DocumentSearch: "document_search",
  Domain: "domain",
  DomainAdd: "domain_add",
  DomainDisabled: "domain_disabled",
  DomainDisabledCheck: "domain_disabled_check",
  DomainVerification: "domain_verification",
  DomainVerificationOff: "domain_verification_off",
  DominoMask: "domino_mask",
  Done: "done",
  DoneAll: "done_all",
  DoneOutline: "done_outline",
  DonutLarge: "donut_large",
  DonutSmall: "donut_small",
  DoorBack: "door_back",
  DoorFront: "door_front",
  DoorOpen: "door_open",
  DoorSensor: "door_sensor",
  DoorSliding: "door_sliding",
  Doorbell: "doorbell",
  Doorbell3p: "doorbell_3p",
  DoorbellChime: "doorbell_chime",
  DoubleArrow: "double_arrow",
  DownhillSkiing: "downhill_skiing",
  Download: "download",
  Download2: "download_2",
  DownloadDone: "download_done",
  DownloadForOffline: "download_for_offline",
  Downloading: "downloading",
  Draft: "draft",
  DraftOrders: "draft_orders",
  Drafts: "drafts",
  DragClick: "drag_click",
  DragHandle: "drag_handle",
  DragIndicator: "drag_indicator",
  DragPan: "drag_pan",
  Draw: "draw",
  DrawAbstract: "draw_abstract",
  DrawCollage: "draw_collage",
  DrawingRecognition: "drawing_recognition",
  Dresser: "dresser",
  DriveEta: "drive_eta",
  DriveExport: "drive_export",
  DriveFileMove: "drive_file_move",
  DriveFileMoveOutline: "drive_file_move_outline",
  DriveFileMoveRtl: "drive_file_move_rtl",
  DriveFileRename: "drive_file_rename",
  DriveFileRenameOutline: "drive_file_rename_outline",
  DriveFolderUpload: "drive_folder_upload",
  Drone: "drone",
  Drone2: "drone_2",
  Dropdown: "dropdown",
  DropdownMenu: "dropdown_menu",
  DropperEye: "dropper_eye",
  Dry: "dry",
  DryCleaning: "dry_cleaning",
  DualScreen: "dual_screen",
  Duo: "duo",
  Dvr: "dvr",
  DynamicFeed: "dynamic_feed",
  DynamicForm: "dynamic_form",
  E911Avatar: "e911_avatar",
  E911Emergency: "e911_emergency",
  EMobiledata: "e_mobiledata",
  EMobiledataBadge: "e_mobiledata_badge",
  EarSound: "ear_sound",
  EarbudCase: "earbud_case",
  EarbudLeft: "earbud_left",
  EarbudRight: "earbud_right",
  Earbuds: "earbuds",
  Earbuds2: "earbuds_2",
  EarbudsBattery: "earbuds_battery",
  EarlyOn: "early_on",
  Earthquake: "earthquake",
  East: "east",
  Ecg: "ecg",
  EcgHeart: "ecg_heart",
  Eco: "eco",
  Eda: "eda",
  EdgesensorHigh: "edgesensor_high",
  EdgesensorLow: "edgesensor_low",
  Edit: "edit",
  EditArrowDown: "edit_arrow_down",
  EditArrowUp: "edit_arrow_up",
  EditAttributes: "edit_attributes",
  EditAudio: "edit_audio",
  EditCalendar: "edit_calendar",
  EditDocument: "edit_document",
  EditLocation: "edit_location",
  EditLocationAlt: "edit_location_alt",
  EditNote: "edit_note",
  EditNotifications: "edit_notifications",
  EditOff: "edit_off",
  EditRoad: "edit_road",
  EditSquare: "edit_square",
  EditorChoice: "editor_choice",
  Egg: "egg",
  EggAlt: "egg_alt",
  Eject: "eject",
  Elderly: "elderly",
  ElderlyWoman: "elderly_woman",
  ElectricBike: "electric_bike",
  ElectricBolt: "electric_bolt",
  ElectricCar: "electric_car",
  ElectricMeter: "electric_meter",
  ElectricMoped: "electric_moped",
  ElectricRickshaw: "electric_rickshaw",
  ElectricScooter: "electric_scooter",
  ElectricalServices: "electrical_services",
  Elevation: "elevation",
  Elevator: "elevator",
  Email: "email",
  Emergency: "emergency",
  EmergencyHeat: "emergency_heat",
  EmergencyHeat2: "emergency_heat_2",
  EmergencyHome: "emergency_home",
  EmergencyRecording: "emergency_recording",
  EmergencyShare: "emergency_share",
  EmergencyShareOff: "emergency_share_off",
  EmojiEmotions: "emoji_emotions",
  EmojiEvents: "emoji_events",
  EmojiFlags: "emoji_flags",
  EmojiFoodBeverage: "emoji_food_beverage",
  EmojiLanguage: "emoji_language",
  EmojiNature: "emoji_nature",
  EmojiObjects: "emoji_objects",
  EmojiPeople: "emoji_people",
  EmojiSymbols: "emoji_symbols",
  EmojiTransportation: "emoji_transportation",
  Emoticon: "emoticon",
  EmptyDashboard: "empty_dashboard",
  Enable: "enable",
  Encrypted: "encrypted",
  EncryptedAdd: "encrypted_add",
  EncryptedAddCircle: "encrypted_add_circle",
  EncryptedMinusCircle: "encrypted_minus_circle",
  EncryptedOff: "encrypted_off",
  Endocrinology: "endocrinology",
  Energy: "energy",
  EnergyProgramSaving: "energy_program_saving",
  EnergyProgramTimeUsed: "energy_program_time_used",
  EnergySavingsLeaf: "energy_savings_leaf",
  Engineering: "engineering",
  EnhancePhotoTranslate: "enhance_photo_translate",
  EnhancedEncryption: "enhanced_encryption",
  Ent: "ent",
  Enterprise: "enterprise",
  EnterpriseOff: "enterprise_off",
  Equal: "equal",
  Equalizer: "equalizer",
  EraserSize1: "eraser_size_1",
  EraserSize2: "eraser_size_2",
  EraserSize3: "eraser_size_3",
  EraserSize4: "eraser_size_4",
  EraserSize5: "eraser_size_5",
  Error: "error",
  ErrorCircleRounded: "error_circle_rounded",
  ErrorMed: "error_med",
  ErrorOutline: "error_outline",
  Escalator: "escalator",
  EscalatorWarning: "escalator_warning",
  Euro: "euro",
  EuroSymbol: "euro_symbol",
  EvCharger: "ev_charger",
  EvMobiledataBadge: "ev_mobiledata_badge",
  EvShadow: "ev_shadow",
  EvShadowAdd: "ev_shadow_add",
  EvShadowMinus: "ev_shadow_minus",
  EvStation: "ev_station",
  Event: "event",
  EventAvailable: "event_available",
  EventBusy: "event_busy",
  EventList: "event_list",
  EventNote: "event_note",
  EventRepeat: "event_repeat",
  EventSeat: "event_seat",
  EventUpcoming: "event_upcoming",
  Exclamation: "exclamation",
  Exercise: "exercise",
  ExitToApp: "exit_to_app",
  Expand: "expand",
  ExpandAll: "expand_all",
  ExpandCircleDown: "expand_circle_down",
  ExpandCircleRight: "expand_circle_right",
  ExpandCircleUp: "expand_circle_up",
  ExpandContent: "expand_content",
  ExpandLess: "expand_less",
  ExpandMore: "expand_more",
  ExpansionPanels: "expansion_panels",
  ExpensionPanels: "expension_panels",
  Experiment: "experiment",
  Explicit: "explicit",
  Explore: "explore",
  ExploreNearby: "explore_nearby",
  ExploreOff: "explore_off",
  Explosion: "explosion",
  ExportNotes: "export_notes",
  Exposure: "exposure",
  ExposureMinus1: "exposure_minus_1",
  ExposureMinus2: "exposure_minus_2",
  ExposureNeg1: "exposure_neg_1",
  ExposureNeg2: "exposure_neg_2",
  ExposurePlus1: "exposure_plus_1",
  ExposurePlus2: "exposure_plus_2",
  ExposureZero: "exposure_zero",
  Extension: "extension",
  ExtensionOff: "extension_off",
  EyeTracking: "eye_tracking",
  Eyebrow: "eyebrow",
  Eyeglasses: "eyeglasses",
  Eyeglasses2: "eyeglasses_2",
  Eyeglasses2Sound: "eyeglasses_2_sound",
  Eyeglasses3: "eyeglasses_3",
  Face: "face",
  Face2: "face_2",
  Face3: "face_3",
  Face4: "face_4",
  Face5: "face_5",
  Face6: "face_6",
  FaceDown: "face_down",
  FaceLeft: "face_left",
  FaceNod: "face_nod",
  FaceRetouchingNatural: "face_retouching_natural",
  FaceRetouchingOff: "face_retouching_off",
  FaceRight: "face_right",
  FaceShake: "face_shake",
  FaceUnlock: "face_unlock",
  FaceUp: "face_up",
  Facebook: "facebook",
  FactCheck: "fact_check",
  Factory: "factory",
  Falling: "falling",
  FamiliarFaceAndZone: "familiar_face_and_zone",
  FamilyGroup: "family_group",
  FamilyHistory: "family_history",
  FamilyHome: "family_home",
  FamilyLink: "family_link",
  FamilyRestroom: "family_restroom",
  FamilyStar: "family_star",
  FanFocus: "fan_focus",
  FanIndirect: "fan_indirect",
  FarsightDigital: "farsight_digital",
  FastForward: "fast_forward",
  FastRewind: "fast_rewind",
  Fastfood: "fastfood",
  Faucet: "faucet",
  Favorite: "favorite",
  FavoriteBorder: "favorite_border",
  FavoriteOutline: "favorite_outline",
  Fax: "fax",
  FeatureSearch: "feature_search",
  FeaturedPlayList: "featured_play_list",
  FeaturedSeasonalAndGifts: "featured_seasonal_and_gifts",
  FeaturedVideo: "featured_video",
  Feed: "feed",
  Feedback: "feedback",
  Female: "female",
  Femur: "femur",
  FemurAlt: "femur_alt",
  Fence: "fence",
  Fertile: "fertile",
  Festival: "festival",
  FiberDvr: "fiber_dvr",
  FiberManualRecord: "fiber_manual_record",
  FiberNew: "fiber_new",
  FiberPin: "fiber_pin",
  FiberSmartRecord: "fiber_smart_record",
  FileCopy: "file_copy",
  FileCopyOff: "file_copy_off",
  FileDownload: "file_download",
  FileDownloadDone: "file_download_done",
  FileDownloadOff: "file_download_off",
  FileExport: "file_export",
  FileJson: "file_json",
  FileMap: "file_map",
  FileMapStack: "file_map_stack",
  FileOpen: "file_open",
  FilePng: "file_png",
  FilePresent: "file_present",
  FileSave: "file_save",
  FileSaveOff: "file_save_off",
  FileUpload: "file_upload",
  FileUploadOff: "file_upload_off",
  Files: "files",
  Filter: "filter",
  Filter1: "filter_1",
  Filter2: "filter_2",
  Filter3: "filter_3",
  Filter4: "filter_4",
  Filter5: "filter_5",
  Filter6: "filter_6",
  Filter7: "filter_7",
  Filter8: "filter_8",
  Filter9: "filter_9",
  Filter9Plus: "filter_9_plus",
  FilterAlt: "filter_alt",
  FilterAltOff: "filter_alt_off",
  FilterArrowRight: "filter_arrow_right",
  FilterBAndW: "filter_b_and_w",
  FilterCenterFocus: "filter_center_focus",
  FilterDrama: "filter_drama",
  FilterFrames: "filter_frames",
  FilterHdr: "filter_hdr",
  FilterList: "filter_list",
  FilterListAlt: "filter_list_alt",
  FilterListOff: "filter_list_off",
  FilterNone: "filter_none",
  FilterRetrolux: "filter_retrolux",
  FilterTiltShift: "filter_tilt_shift",
  FilterVintage: "filter_vintage",
  Finance: "finance",
  FinanceChip: "finance_chip",
  FinanceMode: "finance_mode",
  FindInPage: "find_in_page",
  FindReplace: "find_replace",
  Fingerprint: "fingerprint",
  FingerprintOff: "fingerprint_off",
  FireCheck: "fire_check",
  FireExtinguisher: "fire_extinguisher",
  FireHydrant: "fire_hydrant",
  FireHydrantAlt: "fire_hydrant_alt",
  FireTruck: "fire_truck",
  Fireplace: "fireplace",
  FirstPage: "first_page",
  FitPage: "fit_page",
  FitPageHeight: "fit_page_height",
  FitPageWidth: "fit_page_width",
  FitScreen: "fit_screen",
  FitWidth: "fit_width",
  Fitbit: "fitbit",
  FitnessCenter: "fitness_center",
  FitnessTracker: "fitness_tracker",
  FitnessTrackers: "fitness_trackers",
  Flag: "flag",
  Flag2: "flag_2",
  FlagCheck: "flag_check",
  FlagCircle: "flag_circle",
  FlagFilled: "flag_filled",
  Flaky: "flaky",
  Flare: "flare",
  FlashAuto: "flash_auto",
  FlashOff: "flash_off",
  FlashOn: "flash_on",
  FlashlightOff: "flashlight_off",
  FlashlightOn: "flashlight_on",
  Flatware: "flatware",
  FlexDirection: "flex_direction",
  FlexNoWrap: "flex_no_wrap",
  FlexWrap: "flex_wrap",
  Flight: "flight",
  FlightClass: "flight_class",
  FlightLand: "flight_land",
  FlightTakeoff: "flight_takeoff",
  FlightsAndHotels: "flights_and_hotels",
  Flightsmode: "flightsmode",
  Flip: "flip",
  FlipCameraAndroid: "flip_camera_android",
  FlipCameraIos: "flip_camera_ios",
  FlipToBack: "flip_to_back",
  FlipToFront: "flip_to_front",
  FloatLandscape2: "float_landscape_2",
  FloatPortrait2: "float_portrait_2",
  Flood: "flood",
  Floor: "floor",
  FloorLamp: "floor_lamp",
  Flourescent: "flourescent",
  Flowchart: "flowchart",
  Flowsheet: "flowsheet",
  Fluid: "fluid",
  FluidBalance: "fluid_balance",
  FluidMed: "fluid_med",
  Fluorescent: "fluorescent",
  Flutter: "flutter",
  FlutterDash: "flutter_dash",
  Flyover: "flyover",
  FmdBad: "fmd_bad",
  FmdGood: "fmd_good",
  Foggy: "foggy",
  FoldedHands: "folded_hands",
  Folder: "folder",
  FolderCheck: "folder_check",
  FolderCheck2: "folder_check_2",
  FolderCode: "folder_code",
  FolderCopy: "folder_copy",
  FolderData: "folder_data",
  FolderDelete: "folder_delete",
  FolderEye: "folder_eye",
  FolderInfo: "folder_info",
  FolderLimited: "folder_limited",
  FolderManaged: "folder_managed",
  FolderMatch: "folder_match",
  FolderOff: "folder_off",
  FolderOpen: "folder_open",
  FolderShared: "folder_shared",
  FolderSpecial: "folder_special",
  FolderSupervised: "folder_supervised",
  FolderZip: "folder_zip",
  FollowTheSigns: "follow_the_signs",
  FontDownload: "font_download",
  FontDownloadOff: "font_download_off",
  FoodBank: "food_bank",
  FootBones: "foot_bones",
  Footprint: "footprint",
  ForYou: "for_you",
  Forest: "forest",
  ForkChart: "fork_chart",
  ForkLeft: "fork_left",
  ForkRight: "fork_right",
  ForkSpoon: "fork_spoon",
  Forklift: "forklift",
  FormatAlignCenter: "format_align_center",
  FormatAlignJustify: "format_align_justify",
  FormatAlignLeft: "format_align_left",
  FormatAlignRight: "format_align_right",
  FormatBold: "format_bold",
  FormatClear: "format_clear",
  FormatColorFill: "format_color_fill",
  FormatColorReset: "format_color_reset",
  FormatColorText: "format_color_text",
  FormatH1: "format_h1",
  FormatH2: "format_h2",
  FormatH3: "format_h3",
  FormatH4: "format_h4",
  FormatH5: "format_h5",
  FormatH6: "format_h6",
  FormatImageBack: "format_image_back",
  FormatImageBreakLeft: "format_image_break_left",
  FormatImageBreakRight: "format_image_break_right",
  FormatImageFront: "format_image_front",
  FormatImageInlineLeft: "format_image_inline_left",
  FormatImageInlineRight: "format_image_inline_right",
  FormatImageLeft: "format_image_left",
  FormatImageRight: "format_image_right",
  FormatIndentDecrease: "format_indent_decrease",
  FormatIndentIncrease: "format_indent_increase",
  FormatInkHighlighter: "format_ink_highlighter",
  FormatItalic: "format_italic",
  FormatLetterSpacing: "format_letter_spacing",
  FormatLetterSpacing2: "format_letter_spacing_2",
  FormatLetterSpacingStandard: "format_letter_spacing_standard",
  FormatLetterSpacingWide: "format_letter_spacing_wide",
  FormatLetterSpacingWider: "format_letter_spacing_wider",
  FormatLineSpacing: "format_line_spacing",
  FormatListBulleted: "format_list_bulleted",
  FormatListBulletedAdd: "format_list_bulleted_add",
  FormatListNumbered: "format_list_numbered",
  FormatListNumberedRtl: "format_list_numbered_rtl",
  FormatOverline: "format_overline",
  FormatPaint: "format_paint",
  FormatPaintOff: "format_paint_off",
  FormatParagraph: "format_paragraph",
  FormatQuote: "format_quote",
  FormatQuoteOff: "format_quote_off",
  FormatShapes: "format_shapes",
  FormatSize: "format_size",
  FormatStrikethrough: "format_strikethrough",
  FormatTextClip: "format_text_clip",
  FormatTextOverflow: "format_text_overflow",
  FormatTextWrap: "format_text_wrap",
  FormatTextdirectionLToR: "format_textdirection_l_to_r",
  FormatTextdirectionRToL: "format_textdirection_r_to_l",
  FormatTextdirectionVertical: "format_textdirection_vertical",
  FormatUnderline: "format_underline",
  FormatUnderlined: "format_underlined",
  FormatUnderlinedSquiggle: "format_underlined_squiggle",
  FormsAddOn: "forms_add_on",
  FormsAppsScript: "forms_apps_script",
  Fort: "fort",
  Forum: "forum",
  Forward: "forward",
  Forward10: "forward_10",
  Forward30: "forward_30",
  Forward5: "forward_5",
  ForwardCircle: "forward_circle",
  ForwardMedia: "forward_media",
  ForwardToInbox: "forward_to_inbox",
  Foundation: "foundation",
  Fragrance: "fragrance",
  FrameBug: "frame_bug",
  FrameExclamation: "frame_exclamation",
  FrameInspect: "frame_inspect",
  FramePerson: "frame_person",
  FramePersonMic: "frame_person_mic",
  FramePersonOff: "frame_person_off",
  FrameReload: "frame_reload",
  FrameSource: "frame_source",
  FreeBreakfast: "free_breakfast",
  FreeCancellation: "free_cancellation",
  FrontHand: "front_hand",
  FrontLoader: "front_loader",
  FullCoverage: "full_coverage",
  FullHd: "full_hd",
  FullStackedBarChart: "full_stacked_bar_chart",
  Fullscreen: "fullscreen",
  FullscreenExit: "fullscreen_exit",
  FullscreenPortrait: "fullscreen_portrait",
  Function: "function",
  Functions: "functions",
  Funicular: "funicular",
  GMobiledata: "g_mobiledata",
  GMobiledataBadge: "g_mobiledata_badge",
  GTranslate: "g_translate",
  GalleryThumbnail: "gallery_thumbnail",
  GameBumperLeft: "game_bumper_left",
  GameBumperRight: "game_bumper_right",
  GameButtonL: "game_button_l",
  GameButtonL1: "game_button_l1",
  GameButtonL2: "game_button_l2",
  GameButtonR: "game_button_r",
  GameButtonR1: "game_button_r1",
  GameButtonR2: "game_button_r2",
  GameButtonZl: "game_button_zl",
  GameButtonZr: "game_button_zr",
  GameStickL3: "game_stick_l3",
  GameStickLeft: "game_stick_left",
  GameStickR3: "game_stick_r3",
  GameStickRight: "game_stick_right",
  GameTriggerLeft: "game_trigger_left",
  GameTriggerRight: "game_trigger_right",
  Gamepad: "gamepad",
  GamepadCircleDown: "gamepad_circle_down",
  GamepadCircleLeft: "gamepad_circle_left",
  GamepadCircleRight: "gamepad_circle_right",
  GamepadCircleUp: "gamepad_circle_up",
  GamepadDown: "gamepad_down",
  GamepadLeft: "gamepad_left",
  GamepadRight: "gamepad_right",
  GamepadUp: "gamepad_up",
  Games: "games",
  Garage: "garage",
  GarageCheck: "garage_check",
  GarageDoor: "garage_door",
  GarageDoorOpen: "garage_door_open",
  GarageHome: "garage_home",
  GarageMoney: "garage_money",
  GardenCart: "garden_cart",
  GasMeter: "gas_meter",
  Gastroenterology: "gastroenterology",
  Gate: "gate",
  Gavel: "gavel",
  GeneralDevice: "general_device",
  GeneratingTokens: "generating_tokens",
  Genetics: "genetics",
  Genres: "genres",
  Gesture: "gesture",
  GestureSelect: "gesture_select",
  GetApp: "get_app",
  Gif: "gif",
  Gif2: "gif_2",
  GifBox: "gif_box",
  Girl: "girl",
  Gite: "gite",
  GlassCup: "glass_cup",
  Globe: "globe",
  Globe2Cancel: "globe_2_cancel",
  Globe2Question: "globe_2_question",
  GlobeAsia: "globe_asia",
  GlobeBook: "globe_book",
  GlobeClock: "globe_clock",
  GlobeLocationPin: "globe_location_pin",
  GlobeUk: "globe_uk",
  Glucose: "glucose",
  Glyphs: "glyphs",
  GoToLine: "go_to_line",
  GolfCourse: "golf_course",
  GondolaLift: "gondola_lift",
  GoogleHomeDevices: "google_home_devices",
  GooglePlusReshare: "google_plus_reshare",
  GoogleTvRemote: "google_tv_remote",
  GoogleWifi: "google_wifi",
  GppBad: "gpp_bad",
  GppGood: "gpp_good",
  GppMaybe: "gpp_maybe",
  GpsFixed: "gps_fixed",
  GpsNotFixed: "gps_not_fixed",
  GpsOff: "gps_off",
  Grade: "grade",
  Gradient: "gradient",
  Grading: "grading",
  Grain: "grain",
  Graph1: "graph_1",
  Graph2: "graph_2",
  Graph3: "graph_3",
  Graph4: "graph_4",
  Graph5: "graph_5",
  Graph6: "graph_6",
  Graph7: "graph_7",
  Graph8: "graph_8",
  GraphicEq: "graphic_eq",
  GraphicEqOff: "graphic_eq_off",
  Grass: "grass",
  Grid3x3: "grid_3x3",
  Grid3x3Off: "grid_3x3_off",
  Grid4x4: "grid_4x4",
  GridGoldenratio: "grid_goldenratio",
  GridGuides: "grid_guides",
  GridLayoutSide: "grid_layout_side",
  GridOff: "grid_off",
  GridOn: "grid_on",
  GridView: "grid_view",
  Grocery: "grocery",
  Group: "group",
  GroupAdd: "group_add",
  GroupOff: "group_off",
  GroupRemove: "group_remove",
  GroupSearch: "group_search",
  GroupWork: "group_work",
  GroupedBarChart: "grouped_bar_chart",
  Groups: "groups",
  Groups2: "groups_2",
  Groups3: "groups_3",
  Guardian: "guardian",
  Gynecology: "gynecology",
  HMobiledata: "h_mobiledata",
  HMobiledataBadge: "h_mobiledata_badge",
  HPlusMobiledata: "h_plus_mobiledata",
  HPlusMobiledataBadge: "h_plus_mobiledata_badge",
  Hail: "hail",
  Hallway: "hallway",
  HanamiDango: "hanami_dango",
  HandBones: "hand_bones",
  HandGesture: "hand_gesture",
  HandGestureOff: "hand_gesture_off",
  HandMeal: "hand_meal",
  HandPackage: "hand_package",
  HandheldController: "handheld_controller",
  Handshake: "handshake",
  HandwritingRecognition: "handwriting_recognition",
  Handyman: "handyman",
  HangoutVideo: "hangout_video",
  HangoutVideoOff: "hangout_video_off",
  HardDisk: "hard_disk",
  HardDrive: "hard_drive",
  HardDrive2: "hard_drive_2",
  Hardware: "hardware",
  Hd: "hd",
  HdrAuto: "hdr_auto",
  HdrAutoSelect: "hdr_auto_select",
  HdrEnhancedSelect: "hdr_enhanced_select",
  HdrOff: "hdr_off",
  HdrOffSelect: "hdr_off_select",
  HdrOn: "hdr_on",
  HdrOnSelect: "hdr_on_select",
  HdrPlus: "hdr_plus",
  HdrPlusOff: "hdr_plus_off",
  HdrStrong: "hdr_strong",
  HdrWeak: "hdr_weak",
  HeadMountedDevice: "head_mounted_device",
  Headphones: "headphones",
  HeadphonesBattery: "headphones_battery",
  Headset: "headset",
  HeadsetMic: "headset_mic",
  HeadsetOff: "headset_off",
  Healing: "healing",
  HealthAndBeauty: "health_and_beauty",
  HealthAndSafety: "health_and_safety",
  HealthCross: "health_cross",
  HealthMetrics: "health_metrics",
  HeapSnapshotLarge: "heap_snapshot_large",
  HeapSnapshotMultiple: "heap_snapshot_multiple",
  HeapSnapshotThumbnail: "heap_snapshot_thumbnail",
  Hearing: "hearing",
  HearingAid: "hearing_aid",
  HearingAidDisabled: "hearing_aid_disabled",
  HearingAidDisabledLeft: "hearing_aid_disabled_left",
  HearingAidLeft: "hearing_aid_left",
  HearingDisabled: "hearing_disabled",
  HeartBroken: "heart_broken",
  HeartCheck: "heart_check",
  HeartMinus: "heart_minus",
  HeartPlus: "heart_plus",
  HeartSmile: "heart_smile",
  Heat: "heat",
  HeatPump: "heat_pump",
  HeatPumpBalance: "heat_pump_balance",
  Height: "height",
  Helicopter: "helicopter",
  Help: "help",
  HelpCenter: "help_center",
  HelpClinic: "help_clinic",
  HelpOutline: "help_outline",
  Hematology: "hematology",
  Hevc: "hevc",
  Hexagon: "hexagon",
  Hide: "hide",
  HideImage: "hide_image",
  HideSource: "hide_source",
  HighChair: "high_chair",
  HighDensity: "high_density",
  HighQuality: "high_quality",
  HighQualityOff: "high_quality_off",
  HighRes: "high_res",
  Highlight: "highlight",
  HighlightAlt: "highlight_alt",
  HighlightKeyboardFocus: "highlight_keyboard_focus",
  HighlightMouseCursor: "highlight_mouse_cursor",
  HighlightOff: "highlight_off",
  HighlightRemove: "highlight_remove",
  HighlightTextCursor: "highlight_text_cursor",
  HighlighterSize1: "highlighter_size_1",
  HighlighterSize2: "highlighter_size_2",
  HighlighterSize3: "highlighter_size_3",
  HighlighterSize4: "highlighter_size_4",
  HighlighterSize5: "highlighter_size_5",
  Hiking: "hiking",
  History: "history",
  History2: "history_2",
  HistoryEdu: "history_edu",
  HistoryOff: "history_off",
  HistoryToggleOff: "history_toggle_off",
  Hive: "hive",
  Hls: "hls",
  HlsOff: "hls_off",
  HolidayVillage: "holiday_village",
  Home: "home",
  HomeAndGarden: "home_and_garden",
  HomeAppLogo: "home_app_logo",
  HomeFilled: "home_filled",
  HomeHealth: "home_health",
  HomeImprovementAndTools: "home_improvement_and_tools",
  HomeIotDevice: "home_iot_device",
  HomeMax: "home_max",
  HomeMaxDots: "home_max_dots",
  HomeMini: "home_mini",
  HomePin: "home_pin",
  HomeRepairService: "home_repair_service",
  HomeSpeaker: "home_speaker",
  HomeStorage: "home_storage",
  HomeStorageGear: "home_storage_gear",
  HomeWork: "home_work",
  HorizontalAlignCenter: "horizontal_align_center",
  HorizontalAlignLeft: "horizontal_align_left",
  HorizontalAlignRight: "horizontal_align_right",
  HorizontalDistribute: "horizontal_distribute",
  HorizontalRule: "horizontal_rule",
  HorizontalSplit: "horizontal_split",
  Host: "host",
  HotTub: "hot_tub",
  Hotel: "hotel",
  HotelClass: "hotel_class",
  Hourglass: "hourglass",
  HourglassArrowDown: "hourglass_arrow_down",
  HourglassArrowUp: "hourglass_arrow_up",
  HourglassBottom: "hourglass_bottom",
  HourglassCheck: "hourglass_check",
  HourglassDisabled: "hourglass_disabled",
  HourglassEmpty: "hourglass_empty",
  HourglassFull: "hourglass_full",
  HourglassPause: "hourglass_pause",
  HourglassTop: "hourglass_top",
  House: "house",
  HouseSiding: "house_siding",
  HouseWithShield: "house_with_shield",
  Houseboat: "houseboat",
  HouseholdSupplies: "household_supplies",
  Hov: "hov",
  HowToReg: "how_to_reg",
  HowToVote: "how_to_vote",
  HrResting: "hr_resting",
  Html: "html",
  Http: "http",
  Https: "https",
  Hub: "hub",
  Humerus: "humerus",
  HumerusAlt: "humerus_alt",
  HumidityHigh: "humidity_high",
  HumidityIndoor: "humidity_indoor",
  HumidityLow: "humidity_low",
  HumidityMid: "humidity_mid",
  HumidityPercentage: "humidity_percentage",
  Hvac: "hvac",
  HvacMaxDefrost: "hvac_max_defrost",
  IceSkating: "ice_skating",
  Icecream: "icecream",
  IdCard: "id_card",
  IdCard2: "id_card_2",
  IdentityAwareProxy: "identity_aware_proxy",
  IdentityPlatform: "identity_platform",
  Ifl: "ifl",
  Iframe: "iframe",
  IframeOff: "iframe_off",
  Image: "image",
  ImageArrowUp: "image_arrow_up",
  ImageAspectRatio: "image_aspect_ratio",
  ImageInset: "image_inset",
  ImageNotSupported: "image_not_supported",
  ImageSearch: "image_search",
  ImagesearchRoller: "imagesearch_roller",
  Imagesmode: "imagesmode",
  Immunology: "immunology",
  ImportContacts: "import_contacts",
  ImportExport: "import_export",
  ImportantDevices: "important_devices",
  InHomeMode: "in_home_mode",
  InactiveOrder: "inactive_order",
  Inbox: "inbox",
  InboxCustomize: "inbox_customize",
  InboxText: "inbox_text",
  InboxTextAsterisk: "inbox_text_asterisk",
  InboxTextPerson: "inbox_text_person",
  InboxTextShare: "inbox_text_share",
  IncompleteCircle: "incomplete_circle",
  IndeterminateCheckBox: "indeterminate_check_box",
  IndeterminateQuestionBox: "indeterminate_question_box",
  Info: "info",
  InfoI: "info_i",
  InfoOutline: "info_outline",
  Infrared: "infrared",
  InkEraser: "ink_eraser",
  InkEraserOff: "ink_eraser_off",
  InkHighlighter: "ink_highlighter",
  InkHighlighterMove: "ink_highlighter_move",
  InkHighlighterOff: "ink_highlighter_off",
  InkMarker: "ink_marker",
  InkPen: "ink_pen",
  InkSelection: "ink_selection",
  Inpatient: "inpatient",
  Input: "input",
  InputCircle: "input_circle",
  InsertChart: "insert_chart",
  InsertChartFilled: "insert_chart_filled",
  InsertChartOutlined: "insert_chart_outlined",
  InsertComment: "insert_comment",
  InsertDriveFile: "insert_drive_file",
  InsertEmoticon: "insert_emoticon",
  InsertInvitation: "insert_invitation",
  InsertLink: "insert_link",
  InsertPageBreak: "insert_page_break",
  InsertPhoto: "insert_photo",
  InsertText: "insert_text",
  Insights: "insights",
  InstallDesktop: "install_desktop",
  InstallMobile: "install_mobile",
  InstantMix: "instant_mix",
  IntegrationInstructions: "integration_instructions",
  InteractiveSpace: "interactive_space",
  Interests: "interests",
  InterpreterMode: "interpreter_mode",
  Inventory: "inventory",
  Inventory2: "inventory_2",
  InvertColors: "invert_colors",
  InvertColorsOff: "invert_colors_off",
  InvertColorsOn: "invert_colors_on",
  Ios: "ios",
  IosShare: "ios_share",
  Iron: "iron",
  Iso: "iso",
  JamboardKiosk: "jamboard_kiosk",
  JapaneseCurry: "japanese_curry",
  JapaneseFlag: "japanese_flag",
  Javascript: "javascript",
  Jewelry: "jewelry",
  Join: "join",
  JoinFull: "join_full",
  JoinInner: "join_inner",
  JoinLeft: "join_left",
  JoinRight: "join_right",
  Joystick: "joystick",
  JumpToElement: "jump_to_element",
  KanjiAlcohol: "kanji_alcohol",
  Kayaking: "kayaking",
  KebabDining: "kebab_dining",
  Keep: "keep",
  KeepOff: "keep_off",
  KeepPin: "keep_pin",
  KeepPublic: "keep_public",
  Kettle: "kettle",
  Key: "key",
  KeyOff: "key_off",
  KeyVertical: "key_vertical",
  KeyVisualizer: "key_visualizer",
  Keyboard: "keyboard",
  KeyboardAlt: "keyboard_alt",
  KeyboardArrowDown: "keyboard_arrow_down",
  KeyboardArrowLeft: "keyboard_arrow_left",
  KeyboardArrowRight: "keyboard_arrow_right",
  KeyboardArrowUp: "keyboard_arrow_up",
  KeyboardBackspace: "keyboard_backspace",
  KeyboardCapslock: "keyboard_capslock",
  KeyboardCapslockBadge: "keyboard_capslock_badge",
  KeyboardCommandKey: "keyboard_command_key",
  KeyboardControl: "keyboard_control",
  KeyboardControlKey: "keyboard_control_key",
  KeyboardDoubleArrowDown: "keyboard_double_arrow_down",
  KeyboardDoubleArrowLeft: "keyboard_double_arrow_left",
  KeyboardDoubleArrowRight: "keyboard_double_arrow_right",
  KeyboardDoubleArrowUp: "keyboard_double_arrow_up",
  KeyboardExternalInput: "keyboard_external_input",
  KeyboardFull: "keyboard_full",
  KeyboardHide: "keyboard_hide",
  KeyboardKeys: "keyboard_keys",
  KeyboardLock: "keyboard_lock",
  KeyboardLockOff: "keyboard_lock_off",
  KeyboardOff: "keyboard_off",
  KeyboardOnscreen: "keyboard_onscreen",
  KeyboardOptionKey: "keyboard_option_key",
  KeyboardPreviousLanguage: "keyboard_previous_language",
  KeyboardReturn: "keyboard_return",
  KeyboardTab: "keyboard_tab",
  KeyboardTabRtl: "keyboard_tab_rtl",
  KeyboardVoice: "keyboard_voice",
  KidStar: "kid_star",
  KingBed: "king_bed",
  Kitchen: "kitchen",
  Kitesurfing: "kitesurfing",
  LabPanel: "lab_panel",
  LabProfile: "lab_profile",
  LabResearch: "lab_research",
  Label: "label",
  LabelImportant: "label_important",
  LabelImportantOutline: "label_important_outline",
  LabelOff: "label_off",
  LabelOutline: "label_outline",
  Labs: "labs",
  Lan: "lan",
  Landscape: "landscape",
  Landscape2: "landscape_2",
  Landscape2Edit: "landscape_2_edit",
  Landscape2Off: "landscape_2_off",
  Landslide: "landslide",
  Language: "language",
  LanguageChineseArray: "language_chinese_array",
  LanguageChineseCangjie: "language_chinese_cangjie",
  LanguageChineseDayi: "language_chinese_dayi",
  LanguageChinesePinyin: "language_chinese_pinyin",
  LanguageChineseQuick: "language_chinese_quick",
  LanguageChineseWubi: "language_chinese_wubi",
  LanguageFrench: "language_french",
  LanguageGbEnglish: "language_gb_english",
  LanguageInternational: "language_international",
  LanguageJapaneseKana: "language_japanese_kana",
  LanguageKoreanLatin: "language_korean_latin",
  LanguagePinyin: "language_pinyin",
  LanguageSpanish: "language_spanish",
  LanguageUs: "language_us",
  LanguageUsColemak: "language_us_colemak",
  LanguageUsDvorak: "language_us_dvorak",
  Laps: "laps",
  Laptop: "laptop",
  LaptopCar: "laptop_car",
  LaptopChromebook: "laptop_chromebook",
  LaptopMac: "laptop_mac",
  LaptopWindows: "laptop_windows",
  LassoSelect: "lasso_select",
  LastPage: "last_page",
  Launch: "launch",
  Laundry: "laundry",
  Layers: "layers",
  LayersClear: "layers_clear",
  Lda: "lda",
  Leaderboard: "leaderboard",
  LeakAdd: "leak_add",
  LeakRemove: "leak_remove",
  LeaveBagsAtHome: "leave_bags_at_home",
  LeftClick: "left_click",
  LeftPanelClose: "left_panel_close",
  LeftPanelOpen: "left_panel_open",
  LegendToggle: "legend_toggle",
  Lens: "lens",
  LensBlur: "lens_blur",
  LetterSwitch: "letter_switch",
  LibraryAdd: "library_add",
  LibraryAddCheck: "library_add_check",
  LibraryBooks: "library_books",
  LibraryMusic: "library_music",
  License: "license",
  LiftToTalk: "lift_to_talk",
  Light: "light",
  LightGroup: "light_group",
  LightGroup2: "light_group_2",
  LightMode: "light_mode",
  LightModeAuto: "light_mode_auto",
  LightOff: "light_off",
  Lightbulb: "lightbulb",
  Lightbulb2: "lightbulb_2",
  LightbulbCircle: "lightbulb_circle",
  LightbulbOutline: "lightbulb_outline",
  LightningStand: "lightning_stand",
  Lightstrip: "lightstrip",
  LineAxis: "line_axis",
  LineCurve: "line_curve",
  LineEnd: "line_end",
  LineEndArrow: "line_end_arrow",
  LineEndArrowNotch: "line_end_arrow_notch",
  LineEndCircle: "line_end_circle",
  LineEndDiamond: "line_end_diamond",
  LineEndSquare: "line_end_square",
  LineStart: "line_start",
  LineStartArrow: "line_start_arrow",
  LineStartArrowNotch: "line_start_arrow_notch",
  LineStartCircle: "line_start_circle",
  LineStartDiamond: "line_start_diamond",
  LineStartSquare: "line_start_square",
  LineStyle: "line_style",
  LineWeight: "line_weight",
  LinearScale: "linear_scale",
  Link: "link",
  Link2: "link_2",
  LinkOff: "link_off",
  LinkedCamera: "linked_camera",
  LinkedServices: "linked_services",
  Lips: "lips",
  Liquor: "liquor",
  List: "list",
  List2: "list_2",
  ListAlt: "list_alt",
  ListAltAdd: "list_alt_add",
  ListAltCheck: "list_alt_check",
  ListArrow: "list_arrow",
  Lists: "lists",
  LiveHelp: "live_help",
  LiveTv: "live_tv",
  Living: "living",
  LocalActivity: "local_activity",
  LocalAirport: "local_airport",
  LocalAtm: "local_atm",
  LocalAttraction: "local_attraction",
  LocalBar: "local_bar",
  LocalCafe: "local_cafe",
  LocalCarWash: "local_car_wash",
  LocalConvenienceStore: "local_convenience_store",
  LocalDining: "local_dining",
  LocalDrink: "local_drink",
  LocalFireDepartment: "local_fire_department",
  LocalFlorist: "local_florist",
  LocalGasStation: "local_gas_station",
  LocalGroceryStore: "local_grocery_store",
  LocalHospital: "local_hospital",
  LocalHotel: "local_hotel",
  LocalLaundryService: "local_laundry_service",
  LocalLibrary: "local_library",
  LocalMall: "local_mall",
  LocalMovies: "local_movies",
  LocalOffer: "local_offer",
  LocalParking: "local_parking",
  LocalPharmacy: "local_pharmacy",
  LocalPhone: "local_phone",
  LocalPizza: "local_pizza",
  LocalPlay: "local_play",
  LocalPolice: "local_police",
  LocalPostOffice: "local_post_office",
  LocalPrintShop: "local_print_shop",
  LocalPrintshop: "local_printshop",
  LocalRestaurant: "local_restaurant",
  LocalSee: "local_see",
  LocalShipping: "local_shipping",
  LocalTaxi: "local_taxi",
  LocationAutomation: "location_automation",
  LocationAway: "location_away",
  LocationChip: "location_chip",
  LocationCity: "location_city",
  LocationDisabled: "location_disabled",
  LocationHistory: "location_history",
  LocationHome: "location_home",
  LocationOff: "location_off",
  LocationOn: "location_on",
  LocationPin: "location_pin",
  LocationSearching: "location_searching",
  LocatorTag: "locator_tag",
  Lock: "lock",
  LockClock: "lock_clock",
  LockOpen: "lock_open",
  LockOpenCircle: "lock_open_circle",
  LockOpenRight: "lock_open_right",
  LockOutline: "lock_outline",
  LockPerson: "lock_person",
  LockReset: "lock_reset",
  Login: "login",
  LogoDev: "logo_dev",
  Logout: "logout",
  Looks: "looks",
  Looks3: "looks_3",
  Looks4: "looks_4",
  Looks5: "looks_5",
  Looks6: "looks_6",
  LooksOne: "looks_one",
  LooksTwo: "looks_two",
  Loop: "loop",
  Loupe: "loupe",
  LowDensity: "low_density",
  LowPriority: "low_priority",
  Lowercase: "lowercase",
  Loyalty: "loyalty",
  LteMobiledata: "lte_mobiledata",
  LteMobiledataBadge: "lte_mobiledata_badge",
  LtePlusMobiledata: "lte_plus_mobiledata",
  LtePlusMobiledataBadge: "lte_plus_mobiledata_badge",
  Luggage: "luggage",
  LunchDining: "lunch_dining",
  Lyrics: "lyrics",
  MacroAuto: "macro_auto",
  MacroOff: "macro_off",
  MagicButton: "magic_button",
  MagicExchange: "magic_exchange",
  MagicTether: "magic_tether",
  MagnificationLarge: "magnification_large",
  MagnificationSmall: "magnification_small",
  MagnifyDocked: "magnify_docked",
  MagnifyFullscreen: "magnify_fullscreen",
  Mail: "mail",
  MailAsterisk: "mail_asterisk",
  MailLock: "mail_lock",
  MailOff: "mail_off",
  MailOutline: "mail_outline",
  MailShield: "mail_shield",
  Male: "male",
  Man: "man",
  Man2: "man_2",
  Man3: "man_3",
  Man4: "man_4",
  ManageAccounts: "manage_accounts",
  ManageHistory: "manage_history",
  ManageSearch: "manage_search",
  Manga: "manga",
  Manufacturing: "manufacturing",
  Map: "map",
  MapPinHeart: "map_pin_heart",
  MapPinReview: "map_pin_review",
  MapSearch: "map_search",
  MapsHomeWork: "maps_home_work",
  MapsUgc: "maps_ugc",
  Margin: "margin",
  MarkAsUnread: "mark_as_unread",
  MarkChatRead: "mark_chat_read",
  MarkChatUnread: "mark_chat_unread",
  MarkEmailRead: "mark_email_read",
  MarkEmailUnread: "mark_email_unread",
  MarkUnreadChatAlt: "mark_unread_chat_alt",
  Markdown: "markdown",
  MarkdownCopy: "markdown_copy",
  MarkdownPaste: "markdown_paste",
  Markunread: "markunread",
  MarkunreadMailbox: "markunread_mailbox",
  MaskedTransitions: "masked_transitions",
  MaskedTransitionsAdd: "masked_transitions_add",
  Masks: "masks",
  Massage: "massage",
  MatchCase: "match_case",
  MatchCaseOff: "match_case_off",
  MatchWord: "match_word",
  Matter: "matter",
  Maximize: "maximize",
  MealDinner: "meal_dinner",
  MealLunch: "meal_lunch",
  MeasuringTape: "measuring_tape",
  MediaBluetoothOff: "media_bluetooth_off",
  MediaBluetoothOn: "media_bluetooth_on",
  MediaLink: "media_link",
  MediaOutput: "media_output",
  MediaOutputOff: "media_output_off",
  Mediation: "mediation",
  MedicalInformation: "medical_information",
  MedicalMask: "medical_mask",
  MedicalServices: "medical_services",
  Medication: "medication",
  MedicationLiquid: "medication_liquid",
  MeetingRoom: "meeting_room",
  Memory: "memory",
  MemoryAlt: "memory_alt",
  MenstrualHealth: "menstrual_health",
  Menu: "menu",
  MenuBook: "menu_book",
  MenuBook2: "menu_book_2",
  MenuOpen: "menu_open",
  Merge: "merge",
  MergeType: "merge_type",
  Message: "message",
  Messenger: "messenger",
  MessengerOutline: "messenger_outline",
  Metabolism: "metabolism",
  Metro: "metro",
  MfgNestYaleLock: "mfg_nest_yale_lock",
  Mic: "mic",
  MicAlert: "mic_alert",
  MicDouble: "mic_double",
  MicExternalOff: "mic_external_off",
  MicExternalOn: "mic_external_on",
  MicGear: "mic_gear",
  MicNone: "mic_none",
  MicOff: "mic_off",
  Microbiology: "microbiology",
  Microwave: "microwave",
  MicrowaveGen: "microwave_gen",
  MilitaryTech: "military_tech",
  Mimo: "mimo",
  MimoDisconnect: "mimo_disconnect",
  Mindfulness: "mindfulness",
  Minimize: "minimize",
  MinorCrash: "minor_crash",
  Mintmark: "mintmark",
  MiscellaneousServices: "miscellaneous_services",
  MissedVideoCall: "missed_video_call",
  MissedVideoCallFilled: "missed_video_call_filled",
  MissingController: "missing_controller",
  Mist: "mist",
  Mitre: "mitre",
  MixtureMed: "mixture_med",
  Mms: "mms",
  Mobile: "mobile",
  Mobile2: "mobile_2",
  Mobile3: "mobile_3",
  MobileAlert: "mobile_alert",
  MobileArrowDown: "mobile_arrow_down",
  MobileArrowRight: "mobile_arrow_right",
  MobileArrowUpRight: "mobile_arrow_up_right",
  MobileBlock: "mobile_block",
  MobileCamera: "mobile_camera",
  MobileCameraFront: "mobile_camera_front",
  MobileCameraRear: "mobile_camera_rear",
  MobileCancel: "mobile_cancel",
  MobileCast: "mobile_cast",
  MobileCharge: "mobile_charge",
  MobileChat: "mobile_chat",
  MobileCheck: "mobile_check",
  MobileCode: "mobile_code",
  MobileDock: "mobile_dock",
  MobileDots: "mobile_dots",
  MobileFriendly: "mobile_friendly",
  MobileGear: "mobile_gear",
  MobileHand: "mobile_hand",
  MobileHandLeft: "mobile_hand_left",
  MobileHandLeftOff: "mobile_hand_left_off",
  MobileHandOff: "mobile_hand_off",
  MobileInfo: "mobile_info",
  MobileLandscape: "mobile_landscape",
  MobileLayout: "mobile_layout",
  MobileLockLandscape: "mobile_lock_landscape",
  MobileLockPortrait: "mobile_lock_portrait",
  MobileLoupe: "mobile_loupe",
  MobileMenu: "mobile_menu",
  MobileOff: "mobile_off",
  MobileQuestion: "mobile_question",
  MobileRotate: "mobile_rotate",
  MobileRotateLock: "mobile_rotate_lock",
  MobileScreenShare: "mobile_screen_share",
  MobileScreensaver: "mobile_screensaver",
  MobileSensorHi: "mobile_sensor_hi",
  MobileSensorLo: "mobile_sensor_lo",
  MobileShare: "mobile_share",
  MobileShareStack: "mobile_share_stack",
  MobileSound: "mobile_sound",
  MobileSound2: "mobile_sound_2",
  MobileSoundOff: "mobile_sound_off",
  MobileSpeaker: "mobile_speaker",
  MobileTap: "mobile_tap",
  MobileText: "mobile_text",
  MobileText2: "mobile_text_2",
  MobileTheft: "mobile_theft",
  MobileTicket: "mobile_ticket",
  MobileUnlock: "mobile_unlock",
  MobileVibrate: "mobile_vibrate",
  MobileWrench: "mobile_wrench",
  MobiledataArrows: "mobiledata_arrows",
  MobiledataOff: "mobiledata_off",
  Mode: "mode",
  ModeComment: "mode_comment",
  ModeCool: "mode_cool",
  ModeCoolOff: "mode_cool_off",
  ModeDual: "mode_dual",
  ModeEdit: "mode_edit",
  ModeEditOutline: "mode_edit_outline",
  ModeFan: "mode_fan",
  ModeFan2: "mode_fan_2",
  ModeFanOff: "mode_fan_off",
  ModeHeat: "mode_heat",
  ModeHeatCool: "mode_heat_cool",
  ModeHeatOff: "mode_heat_off",
  ModeNight: "mode_night",
  ModeOfTravel: "mode_of_travel",
  ModeOffOn: "mode_off_on",
  ModeStandby: "mode_standby",
  ModelTraining: "model_training",
  Modeling: "modeling",
  MonetizationOn: "monetization_on",
  Money: "money",
  MoneyBag: "money_bag",
  MoneyOff: "money_off",
  MoneyOffCsred: "money_off_csred",
  MoneyRange: "money_range",
  Monitor: "monitor",
  MonitorHeart: "monitor_heart",
  MonitorWeight: "monitor_weight",
  MonitorWeightGain: "monitor_weight_gain",
  MonitorWeightLoss: "monitor_weight_loss",
  Monitoring: "monitoring",
  MonochromePhotos: "monochrome_photos",
  Monorail: "monorail",
  Mood: "mood",
  MoodBad: "mood_bad",
  MoodHeart: "mood_heart",
  MoonStars: "moon_stars",
  Mop: "mop",
  Moped: "moped",
  MopedPackage: "moped_package",
  More: "more",
  MoreDown: "more_down",
  MoreHoriz: "more_horiz",
  MoreTime: "more_time",
  MoreUp: "more_up",
  MoreVert: "more_vert",
  Mosque: "mosque",
  MotionBlur: "motion_blur",
  MotionMode: "motion_mode",
  MotionPhotosAuto: "motion_photos_auto",
  MotionPhotosOff: "motion_photos_off",
  MotionPhotosOn: "motion_photos_on",
  MotionPhotosPause: "motion_photos_pause",
  MotionPhotosPaused: "motion_photos_paused",
  MotionPlay: "motion_play",
  MotionSensorActive: "motion_sensor_active",
  MotionSensorAlert: "motion_sensor_alert",
  MotionSensorIdle: "motion_sensor_idle",
  MotionSensorUrgent: "motion_sensor_urgent",
  Motorcycle: "motorcycle",
  MountainFlag: "mountain_flag",
  MountainSteam: "mountain_steam",
  Mouse: "mouse",
  MouseLock: "mouse_lock",
  MouseLockOff: "mouse_lock_off",
  Move: "move",
  MoveDown: "move_down",
  MoveGroup: "move_group",
  MoveItem: "move_item",
  MoveLocation: "move_location",
  MoveSelectionDown: "move_selection_down",
  MoveSelectionLeft: "move_selection_left",
  MoveSelectionRight: "move_selection_right",
  MoveSelectionUp: "move_selection_up",
  MoveToInbox: "move_to_inbox",
  MoveUp: "move_up",
  MovedLocation: "moved_location",
  Movie: "movie",
  MovieCreation: "movie_creation",
  MovieEdit: "movie_edit",
  MovieEditOff: "movie_edit_off",
  MovieFilter: "movie_filter",
  MovieInfo: "movie_info",
  MovieOff: "movie_off",
  MovieSpeaker: "movie_speaker",
  Moving: "moving",
  MovingBeds: "moving_beds",
  MovingMinistry: "moving_ministry",
  Mp: "mp",
  Multicooker: "multicooker",
  MultilineChart: "multiline_chart",
  MultimodalHandEye: "multimodal_hand_eye",
  MultipleAirports: "multiple_airports",
  MultipleStop: "multiple_stop",
  MultitrackAudio: "multitrack_audio",
  Museum: "museum",
  MusicCast: "music_cast",
  MusicHistory: "music_history",
  MusicNote: "music_note",
  MusicNote2: "music_note_2",
  MusicNoteAdd: "music_note_add",
  MusicOff: "music_off",
  MusicVideo: "music_video",
  MyLibraryAdd: "my_library_add",
  MyLibraryBooks: "my_library_books",
  MyLibraryMusic: "my_library_music",
  MyLocation: "my_location",
  Mystery: "mystery",
  Nat: "nat",
  Nature: "nature",
  NaturePeople: "nature_people",
  NavigateBefore: "navigate_before",
  NavigateNext: "navigate_next",
  Navigation: "navigation",
  NearMe: "near_me",
  NearMeDisabled: "near_me_disabled",
  Nearby: "nearby",
  NearbyError: "nearby_error",
  NearbyOff: "nearby_off",
  Nephrology: "nephrology",
  NestAudio: "nest_audio",
  NestCamFloodlight: "nest_cam_floodlight",
  NestCamIndoor: "nest_cam_indoor",
  NestCamIq: "nest_cam_iq",
  NestCamIqOutdoor: "nest_cam_iq_outdoor",
  NestCamMagnetMount: "nest_cam_magnet_mount",
  NestCamOutdoor: "nest_cam_outdoor",
  NestCamStand: "nest_cam_stand",
  NestCamWallMount: "nest_cam_wall_mount",
  NestCamWiredStand: "nest_cam_wired_stand",
  NestClockFarsightAnalog: "nest_clock_farsight_analog",
  NestClockFarsightDigital: "nest_clock_farsight_digital",
  NestConnect: "nest_connect",
  NestDetect: "nest_detect",
  NestDisplay: "nest_display",
  NestDisplayMax: "nest_display_max",
  NestDoorbellVisitor: "nest_doorbell_visitor",
  NestEcoLeaf: "nest_eco_leaf",
  NestFarsightCool: "nest_farsight_cool",
  NestFarsightDual: "nest_farsight_dual",
  NestFarsightEco: "nest_farsight_eco",
  NestFarsightHeat: "nest_farsight_heat",
  NestFarsightSeasonal: "nest_farsight_seasonal",
  NestFarsightWeather: "nest_farsight_weather",
  NestFoundSavings: "nest_found_savings",
  NestGaleWifi: "nest_gale_wifi",
  NestHeatLinkE: "nest_heat_link_e",
  NestHeatLinkGen3: "nest_heat_link_gen_3",
  NestHelloDoorbell: "nest_hello_doorbell",
  NestLocatorTag: "nest_locator_tag",
  NestMini: "nest_mini",
  NestMultiRoom: "nest_multi_room",
  NestProtect: "nest_protect",
  NestRemote: "nest_remote",
  NestRemoteComfortSensor: "nest_remote_comfort_sensor",
  NestSecureAlarm: "nest_secure_alarm",
  NestSunblock: "nest_sunblock",
  NestTag: "nest_tag",
  NestThermostat: "nest_thermostat",
  NestThermostatEEu: "nest_thermostat_e_eu",
  NestThermostatGen3: "nest_thermostat_gen_3",
  NestThermostatSensor: "nest_thermostat_sensor",
  NestThermostatSensorEu: "nest_thermostat_sensor_eu",
  NestThermostatZirconiumEu: "nest_thermostat_zirconium_eu",
  NestTrueRadiant: "nest_true_radiant",
  NestWakeOnApproach: "nest_wake_on_approach",
  NestWakeOnPress: "nest_wake_on_press",
  NestWifiGale: "nest_wifi_gale",
  NestWifiMistral: "nest_wifi_mistral",
  NestWifiPoint: "nest_wifi_point",
  NestWifiPointVento: "nest_wifi_point_vento",
  NestWifiPro: "nest_wifi_pro",
  NestWifiPro2: "nest_wifi_pro_2",
  NestWifiRouter: "nest_wifi_router",
  NetworkCell: "network_cell",
  NetworkCheck: "network_check",
  NetworkIntelNode: "network_intel_node",
  NetworkIntelligence: "network_intelligence",
  NetworkIntelligenceHistory: "network_intelligence_history",
  NetworkIntelligenceUpdate: "network_intelligence_update",
  NetworkLocked: "network_locked",
  NetworkManage: "network_manage",
  NetworkNode: "network_node",
  NetworkPing: "network_ping",
  NetworkWifi: "network_wifi",
  NetworkWifi1Bar: "network_wifi_1_bar",
  NetworkWifi1BarLocked: "network_wifi_1_bar_locked",
  NetworkWifi2Bar: "network_wifi_2_bar",
  NetworkWifi2BarLocked: "network_wifi_2_bar_locked",
  NetworkWifi3Bar: "network_wifi_3_bar",
  NetworkWifi3BarLocked: "network_wifi_3_bar_locked",
  NetworkWifiLocked: "network_wifi_locked",
  Neurology: "neurology",
  NewLabel: "new_label",
  NewReleases: "new_releases",
  NewWindow: "new_window",
  News: "news",
  Newsmode: "newsmode",
  Newspaper: "newspaper",
  Newsstand: "newsstand",
  NextPlan: "next_plan",
  NextWeek: "next_week",
  Nfc: "nfc",
  NfcOff: "nfc_off",
  NightShelter: "night_shelter",
  NightSightAuto: "night_sight_auto",
  NightSightAutoOff: "night_sight_auto_off",
  NightSightMax: "night_sight_max",
  Nightlife: "nightlife",
  Nightlight: "nightlight",
  NightlightRound: "nightlight_round",
  NightsStay: "nights_stay",
  NoAccounts: "no_accounts",
  NoAdultContent: "no_adult_content",
  NoBackpack: "no_backpack",
  NoCell: "no_cell",
  NoCrash: "no_crash",
  NoDrinks: "no_drinks",
  NoEncryption: "no_encryption",
  NoEncryptionGmailerrorred: "no_encryption_gmailerrorred",
  NoFlash: "no_flash",
  NoFood: "no_food",
  NoLuggage: "no_luggage",
  NoMeals: "no_meals",
  NoMeetingRoom: "no_meeting_room",
  NoPhotography: "no_photography",
  NoSim: "no_sim",
  NoSound: "no_sound",
  NoStroller: "no_stroller",
  NoTransfer: "no_transfer",
  NoiseAware: "noise_aware",
  NoiseControlOff: "noise_control_off",
  NoiseControlOn: "noise_control_on",
  NordicWalking: "nordic_walking",
  North: "north",
  NorthEast: "north_east",
  NorthWest: "north_west",
  NotAccessible: "not_accessible",
  NotAccessibleForward: "not_accessible_forward",
  NotInterested: "not_interested",
  NotListedLocation: "not_listed_location",
  NotStarted: "not_started",
  Note: "note",
  NoteAdd: "note_add",
  NoteAlt: "note_alt",
  NoteStack: "note_stack",
  NoteStackAdd: "note_stack_add",
  Notes: "notes",
  NotificationAdd: "notification_add",
  NotificationAudio: "notification_audio",
  NotificationAudioOff: "notification_audio_off",
  NotificationImportant: "notification_important",
  NotificationMultiple: "notification_multiple",
  NotificationSettings: "notification_settings",
  NotificationSound: "notification_sound",
  Notifications: "notifications",
  NotificationsActive: "notifications_active",
  NotificationsNone: "notifications_none",
  NotificationsOff: "notifications_off",
  NotificationsOn: "notifications_on",
  NotificationsPaused: "notifications_paused",
  NotificationsUnread: "notifications_unread",
  NowWallpaper: "now_wallpaper",
  NowWidgets: "now_widgets",
  Numbers: "numbers",
  Nutrition: "nutrition",
  Ods: "ods",
  Odt: "odt",
  OfflineBolt: "offline_bolt",
  OfflinePin: "offline_pin",
  OfflinePinOff: "offline_pin_off",
  OfflineShare: "offline_share",
  OilBarrel: "oil_barrel",
  Okonomiyaki: "okonomiyaki",
  OnDeviceTraining: "on_device_training",
  OnHubDevice: "on_hub_device",
  Oncology: "oncology",
  OndemandVideo: "ondemand_video",
  OnlinePrediction: "online_prediction",
  Onsen: "onsen",
  Opacity: "opacity",
  OpenInBrowser: "open_in_browser",
  OpenInFull: "open_in_full",
  OpenInNew: "open_in_new",
  OpenInNewDown: "open_in_new_down",
  OpenInNewOff: "open_in_new_off",
  OpenInPhone: "open_in_phone",
  OpenJam: "open_jam",
  OpenRun: "open_run",
  OpenWith: "open_with",
  Ophthalmology: "ophthalmology",
  OralDisease: "oral_disease",
  Orbit: "orbit",
  OrderApprove: "order_approve",
  OrderPlay: "order_play",
  Orders: "orders",
  Orthopedics: "orthopedics",
  OtherAdmission: "other_admission",
  OtherHouses: "other_houses",
  Outbond: "outbond",
  Outbound: "outbound",
  Outbox: "outbox",
  OutboxAlt: "outbox_alt",
  OutdoorGarden: "outdoor_garden",
  OutdoorGrill: "outdoor_grill",
  OutgoingMail: "outgoing_mail",
  Outlet: "outlet",
  OutlinedFlag: "outlined_flag",
  Outpatient: "outpatient",
  OutpatientMed: "outpatient_med",
  Output: "output",
  OutputCircle: "output_circle",
  Oven: "oven",
  OvenGen: "oven_gen",
  Overview: "overview",
  OverviewKey: "overview_key",
  Owl: "owl",
  OxygenSaturation: "oxygen_saturation",
  P2p: "p2p",
  Pace: "pace",
  Pacemaker: "pacemaker",
  Package: "package",
  Package2: "package_2",
  Padding: "padding",
  Padel: "padel",
  PageControl: "page_control",
  PageFooter: "page_footer",
  PageHeader: "page_header",
  PageInfo: "page_info",
  PageMenuIos: "page_menu_ios",
  Pageless: "pageless",
  Pages: "pages",
  Pageview: "pageview",
  Paid: "paid",
  Palette: "palette",
  Pallet: "pallet",
  PanTool: "pan_tool",
  PanToolAlt: "pan_tool_alt",
  PanZoom: "pan_zoom",
  Panorama: "panorama",
  PanoramaFishEye: "panorama_fish_eye",
  PanoramaFisheye: "panorama_fisheye",
  PanoramaHorizontal: "panorama_horizontal",
  PanoramaHorizontalSelect: "panorama_horizontal_select",
  PanoramaPhotosphere: "panorama_photosphere",
  PanoramaPhotosphereSelect: "panorama_photosphere_select",
  PanoramaVertical: "panorama_vertical",
  PanoramaVerticalSelect: "panorama_vertical_select",
  PanoramaWideAngle: "panorama_wide_angle",
  PanoramaWideAngleSelect: "panorama_wide_angle_select",
  Paragliding: "paragliding",
  ParentChildDining: "parent_child_dining",
  Park: "park",
  ParkingMeter: "parking_meter",
  ParkingSign: "parking_sign",
  ParkingValet: "parking_valet",
  PartlyCloudyDay: "partly_cloudy_day",
  PartlyCloudyNight: "partly_cloudy_night",
  PartnerExchange: "partner_exchange",
  PartnerHeart: "partner_heart",
  PartnerReports: "partner_reports",
  PartyMode: "party_mode",
  Passkey: "passkey",
  Passport: "passport",
  Password: "password",
  Password2: "password_2",
  Password2Off: "password_2_off",
  Paste: "paste",
  PatientList: "patient_list",
  Pattern: "pattern",
  Pause: "pause",
  PauseCircle: "pause_circle",
  PauseCircleFilled: "pause_circle_filled",
  PauseCircleOutline: "pause_circle_outline",
  PausePresentation: "pause_presentation",
  Payment: "payment",
  PaymentArrowDown: "payment_arrow_down",
  PaymentCard: "payment_card",
  Payments: "payments",
  Paypal: "paypal",
  PedalBike: "pedal_bike",
  Pediatrics: "pediatrics",
  PenSize1: "pen_size_1",
  PenSize2: "pen_size_2",
  PenSize3: "pen_size_3",
  PenSize4: "pen_size_4",
  PenSize5: "pen_size_5",
  Pending: "pending",
  PendingActions: "pending_actions",
  Pentagon: "pentagon",
  People: "people",
  PeopleAlt: "people_alt",
  PeopleOutline: "people_outline",
  PeopleSizeDecrease: "people_size_decrease",
  PeopleSizeIncrease: "people_size_increase",
  Percent: "percent",
  PercentDiscount: "percent_discount",
  PerformanceMax: "performance_max",
  Pergola: "pergola",
  PermCameraMic: "perm_camera_mic",
  PermContactCal: "perm_contact_cal",
  PermContactCalendar: "perm_contact_calendar",
  PermDataSetting: "perm_data_setting",
  PermDeviceInfo: "perm_device_info",
  PermDeviceInformation: "perm_device_information",
  PermIdentity: "perm_identity",
  PermMedia: "perm_media",
  PermPhoneMsg: "perm_phone_msg",
  PermScanWifi: "perm_scan_wifi",
  Person: "person",
  Person2: "person_2",
  Person3: "person_3",
  Person4: "person_4",
  PersonAdd: "person_add",
  PersonAddAlt: "person_add_alt",
  PersonAddAlt1: "person_add_alt_1",
  PersonAddDisabled: "person_add_disabled",
  PersonAlert: "person_alert",
  PersonApron: "person_apron",
  PersonBook: "person_book",
  PersonCancel: "person_cancel",
  PersonCelebrate: "person_celebrate",
  PersonCheck: "person_check",
  PersonEdit: "person_edit",
  PersonFilled: "person_filled",
  PersonHeart: "person_heart",
  PersonOff: "person_off",
  PersonOutline: "person_outline",
  PersonPin: "person_pin",
  PersonPinCircle: "person_pin_circle",
  PersonPlay: "person_play",
  PersonRaisedHand: "person_raised_hand",
  PersonRemove: "person_remove",
  PersonRemoveAlt1: "person_remove_alt_1",
  PersonSearch: "person_search",
  PersonShield: "person_shield",
  PersonText: "person_text",
  PersonalBag: "personal_bag",
  PersonalBagOff: "personal_bag_off",
  PersonalBagQuestion: "personal_bag_question",
  PersonalInjury: "personal_injury",
  PersonalPlaces: "personal_places",
  PersonalVideo: "personal_video",
  PestControl: "pest_control",
  PestControlRodent: "pest_control_rodent",
  PetSupplies: "pet_supplies",
  Pets: "pets",
  Phishing: "phishing",
  Phone: "phone",
  PhoneAlt: "phone_alt",
  PhoneAndroid: "phone_android",
  PhoneBluetoothSpeaker: "phone_bluetooth_speaker",
  PhoneCallback: "phone_callback",
  PhoneCancel: "phone_cancel",
  PhoneDisabled: "phone_disabled",
  PhoneEnabled: "phone_enabled",
  PhoneForwarded: "phone_forwarded",
  PhoneInTalk: "phone_in_talk",
  PhoneIphone: "phone_iphone",
  PhoneLocked: "phone_locked",
  PhoneMissed: "phone_missed",
  PhonePaused: "phone_paused",
  Phonelink: "phonelink",
  PhonelinkErase: "phonelink_erase",
  PhonelinkLock: "phonelink_lock",
  PhonelinkOff: "phonelink_off",
  PhonelinkRing: "phonelink_ring",
  PhonelinkRingOff: "phonelink_ring_off",
  PhonelinkSetup: "phonelink_setup",
  Photo: "photo",
  PhotoAlbum: "photo_album",
  PhotoAutoMerge: "photo_auto_merge",
  PhotoCamera: "photo_camera",
  PhotoCameraBack: "photo_camera_back",
  PhotoCameraFront: "photo_camera_front",
  PhotoFilter: "photo_filter",
  PhotoFrame: "photo_frame",
  PhotoLibrary: "photo_library",
  PhotoPrints: "photo_prints",
  PhotoSizeSelectActual: "photo_size_select_actual",
  PhotoSizeSelectLarge: "photo_size_select_large",
  PhotoSizeSelectSmall: "photo_size_select_small",
  Php: "php",
  PhysicalTherapy: "physical_therapy",
  Piano: "piano",
  PianoOff: "piano_off",
  Pickleball: "pickleball",
  PictureAsPdf: "picture_as_pdf",
  PictureInPicture: "picture_in_picture",
  PictureInPictureAlt: "picture_in_picture_alt",
  PictureInPictureCenter: "picture_in_picture_center",
  PictureInPictureLarge: "picture_in_picture_large",
  PictureInPictureMedium: "picture_in_picture_medium",
  PictureInPictureMobile: "picture_in_picture_mobile",
  PictureInPictureOff: "picture_in_picture_off",
  PictureInPictureSmall: "picture_in_picture_small",
  PieChart: "pie_chart",
  PieChartFilled: "pie_chart_filled",
  PieChartOutline: "pie_chart_outline",
  PieChartOutlined: "pie_chart_outlined",
  Pill: "pill",
  PillOff: "pill_off",
  Pin: "pin",
  PinDrop: "pin_drop",
  PinEnd: "pin_end",
  PinHistory: "pin_history",
  PinInvoke: "pin_invoke",
  PinRoad: "pin_road",
  PinRoad2: "pin_road_2",
  Pinboard: "pinboard",
  PinboardUnread: "pinboard_unread",
  Pinch: "pinch",
  PinchZoomIn: "pinch_zoom_in",
  PinchZoomOut: "pinch_zoom_out",
  Pip: "pip",
  PipExit: "pip_exit",
  PivotTableChart: "pivot_table_chart",
  Pix: "pix",
  Place: "place",
  PlaceItem: "place_item",
  Plagiarism: "plagiarism",
  PlaneContrails: "plane_contrails",
  Planet: "planet",
  PlannerBannerAdPt: "planner_banner_ad_pt",
  PlannerReview: "planner_review",
  PlayArrow: "play_arrow",
  PlayCircle: "play_circle",
  PlayCircleFill: "play_circle_fill",
  PlayCircleFilled: "play_circle_filled",
  PlayCircleOutline: "play_circle_outline",
  PlayDisabled: "play_disabled",
  PlayForWork: "play_for_work",
  PlayLesson: "play_lesson",
  PlayMusic: "play_music",
  PlayPause: "play_pause",
  PlayShapes: "play_shapes",
  Playground: "playground",
  Playground2: "playground_2",
  PlayingCards: "playing_cards",
  PlaylistAdd: "playlist_add",
  PlaylistAddCheck: "playlist_add_check",
  PlaylistAddCheckCircle: "playlist_add_check_circle",
  PlaylistAddCircle: "playlist_add_circle",
  PlaylistPlay: "playlist_play",
  PlaylistRemove: "playlist_remove",
  PlugConnect: "plug_connect",
  Plumbing: "plumbing",
  PlusOne: "plus_one",
  Podcasts: "podcasts",
  Podiatry: "podiatry",
  Podium: "podium",
  PointOfSale: "point_of_sale",
  PointScan: "point_scan",
  PokerChip: "poker_chip",
  Policy: "policy",
  PolicyAlert: "policy_alert",
  Poll: "poll",
  Polyline: "polyline",
  Polymer: "polymer",
  Pool: "pool",
  PortableWifiOff: "portable_wifi_off",
  Portrait: "portrait",
  PositionBottomLeft: "position_bottom_left",
  PositionBottomRight: "position_bottom_right",
  PositionTopRight: "position_top_right",
  Post: "post",
  PostAdd: "post_add",
  PottedPlant: "potted_plant",
  Power: "power",
  PowerInput: "power_input",
  PowerOff: "power_off",
  PowerRounded: "power_rounded",
  PowerSettingsCircle: "power_settings_circle",
  PowerSettingsNew: "power_settings_new",
  PrayerTimes: "prayer_times",
  PrecisionManufacturing: "precision_manufacturing",
  Pregnancy: "pregnancy",
  PregnantWoman: "pregnant_woman",
  Preliminary: "preliminary",
  Prescriptions: "prescriptions",
  PresentToAll: "present_to_all",
  Preview: "preview",
  PreviewOff: "preview_off",
  PriceChange: "price_change",
  PriceCheck: "price_check",
  Print: "print",
  PrintAdd: "print_add",
  PrintConnect: "print_connect",
  PrintDisabled: "print_disabled",
  PrintError: "print_error",
  PrintLock: "print_lock",
  Priority: "priority",
  PriorityHigh: "priority_high",
  Privacy: "privacy",
  PrivacyTip: "privacy_tip",
  PrivateConnectivity: "private_connectivity",
  Problem: "problem",
  Procedure: "procedure",
  ProcessChart: "process_chart",
  ProductionQuantityLimits: "production_quantity_limits",
  Productivity: "productivity",
  ProgressActivity: "progress_activity",
  PromptSuggestion: "prompt_suggestion",
  Propane: "propane",
  PropaneTank: "propane_tank",
  Psychiatry: "psychiatry",
  Psychology: "psychology",
  PsychologyAlt: "psychology_alt",
  Public: "public",
  PublicOff: "public_off",
  Publish: "publish",
  PublishedWithChanges: "published_with_changes",
  Pulmonology: "pulmonology",
  PulseAlert: "pulse_alert",
  PunchClock: "punch_clock",
  PushPin: "push_pin",
  QrCode: "qr_code",
  QrCode2: "qr_code_2",
  QrCode2Add: "qr_code_2_add",
  QrCodeScanner: "qr_code_scanner",
  QueryBuilder: "query_builder",
  QueryStats: "query_stats",
  QuestionAnswer: "question_answer",
  QuestionExchange: "question_exchange",
  QuestionMark: "question_mark",
  Queue: "queue",
  QueueMusic: "queue_music",
  QueuePlayNext: "queue_play_next",
  QuickContactsDialer: "quick_contacts_dialer",
  QuickContactsMail: "quick_contacts_mail",
  QuickPhrases: "quick_phrases",
  QuickReference: "quick_reference",
  QuickReferenceAll: "quick_reference_all",
  QuickReorder: "quick_reorder",
  Quickreply: "quickreply",
  QuietTime: "quiet_time",
  QuietTimeActive: "quiet_time_active",
  Quiz: "quiz",
  Quora: "quora",
  RMobiledata: "r_mobiledata",
  Radar: "radar",
  Radio: "radio",
  RadioButtonChecked: "radio_button_checked",
  RadioButtonOff: "radio_button_off",
  RadioButtonOn: "radio_button_on",
  RadioButtonPartial: "radio_button_partial",
  RadioButtonUnchecked: "radio_button_unchecked",
  Radiology: "radiology",
  RailwayAlert: "railway_alert",
  RailwayAlert2: "railway_alert_2",
  Rainy: "rainy",
  RainyHeavy: "rainy_heavy",
  RainyLight: "rainy_light",
  RainySnow: "rainy_snow",
  RamenDining: "ramen_dining",
  RampLeft: "ramp_left",
  RampRight: "ramp_right",
  RangeHood: "range_hood",
  RateReview: "rate_review",
  RateReviewRtl: "rate_review_rtl",
  Raven: "raven",
  RawOff: "raw_off",
  RawOn: "raw_on",
  ReadMore: "read_more",
  ReadinessScore: "readiness_score",
  RealEstateAgent: "real_estate_agent",
  RearCamera: "rear_camera",
  Rebase: "rebase",
  RebaseEdit: "rebase_edit",
  Receipt: "receipt",
  ReceiptLong: "receipt_long",
  ReceiptLongOff: "receipt_long_off",
  RecentActors: "recent_actors",
  RecentPatient: "recent_patient",
  Recenter: "recenter",
  Recommend: "recommend",
  RecordVoiceOver: "record_voice_over",
  Rectangle: "rectangle",
  RectangleAdd: "rectangle_add",
  Recycling: "recycling",
  Reddit: "reddit",
  Redeem: "redeem",
  Redo: "redo",
  ReduceCapacity: "reduce_capacity",
  Refresh: "refresh",
  RegularExpression: "regular_expression",
  Relax: "relax",
  ReleaseAlert: "release_alert",
  RememberMe: "remember_me",
  Reminder: "reminder",
  RemindersAlt: "reminders_alt",
  RemoteGen: "remote_gen",
  Remove: "remove",
  RemoveCircle: "remove_circle",
  RemoveCircleOutline: "remove_circle_outline",
  RemoveDone: "remove_done",
  RemoveFromQueue: "remove_from_queue",
  RemoveModerator: "remove_moderator",
  RemoveRedEye: "remove_red_eye",
  RemoveRoad: "remove_road",
  RemoveSelection: "remove_selection",
  RemoveShoppingCart: "remove_shopping_cart",
  ReopenWindow: "reopen_window",
  Reorder: "reorder",
  Repartition: "repartition",
  Repeat: "repeat",
  RepeatOn: "repeat_on",
  RepeatOne: "repeat_one",
  RepeatOneOn: "repeat_one_on",
  ReplaceAudio: "replace_audio",
  ReplaceImage: "replace_image",
  ReplaceVideo: "replace_video",
  Replay: "replay",
  Replay10: "replay_10",
  Replay30: "replay_30",
  Replay5: "replay_5",
  ReplayCircleFilled: "replay_circle_filled",
  Reply: "reply",
  ReplyAll: "reply_all",
  Report: "report",
  ReportGmailerrorred: "report_gmailerrorred",
  ReportOff: "report_off",
  ReportProblem: "report_problem",
  RequestPage: "request_page",
  RequestQuote: "request_quote",
  ResetBrightness: "reset_brightness",
  ResetColors: "reset_colors",
  ResetExposure: "reset_exposure",
  ResetFocus: "reset_focus",
  ResetImage: "reset_image",
  ResetIso: "reset_iso",
  ResetSettings: "reset_settings",
  ResetShadow: "reset_shadow",
  ResetShutterSpeed: "reset_shutter_speed",
  ResetTv: "reset_tv",
  ResetWhiteBalance: "reset_white_balance",
  ResetWrench: "reset_wrench",
  Resize: "resize",
  ResizeWindow: "resize_window",
  RespiratoryRate: "respiratory_rate",
  ResponsiveLayout: "responsive_layout",
  RestArea: "rest_area",
  RestartAlt: "restart_alt",
  Restaurant: "restaurant",
  RestaurantMenu: "restaurant_menu",
  Restore: "restore",
  RestoreFromTrash: "restore_from_trash",
  RestorePage: "restore_page",
  Resume: "resume",
  Reviews: "reviews",
  RewardedAds: "rewarded_ads",
  Rheumatology: "rheumatology",
  RibCage: "rib_cage",
  RiceBowl: "rice_bowl",
  RightClick: "right_click",
  RightPanelClose: "right_panel_close",
  RightPanelOpen: "right_panel_open",
  RingVolume: "ring_volume",
  RingVolumeFilled: "ring_volume_filled",
  Ripples: "ripples",
  Road: "road",
  Robot: "robot",
  Robot2: "robot_2",
  Rocket: "rocket",
  RocketLaunch: "rocket_launch",
  RollerShades: "roller_shades",
  RollerShadesClosed: "roller_shades_closed",
  RollerSkating: "roller_skating",
  Roofing: "roofing",
  Room: "room",
  RoomPreferences: "room_preferences",
  RoomService: "room_service",
  Rotate90DegreesCcw: "rotate_90_degrees_ccw",
  Rotate90DegreesCw: "rotate_90_degrees_cw",
  RotateAuto: "rotate_auto",
  RotateLeft: "rotate_left",
  RotateRight: "rotate_right",
  RoundaboutLeft: "roundabout_left",
  RoundaboutRight: "roundabout_right",
  RoundedCorner: "rounded_corner",
  Route: "route",
  Router: "router",
  RouterOff: "router_off",
  Routine: "routine",
  Rowing: "rowing",
  RssFeed: "rss_feed",
  Rsvp: "rsvp",
  Rtt: "rtt",
  Rubric: "rubric",
  Rule: "rule",
  RuleFolder: "rule_folder",
  RuleSettings: "rule_settings",
  RunCircle: "run_circle",
  RunningWithErrors: "running_with_errors",
  RvHookup: "rv_hookup",
  SafetyCheck: "safety_check",
  SafetyCheckOff: "safety_check_off",
  SafetyDivider: "safety_divider",
  Sailing: "sailing",
  Salinity: "salinity",
  Sanitizer: "sanitizer",
  Satellite: "satellite",
  SatelliteAlt: "satellite_alt",
  Sauna: "sauna",
  Save: "save",
  SaveAlt: "save_alt",
  SaveAs: "save_as",
  SaveClock: "save_clock",
  SavedSearch: "saved_search",
  Savings: "savings",
  Scale: "scale",
  Scan: "scan",
  ScanDelete: "scan_delete",
  Scanner: "scanner",
  ScatterPlot: "scatter_plot",
  Scene: "scene",
  Schedule: "schedule",
  ScheduleSend: "schedule_send",
  Schema: "schema",
  School: "school",
  Science: "science",
  ScienceOff: "science_off",
  Scooter: "scooter",
  Score: "score",
  Scoreboard: "scoreboard",
  ScreenLockLandscape: "screen_lock_landscape",
  ScreenLockPortrait: "screen_lock_portrait",
  ScreenLockRotation: "screen_lock_rotation",
  ScreenRecord: "screen_record",
  ScreenRotation: "screen_rotation",
  ScreenRotationAlt: "screen_rotation_alt",
  ScreenRotationUp: "screen_rotation_up",
  ScreenSearchDesktop: "screen_search_desktop",
  ScreenShare: "screen_share",
  Screenshot: "screenshot",
  ScreenshotFrame: "screenshot_frame",
  ScreenshotFrame2: "screenshot_frame_2",
  ScreenshotKeyboard: "screenshot_keyboard",
  ScreenshotMonitor: "screenshot_monitor",
  ScreenshotRegion: "screenshot_region",
  ScreenshotTablet: "screenshot_tablet",
  Script: "script",
  ScrollableHeader: "scrollable_header",
  ScubaDiving: "scuba_diving",
  Sd: "sd",
  SdCard: "sd_card",
  SdCardAlert: "sd_card_alert",
  SdStorage: "sd_storage",
  Sdk: "sdk",
  Search: "search",
  SearchActivity: "search_activity",
  SearchCheck: "search_check",
  SearchCheck2: "search_check_2",
  SearchGear: "search_gear",
  SearchHandsFree: "search_hands_free",
  SearchInsights: "search_insights",
  SearchOff: "search_off",
  SeatCoolLeft: "seat_cool_left",
  SeatCoolRight: "seat_cool_right",
  SeatHeatLeft: "seat_heat_left",
  SeatHeatRight: "seat_heat_right",
  SeatRead: "seat_read",
  SeatVentLeft: "seat_vent_left",
  SeatVentRight: "seat_vent_right",
  SeatWindow: "seat_window",
  Security: "security",
  SecurityKey: "security_key",
  SecurityUpdate: "security_update",
  SecurityUpdateGood: "security_update_good",
  SecurityUpdateWarning: "security_update_warning",
  Segment: "segment",
  Select: "select",
  SelectAll: "select_all",
  SelectCheckBox: "select_check_box",
  SelectToSpeak: "select_to_speak",
  SelectWindow: "select_window",
  SelectWindow2: "select_window_2",
  SelectWindowOff: "select_window_off",
  SelfCare: "self_care",
  SelfImprovement: "self_improvement",
  Sell: "sell",
  SellCloud: "sell_cloud",
  Send: "send",
  SendAndArchive: "send_and_archive",
  SendMoney: "send_money",
  SendTimeExtension: "send_time_extension",
  SendToMobile: "send_to_mobile",
  SensorDoor: "sensor_door",
  SensorOccupied: "sensor_occupied",
  SensorWindow: "sensor_window",
  Sensors: "sensors",
  SensorsKrx: "sensors_krx",
  SensorsKrxOff: "sensors_krx_off",
  SensorsOff: "sensors_off",
  SentimentCalm: "sentiment_calm",
  SentimentContent: "sentiment_content",
  SentimentDissatisfied: "sentiment_dissatisfied",
  SentimentExcited: "sentiment_excited",
  SentimentExtremelyDissatisfied: "sentiment_extremely_dissatisfied",
  SentimentFrustrated: "sentiment_frustrated",
  SentimentNeutral: "sentiment_neutral",
  SentimentSad: "sentiment_sad",
  SentimentSatisfied: "sentiment_satisfied",
  SentimentSatisfiedAlt: "sentiment_satisfied_alt",
  SentimentStressed: "sentiment_stressed",
  SentimentVeryDissatisfied: "sentiment_very_dissatisfied",
  SentimentVerySatisfied: "sentiment_very_satisfied",
  SentimentWorried: "sentiment_worried",
  Serif: "serif",
  ServerPerson: "server_person",
  ServiceToolbox: "service_toolbox",
  SetMeal: "set_meal",
  Settings: "settings",
  SettingsAccessibility: "settings_accessibility",
  SettingsAccountBox: "settings_account_box",
  SettingsAlert: "settings_alert",
  SettingsApplications: "settings_applications",
  SettingsBRoll: "settings_b_roll",
  SettingsBackupRestore: "settings_backup_restore",
  SettingsBluetooth: "settings_bluetooth",
  SettingsBrightness: "settings_brightness",
  SettingsCell: "settings_cell",
  SettingsCinematicBlur: "settings_cinematic_blur",
  SettingsDisplay: "settings_display",
  SettingsEthernet: "settings_ethernet",
  SettingsHeart: "settings_heart",
  SettingsInputAntenna: "settings_input_antenna",
  SettingsInputComponent: "settings_input_component",
  SettingsInputComposite: "settings_input_composite",
  SettingsInputHdmi: "settings_input_hdmi",
  SettingsInputSvideo: "settings_input_svideo",
  SettingsMotionMode: "settings_motion_mode",
  SettingsNightSight: "settings_night_sight",
  SettingsOverscan: "settings_overscan",
  SettingsPanorama: "settings_panorama",
  SettingsPhone: "settings_phone",
  SettingsPhotoCamera: "settings_photo_camera",
  SettingsPower: "settings_power",
  SettingsRemote: "settings_remote",
  SettingsScreen: "settings_screen",
  SettingsSeating: "settings_seating",
  SettingsSlowMotion: "settings_slow_motion",
  SettingsSuggest: "settings_suggest",
  SettingsSystemDaydream: "settings_system_daydream",
  SettingsTimelapse: "settings_timelapse",
  SettingsVideoCamera: "settings_video_camera",
  SettingsVoice: "settings_voice",
  SettopComponent: "settop_component",
  SevereCold: "severe_cold",
  Shades: "shades",
  ShadesClosed: "shades_closed",
  Shadow: "shadow",
  ShadowAdd: "shadow_add",
  ShadowMinus: "shadow_minus",
  ShapeLine: "shape_line",
  ShapeRecognition: "shape_recognition",
  Shapes: "shapes",
  Share: "share",
  ShareArrivalTime: "share_arrival_time",
  ShareEta: "share_eta",
  ShareLocation: "share_location",
  ShareOff: "share_off",
  ShareReviews: "share_reviews",
  ShareWindows: "share_windows",
  ShavedIce: "shaved_ice",
  SheetsRtl: "sheets_rtl",
  ShelfAutoHide: "shelf_auto_hide",
  ShelfPosition: "shelf_position",
  Shelves: "shelves",
  Shield: "shield",
  ShieldCard: "shield_card",
  ShieldLock: "shield_lock",
  ShieldLocked: "shield_locked",
  ShieldMoon: "shield_moon",
  ShieldPerson: "shield_person",
  ShieldQuestion: "shield_question",
  ShieldRadar: "shield_radar",
  ShieldToggle: "shield_toggle",
  ShieldWatch: "shield_watch",
  ShieldWithHeart: "shield_with_heart",
  ShieldWithHouse: "shield_with_house",
  Shift: "shift",
  ShiftLock: "shift_lock",
  ShiftLockOff: "shift_lock_off",
  ShoeCleats: "shoe_cleats",
  Shop: "shop",
  Shop2: "shop_2",
  ShopTwo: "shop_two",
  Shopify: "shopify",
  ShoppingBag: "shopping_bag",
  ShoppingBagSpeed: "shopping_bag_speed",
  ShoppingBasket: "shopping_basket",
  ShoppingCart: "shopping_cart",
  ShoppingCartCheckout: "shopping_cart_checkout",
  ShoppingCartOff: "shopping_cart_off",
  Shoppingmode: "shoppingmode",
  ShortStay: "short_stay",
  ShortText: "short_text",
  Shortcut: "shortcut",
  ShowChart: "show_chart",
  Shower: "shower",
  Shuffle: "shuffle",
  ShuffleOn: "shuffle_on",
  ShutterSpeed: "shutter_speed",
  ShutterSpeedAdd: "shutter_speed_add",
  ShutterSpeedMinus: "shutter_speed_minus",
  Sick: "sick",
  SideNavigation: "side_navigation",
  SignLanguage: "sign_language",
  SignLanguage2: "sign_language_2",
  SignLanguageOff: "sign_language_off",
  SignalCellular0Bar: "signal_cellular_0_bar",
  SignalCellular1Bar: "signal_cellular_1_bar",
  SignalCellular2Bar: "signal_cellular_2_bar",
  SignalCellular3Bar: "signal_cellular_3_bar",
  SignalCellular4Bar: "signal_cellular_4_bar",
  SignalCellularAdd: "signal_cellular_add",
  SignalCellularAlt: "signal_cellular_alt",
  SignalCellularAlt1Bar: "signal_cellular_alt_1_bar",
  SignalCellularAlt2Bar: "signal_cellular_alt_2_bar",
  SignalCellularAltOff: "signal_cellular_alt_off",
  SignalCellularConnectedNoInternet0Bar: "signal_cellular_connected_no_internet_0_bar",
  SignalCellularConnectedNoInternet4Bar: "signal_cellular_connected_no_internet_4_bar",
  SignalCellularNoSim: "signal_cellular_no_sim",
  SignalCellularNodata: "signal_cellular_nodata",
  SignalCellularNull: "signal_cellular_null",
  SignalCellularOff: "signal_cellular_off",
  SignalCellularPause: "signal_cellular_pause",
  SignalDisconnected: "signal_disconnected",
  SignalWifi0Bar: "signal_wifi_0_bar",
  SignalWifi4Bar: "signal_wifi_4_bar",
  SignalWifi4BarLock: "signal_wifi_4_bar_lock",
  SignalWifiBad: "signal_wifi_bad",
  SignalWifiConnectedNoInternet4: "signal_wifi_connected_no_internet_4",
  SignalWifiOff: "signal_wifi_off",
  SignalWifiStatusbar4Bar: "signal_wifi_statusbar_4_bar",
  SignalWifiStatusbarConnectedNoInternet4: "signal_wifi_statusbar_connected_no_internet_4",
  SignalWifiStatusbarNotConnected: "signal_wifi_statusbar_not_connected",
  SignalWifiStatusbarNull: "signal_wifi_statusbar_null",
  Signature: "signature",
  Signpost: "signpost",
  SimCard: "sim_card",
  SimCardAlert: "sim_card_alert",
  SimCardDownload: "sim_card_download",
  SimCardLock: "sim_card_lock",
  Simulation: "simulation",
  SingleArrow: "single_arrow",
  SingleBed: "single_bed",
  Sip: "sip",
  Siren: "siren",
  SirenCheck: "siren_check",
  SirenOpen: "siren_open",
  SirenQuestion: "siren_question",
  Skateboarding: "skateboarding",
  Skeleton: "skeleton",
  Skillet: "skillet",
  SkilletCooktop: "skillet_cooktop",
  SkipNext: "skip_next",
  SkipPrevious: "skip_previous",
  Skull: "skull",
  SkullList: "skull_list",
  SlabSerif: "slab_serif",
  Sledding: "sledding",
  Sleep: "sleep",
  SleepScore: "sleep_score",
  SlideLibrary: "slide_library",
  Sliders: "sliders",
  Slideshow: "slideshow",
  SlowMotionVideo: "slow_motion_video",
  SmartButton: "smart_button",
  SmartCardReader: "smart_card_reader",
  SmartCardReaderOff: "smart_card_reader_off",
  SmartDisplay: "smart_display",
  SmartOutlet: "smart_outlet",
  SmartScreen: "smart_screen",
  SmartToy: "smart_toy",
  Smartphone: "smartphone",
  SmartphoneCamera: "smartphone_camera",
  SmbShare: "smb_share",
  SmokeFree: "smoke_free",
  SmokingRooms: "smoking_rooms",
  Sms: "sms",
  SmsFailed: "sms_failed",
  Snail: "snail",
  Snapchat: "snapchat",
  SnippetFolder: "snippet_folder",
  Snooze: "snooze",
  Snowboarding: "snowboarding",
  Snowflake: "snowflake",
  Snowing: "snowing",
  SnowingHeavy: "snowing_heavy",
  Snowmobile: "snowmobile",
  Snowshoeing: "snowshoeing",
  Soap: "soap",
  Soba: "soba",
  SocialDistance: "social_distance",
  SocialLeaderboard: "social_leaderboard",
  SolarPower: "solar_power",
  SoloDining: "solo_dining",
  Sort: "sort",
  SortByAlpha: "sort_by_alpha",
  Sos: "sos",
  SoundDetectionDogBarking: "sound_detection_dog_barking",
  SoundDetectionGlassBreak: "sound_detection_glass_break",
  SoundDetectionLoudSound: "sound_detection_loud_sound",
  SoundSampler: "sound_sampler",
  Soundbar: "soundbar",
  SoupKitchen: "soup_kitchen",
  Source: "source",
  SourceEnvironment: "source_environment",
  SourceNotes: "source_notes",
  South: "south",
  SouthAmerica: "south_america",
  SouthEast: "south_east",
  SouthWest: "south_west",
  Spa: "spa",
  SpaceBar: "space_bar",
  SpaceDashboard: "space_dashboard",
  SpaceDashboard2: "space_dashboard_2",
  SpatialAudio: "spatial_audio",
  SpatialAudioOff: "spatial_audio_off",
  SpatialGallery: "spatial_gallery",
  SpatialSpeaker: "spatial_speaker",
  SpatialTracking: "spatial_tracking",
  Speaker: "speaker",
  Speaker2: "speaker_2",
  Speaker3: "speaker_3",
  SpeakerGroup: "speaker_group",
  SpeakerNotes: "speaker_notes",
  SpeakerNotesOff: "speaker_notes_off",
  SpeakerPhone: "speaker_phone",
  SpecialCharacter: "special_character",
  SpecificGravity: "specific_gravity",
  SpeechToText: "speech_to_text",
  SpeechToText2: "speech_to_text_2",
  Speed: "speed",
  Speed025: "speed_0_25",
  Speed02x: "speed_0_2x",
  Speed05: "speed_0_5",
  Speed05x: "speed_0_5x",
  Speed075: "speed_0_75",
  Speed07x: "speed_0_7x",
  Speed12: "speed_1_2",
  Speed125: "speed_1_25",
  Speed12x: "speed_1_2x",
  Speed15: "speed_1_5",
  Speed15x: "speed_1_5x",
  Speed175: "speed_1_75",
  Speed17x: "speed_1_7x",
  Speed2: "speed_2",
  Speed2x: "speed_2x",
  Speed3: "speed_3",
  Speed4: "speed_4",
  SpeedCamera: "speed_camera",
  Spellcheck: "spellcheck",
  SplitScene: "split_scene",
  SplitScene2: "split_scene_2",
  SplitSceneDown: "split_scene_down",
  SplitSceneLeft: "split_scene_left",
  SplitSceneRight: "split_scene_right",
  SplitSceneUp: "split_scene_up",
  Splitscreen: "splitscreen",
  SplitscreenAdd: "splitscreen_add",
  SplitscreenBottom: "splitscreen_bottom",
  SplitscreenLandscape: "splitscreen_landscape",
  SplitscreenLandscapeAdd: "splitscreen_landscape_add",
  SplitscreenLeft: "splitscreen_left",
  SplitscreenPortrait: "splitscreen_portrait",
  SplitscreenRight: "splitscreen_right",
  SplitscreenTop: "splitscreen_top",
  SplitscreenVerticalAdd: "splitscreen_vertical_add",
  Spo2: "spo2",
  Spoke: "spoke",
  Sports: "sports",
  SportsAndOutdoors: "sports_and_outdoors",
  SportsBar: "sports_bar",
  SportsBaseball: "sports_baseball",
  SportsBasketball: "sports_basketball",
  SportsCricket: "sports_cricket",
  SportsEsports: "sports_esports",
  SportsFootball: "sports_football",
  SportsGolf: "sports_golf",
  SportsGymnastics: "sports_gymnastics",
  SportsHandball: "sports_handball",
  SportsHockey: "sports_hockey",
  SportsKabaddi: "sports_kabaddi",
  SportsMartialArts: "sports_martial_arts",
  SportsMma: "sports_mma",
  SportsMotorsports: "sports_motorsports",
  SportsRugby: "sports_rugby",
  SportsScore: "sports_score",
  SportsSoccer: "sports_soccer",
  SportsTennis: "sports_tennis",
  SportsVolleyball: "sports_volleyball",
  Sprinkler: "sprinkler",
  Sprint: "sprint",
  Sql: "sql",
  Square: "square",
  SquareCircle: "square_circle",
  SquareDot: "square_dot",
  SquareFoot: "square_foot",
  SsidChart: "ssid_chart",
  Stack: "stack",
  StackGroup: "stack_group",
  StackHexagon: "stack_hexagon",
  StackOff: "stack_off",
  StackStar: "stack_star",
  StackedBarChart: "stacked_bar_chart",
  StackedEmail: "stacked_email",
  StackedInbox: "stacked_inbox",
  StackedLineChart: "stacked_line_chart",
  Stacks: "stacks",
  StadiaController: "stadia_controller",
  Stadium: "stadium",
  Stairs: "stairs",
  Stairs2: "stairs_2",
  Star: "star",
  StarBorder: "star_border",
  StarBorderPurple500: "star_border_purple500",
  StarHalf: "star_half",
  StarOutline: "star_outline",
  StarPurple500: "star_purple500",
  StarRate: "star_rate",
  StarRateHalf: "star_rate_half",
  StarShine: "star_shine",
  Stars: "stars",
  Stars2: "stars_2",
  Start: "start",
  Stat0: "stat_0",
  Stat1: "stat_1",
  Stat2: "stat_2",
  Stat3: "stat_3",
  StatMinus1: "stat_minus_1",
  StatMinus2: "stat_minus_2",
  StatMinus3: "stat_minus_3",
  StayCurrentLandscape: "stay_current_landscape",
  StayCurrentPortrait: "stay_current_portrait",
  StayPrimaryLandscape: "stay_primary_landscape",
  StayPrimaryPortrait: "stay_primary_portrait",
  SteeringWheelCool: "steering_wheel_cool",
  SteeringWheelHeat: "steering_wheel_heat",
  Step: "step",
  StepInto: "step_into",
  StepOut: "step_out",
  StepOver: "step_over",
  Steppers: "steppers",
  Steps: "steps",
  Stethoscope: "stethoscope",
  StethoscopeArrow: "stethoscope_arrow",
  StethoscopeCheck: "stethoscope_check",
  Sticker: "sticker",
  StickerAdd: "sticker_add",
  StickyNote: "sticky_note",
  StickyNote2: "sticky_note_2",
  StockMedia: "stock_media",
  Stockpot: "stockpot",
  Stop: "stop",
  StopCircle: "stop_circle",
  StopScreenShare: "stop_screen_share",
  Storage: "storage",
  Store: "store",
  StoreMallDirectory: "store_mall_directory",
  Storefront: "storefront",
  Storm: "storm",
  Straight: "straight",
  Straighten: "straighten",
  Strategy: "strategy",
  Stream: "stream",
  StreamApps: "stream_apps",
  Streetview: "streetview",
  StressManagement: "stress_management",
  StrikethroughS: "strikethrough_s",
  StrokeFull: "stroke_full",
  StrokePartial: "stroke_partial",
  Stroller: "stroller",
  Style: "style",
  Styler: "styler",
  Stylus: "stylus",
  StylusBrush: "stylus_brush",
  StylusFountainPen: "stylus_fountain_pen",
  StylusHighlighter: "stylus_highlighter",
  StylusLaserPointer: "stylus_laser_pointer",
  StylusNote: "stylus_note",
  StylusPen: "stylus_pen",
  StylusPencil: "stylus_pencil",
  SubdirectoryArrowLeft: "subdirectory_arrow_left",
  SubdirectoryArrowRight: "subdirectory_arrow_right",
  Subheader: "subheader",
  Subject: "subject",
  Subscript: "subscript",
  Subscriptions: "subscriptions",
  Subtitles: "subtitles",
  SubtitlesGear: "subtitles_gear",
  SubtitlesOff: "subtitles_off",
  Subway: "subway",
  SubwayWalk: "subway_walk",
  Subwoofer: "subwoofer",
  Summarize: "summarize",
  Sunny: "sunny",
  SunnySnowing: "sunny_snowing",
  Superscript: "superscript",
  SupervisedUserCircle: "supervised_user_circle",
  SupervisedUserCircleOff: "supervised_user_circle_off",
  SupervisorAccount: "supervisor_account",
  Support: "support",
  SupportAgent: "support_agent",
  Surfing: "surfing",
  Surgical: "surgical",
  SurroundSound: "surround_sound",
  SwapCalls: "swap_calls",
  SwapDrivingApps: "swap_driving_apps",
  SwapDrivingAppsWheel: "swap_driving_apps_wheel",
  SwapHoriz: "swap_horiz",
  SwapHorizontalCircle: "swap_horizontal_circle",
  SwapVert: "swap_vert",
  SwapVertCircle: "swap_vert_circle",
  SwapVerticalCircle: "swap_vertical_circle",
  Sweep: "sweep",
  Swipe: "swipe",
  SwipeDown: "swipe_down",
  SwipeDownAlt: "swipe_down_alt",
  SwipeLeft: "swipe_left",
  SwipeLeft2: "swipe_left_2",
  SwipeLeftAlt: "swipe_left_alt",
  SwipeRight: "swipe_right",
  SwipeRight2: "swipe_right_2",
  SwipeRightAlt: "swipe_right_alt",
  SwipeUp: "swipe_up",
  SwipeUpAlt: "swipe_up_alt",
  SwipeVertical: "swipe_vertical",
  Switch: "switch",
  SwitchAccess: "switch_access",
  SwitchAccess2: "switch_access_2",
  SwitchAccess3: "switch_access_3",
  SwitchAccessShortcut: "switch_access_shortcut",
  SwitchAccessShortcutAdd: "switch_access_shortcut_add",
  SwitchAccount: "switch_account",
  SwitchCamera: "switch_camera",
  SwitchLeft: "switch_left",
  SwitchOff: "switch_off",
  SwitchRight: "switch_right",
  SwitchVideo: "switch_video",
  Switches: "switches",
  SwordRose: "sword_rose",
  Swords: "swords",
  Symptoms: "symptoms",
  Synagogue: "synagogue",
  Sync: "sync",
  SyncAlt: "sync_alt",
  SyncArrowDown: "sync_arrow_down",
  SyncArrowUp: "sync_arrow_up",
  SyncDesktop: "sync_desktop",
  SyncDisabled: "sync_disabled",
  SyncLock: "sync_lock",
  SyncProblem: "sync_problem",
  SyncSavedLocally: "sync_saved_locally",
  SyncSavedLocallyOff: "sync_saved_locally_off",
  Syringe: "syringe",
  SystemSecurityUpdate: "system_security_update",
  SystemSecurityUpdateGood: "system_security_update_good",
  SystemSecurityUpdateWarning: "system_security_update_warning",
  SystemUpdate: "system_update",
  SystemUpdateAlt: "system_update_alt",
  SystemUpdateTv: "system_update_tv",
  Tab: "tab",
  TabClose: "tab_close",
  TabCloseInactive: "tab_close_inactive",
  TabCloseRight: "tab_close_right",
  TabDuplicate: "tab_duplicate",
  TabGroup: "tab_group",
  TabInactive: "tab_inactive",
  TabMove: "tab_move",
  TabNewRight: "tab_new_right",
  TabRecent: "tab_recent",
  TabSearch: "tab_search",
  TabUnselected: "tab_unselected",
  Table: "table",
  TableBar: "table_bar",
  TableChart: "table_chart",
  TableChartView: "table_chart_view",
  TableConvert: "table_convert",
  TableEdit: "table_edit",
  TableEye: "table_eye",
  TableLamp: "table_lamp",
  TableLarge: "table_large",
  TableRestaurant: "table_restaurant",
  TableRows: "table_rows",
  TableRowsNarrow: "table_rows_narrow",
  TableSign: "table_sign",
  TableView: "table_view",
  Tablet: "tablet",
  TabletAndroid: "tablet_android",
  TabletCamera: "tablet_camera",
  TabletMac: "tablet_mac",
  Tabs: "tabs",
  Tactic: "tactic",
  Tag: "tag",
  TagFaces: "tag_faces",
  TakeoutDining: "takeout_dining",
  TakeoutDining2: "takeout_dining_2",
  TamperDetectionOff: "tamper_detection_off",
  TamperDetectionOn: "tamper_detection_on",
  TapAndPlay: "tap_and_play",
  Tapas: "tapas",
  Target: "target",
  TargetCheck: "target_check",
  Task: "task",
  TaskAlt: "task_alt",
  TatamiSeat: "tatami_seat",
  Taunt: "taunt",
  TaxiAlert: "taxi_alert",
  TeamDashboard: "team_dashboard",
  Telegram: "telegram",
  TempPreferencesCustom: "temp_preferences_custom",
  TempPreferencesEco: "temp_preferences_eco",
  TempleBuddhist: "temple_buddhist",
  TempleHindu: "temple_hindu",
  Tenancy: "tenancy",
  Terminal: "terminal",
  Terminal2: "terminal_2",
  TerminalAdd: "terminal_add",
  Terrain: "terrain",
  TextAd: "text_ad",
  TextAdOff: "text_ad_off",
  TextCompare: "text_compare",
  TextDecrease: "text_decrease",
  TextFields: "text_fields",
  TextFieldsAlt: "text_fields_alt",
  TextFormat: "text_format",
  TextIncrease: "text_increase",
  TextRotateUp: "text_rotate_up",
  TextRotateVertical: "text_rotate_vertical",
  TextRotationAngledown: "text_rotation_angledown",
  TextRotationAngleup: "text_rotation_angleup",
  TextRotationDown: "text_rotation_down",
  TextRotationNone: "text_rotation_none",
  TextSelectEnd: "text_select_end",
  TextSelectJumpToBeginning: "text_select_jump_to_beginning",
  TextSelectJumpToEnd: "text_select_jump_to_end",
  TextSelectMoveBackCharacter: "text_select_move_back_character",
  TextSelectMoveBackWord: "text_select_move_back_word",
  TextSelectMoveDown: "text_select_move_down",
  TextSelectMoveForwardCharacter: "text_select_move_forward_character",
  TextSelectMoveForwardWord: "text_select_move_forward_word",
  TextSelectMoveUp: "text_select_move_up",
  TextSelectStart: "text_select_start",
  TextSnippet: "text_snippet",
  TextToSpeech: "text_to_speech",
  TextUp: "text_up",
  Textsms: "textsms",
  Texture: "texture",
  TextureAdd: "texture_add",
  TextureMinus: "texture_minus",
  TheaterComedy: "theater_comedy",
  Theaters: "theaters",
  Thermometer: "thermometer",
  ThermometerAdd: "thermometer_add",
  ThermometerAlert: "thermometer_alert",
  ThermometerGain: "thermometer_gain",
  ThermometerLoss: "thermometer_loss",
  ThermometerMinus: "thermometer_minus",
  Thermostat: "thermostat",
  ThermostatArrowDown: "thermostat_arrow_down",
  ThermostatArrowUp: "thermostat_arrow_up",
  ThermostatAuto: "thermostat_auto",
  ThermostatCarbon: "thermostat_carbon",
  ThingsToDo: "things_to_do",
  ThreadUnread: "thread_unread",
  ThreatIntelligence: "threat_intelligence",
  ThumbDown: "thumb_down",
  ThumbDownAlt: "thumb_down_alt",
  ThumbDownFilled: "thumb_down_filled",
  ThumbDownOff: "thumb_down_off",
  ThumbDownOffAlt: "thumb_down_off_alt",
  ThumbUp: "thumb_up",
  ThumbUpAlt: "thumb_up_alt",
  ThumbUpFilled: "thumb_up_filled",
  ThumbUpOff: "thumb_up_off",
  ThumbUpOffAlt: "thumb_up_off_alt",
  ThumbnailBar: "thumbnail_bar",
  ThumbsUpDouble: "thumbs_up_double",
  ThumbsUpDown: "thumbs_up_down",
  Thunderstorm: "thunderstorm",
  Tibia: "tibia",
  TibiaAlt: "tibia_alt",
  Tiktok: "tiktok",
  TileLarge: "tile_large",
  TileMedium: "tile_medium",
  TileSmall: "tile_small",
  TiltArrowDown: "tilt_arrow_down",
  TiltArrowUp: "tilt_arrow_up",
  TimeAuto: "time_auto",
  TimeToLeave: "time_to_leave",
  Timelapse: "timelapse",
  Timeline: "timeline",
  Timer: "timer",
  Timer1: "timer_1",
  Timer10: "timer_10",
  Timer10Alt1: "timer_10_alt_1",
  Timer10Select: "timer_10_select",
  Timer2: "timer_2",
  Timer3: "timer_3",
  Timer3Alt1: "timer_3_alt_1",
  Timer3Select: "timer_3_select",
  Timer5: "timer_5",
  Timer5Shutter: "timer_5_shutter",
  TimerArrowDown: "timer_arrow_down",
  TimerArrowUp: "timer_arrow_up",
  TimerOff: "timer_off",
  TimerPause: "timer_pause",
  TimerPlay: "timer_play",
  TipsAndUpdates: "tips_and_updates",
  TireRepair: "tire_repair",
  Title: "title",
  Titlecase: "titlecase",
  Toast: "toast",
  Toc: "toc",
  Today: "today",
  ToggleOff: "toggle_off",
  ToggleOn: "toggle_on",
  Token: "token",
  Toll: "toll",
  Tonality: "tonality",
  Tonality2: "tonality_2",
  Toolbar: "toolbar",
  ToolsFlatHead: "tools_flat_head",
  ToolsInstallationKit: "tools_installation_kit",
  ToolsLadder: "tools_ladder",
  ToolsLevel: "tools_level",
  ToolsPhillips: "tools_phillips",
  ToolsPliersWireStripper: "tools_pliers_wire_stripper",
  ToolsPowerDrill: "tools_power_drill",
  ToolsWrench: "tools_wrench",
  Tooltip: "tooltip",
  Tooltip2: "tooltip_2",
  TopPanelClose: "top_panel_close",
  TopPanelOpen: "top_panel_open",
  Topic: "topic",
  Tornado: "tornado",
  TotalDissolvedSolids: "total_dissolved_solids",
  TouchApp: "touch_app",
  TouchDouble: "touch_double",
  TouchDouble2: "touch_double_2",
  TouchLong: "touch_long",
  TouchTriple: "touch_triple",
  TouchpadMouse: "touchpad_mouse",
  TouchpadMouseOff: "touchpad_mouse_off",
  Tour: "tour",
  Toys: "toys",
  ToysAndGames: "toys_and_games",
  ToysFan: "toys_fan",
  TrackChanges: "track_changes",
  TrackpadInput: "trackpad_input",
  TrackpadInput2: "trackpad_input_2",
  TrackpadInput3: "trackpad_input_3",
  Traffic: "traffic",
  TrafficJam: "traffic_jam",
  TrailLength: "trail_length",
  TrailLengthMedium: "trail_length_medium",
  TrailLengthShort: "trail_length_short",
  Train: "train",
  Tram: "tram",
  Transcribe: "transcribe",
  TransferWithinAStation: "transfer_within_a_station",
  Transform: "transform",
  Transgender: "transgender",
  TransitEnterexit: "transit_enterexit",
  TransitTicket: "transit_ticket",
  TransitionChop: "transition_chop",
  TransitionDissolve: "transition_dissolve",
  TransitionFade: "transition_fade",
  TransitionPush: "transition_push",
  TransitionSlide: "transition_slide",
  Translate: "translate",
  TranslateIndic: "translate_indic",
  Transportation: "transportation",
  Travel: "travel",
  TravelExplore: "travel_explore",
  TravelLuggageAndBags: "travel_luggage_and_bags",
  TrendingDown: "trending_down",
  TrendingFlat: "trending_flat",
  TrendingNeutral: "trending_neutral",
  TrendingUp: "trending_up",
  TriangleCircle: "triangle_circle",
  Trip: "trip",
  TripOrigin: "trip_origin",
  Trolley: "trolley",
  TrolleyCableCar: "trolley_cable_car",
  Trophy: "trophy",
  Troubleshoot: "troubleshoot",
  Try: "try",
  Tsunami: "tsunami",
  Tsv: "tsv",
  Tty: "tty",
  Tune: "tune",
  Tungsten: "tungsten",
  TurnLeft: "turn_left",
  TurnRight: "turn_right",
  TurnSharpLeft: "turn_sharp_left",
  TurnSharpRight: "turn_sharp_right",
  TurnSlightLeft: "turn_slight_left",
  TurnSlightRight: "turn_slight_right",
  TurnedIn: "turned_in",
  TurnedInNot: "turned_in_not",
  Tv: "tv",
  TvDisplays: "tv_displays",
  TvGen: "tv_gen",
  TvGuide: "tv_guide",
  TvNext: "tv_next",
  TvOff: "tv_off",
  TvOptionsEditChannels: "tv_options_edit_channels",
  TvOptionsInputSettings: "tv_options_input_settings",
  TvRemote: "tv_remote",
  TvSignin: "tv_signin",
  TvWithAssistant: "tv_with_assistant",
  TwoPager: "two_pager",
  TwoPagerStore: "two_pager_store",
  TwoWheeler: "two_wheeler",
  TypeSpecimen: "type_specimen",
  UTurnLeft: "u_turn_left",
  UTurnRight: "u_turn_right",
  Udon: "udon",
  UlnaRadius: "ulna_radius",
  UlnaRadiusAlt: "ulna_radius_alt",
  Umbrella: "umbrella",
  Unarchive: "unarchive",
  Undereye: "undereye",
  Undo: "undo",
  UnfoldLess: "unfold_less",
  UnfoldLessDouble: "unfold_less_double",
  UnfoldMore: "unfold_more",
  UnfoldMoreDouble: "unfold_more_double",
  Ungroup: "ungroup",
  UniversalCurrency: "universal_currency",
  UniversalCurrencyAlt: "universal_currency_alt",
  UniversalLocal: "universal_local",
  Unknown2: "unknown_2",
  Unknown5: "unknown_5",
  Unknown7: "unknown_7",
  UnknownDocument: "unknown_document",
  UnknownMed: "unknown_med",
  Unlicense: "unlicense",
  UnpavedRoad: "unpaved_road",
  Unpin: "unpin",
  Unpublished: "unpublished",
  Unsubscribe: "unsubscribe",
  Upcoming: "upcoming",
  Update: "update",
  UpdateDisabled: "update_disabled",
  Upgrade: "upgrade",
  UpiPay: "upi_pay",
  Upload: "upload",
  Upload2: "upload_2",
  UploadFile: "upload_file",
  Uppercase: "uppercase",
  Urology: "urology",
  Usb: "usb",
  UsbOff: "usb_off",
  UserAttributes: "user_attributes",
  Vaccines: "vaccines",
  Vacuum: "vacuum",
  Vacuum2: "vacuum_2",
  Vacuum2On: "vacuum_2_on",
  Valve: "valve",
  VapeFree: "vape_free",
  VapingRooms: "vaping_rooms",
  VariableAdd: "variable_add",
  VariableInsert: "variable_insert",
  VariableRemove: "variable_remove",
  Variables: "variables",
  Ventilator: "ventilator",
  Verified: "verified",
  VerifiedOff: "verified_off",
  VerifiedUser: "verified_user",
  VerticalAlignBottom: "vertical_align_bottom",
  VerticalAlignCenter: "vertical_align_center",
  VerticalAlignTop: "vertical_align_top",
  VerticalDistribute: "vertical_distribute",
  VerticalShades: "vertical_shades",
  VerticalShadesClosed: "vertical_shades_closed",
  VerticalSplit: "vertical_split",
  Vibration: "vibration",
  VideoCall: "video_call",
  VideoCameraBack: "video_camera_back",
  VideoCameraBackAdd: "video_camera_back_add",
  VideoCameraFront: "video_camera_front",
  VideoCameraFrontOff: "video_camera_front_off",
  VideoChat: "video_chat",
  VideoCollection: "video_collection",
  VideoFile: "video_file",
  VideoFrameCopy: "video_frame_copy",
  VideoFrameSave: "video_frame_save",
  VideoLabel: "video_label",
  VideoLibrary: "video_library",
  VideoSearch: "video_search",
  VideoSettings: "video_settings",
  VideoStable: "video_stable",
  VideoTemplate: "video_template",
  Videocam: "videocam",
  VideocamAlert: "videocam_alert",
  VideocamOff: "videocam_off",
  VideogameAsset: "videogame_asset",
  VideogameAssetOff: "videogame_asset_off",
  ViewAgenda: "view_agenda",
  ViewApps: "view_apps",
  ViewArray: "view_array",
  ViewCarousel: "view_carousel",
  ViewColumn: "view_column",
  ViewColumn2: "view_column_2",
  ViewComfortable: "view_comfortable",
  ViewComfy: "view_comfy",
  ViewComfyAlt: "view_comfy_alt",
  ViewCompact: "view_compact",
  ViewCompactAlt: "view_compact_alt",
  ViewCozy: "view_cozy",
  ViewDay: "view_day",
  ViewHeadline: "view_headline",
  ViewInAr: "view_in_ar",
  ViewInArNew: "view_in_ar_new",
  ViewInArOff: "view_in_ar_off",
  ViewKanban: "view_kanban",
  ViewList: "view_list",
  ViewModule: "view_module",
  ViewObjectTrack: "view_object_track",
  ViewQuilt: "view_quilt",
  ViewRealSize: "view_real_size",
  ViewSidebar: "view_sidebar",
  ViewStream: "view_stream",
  ViewTimeline: "view_timeline",
  ViewWeek: "view_week",
  Vignette: "vignette",
  Vignette2: "vignette_2",
  Villa: "villa",
  Visibility: "visibility",
  VisibilityLock: "visibility_lock",
  VisibilityOff: "visibility_off",
  VitalSigns: "vital_signs",
  Vitals: "vitals",
  Vo2Max: "vo2_max",
  VoiceChat: "voice_chat",
  VoiceChatOff: "voice_chat_off",
  VoiceOverOff: "voice_over_off",
  VoiceSelection: "voice_selection",
  VoiceSelectionOff: "voice_selection_off",
  Voicemail: "voicemail",
  Voicemail2: "voicemail_2",
  Volcano: "volcano",
  VolumeDown: "volume_down",
  VolumeDownAlt: "volume_down_alt",
  VolumeMute: "volume_mute",
  VolumeOff: "volume_off",
  VolumeUp: "volume_up",
  VolunteerActivism: "volunteer_activism",
  VotingChip: "voting_chip",
  VpnKey: "vpn_key",
  VpnKeyAlert: "vpn_key_alert",
  VpnKeyOff: "vpn_key_off",
  VpnLock: "vpn_lock",
  VpnLock2: "vpn_lock_2",
  Vr180Create2d: "vr180_create2d",
  Vr180Create2dOff: "vr180_create2d_off",
  Vrpano: "vrpano",
  WalkBike: "walk_bike",
  WallArt: "wall_art",
  WallLamp: "wall_lamp",
  Wallet: "wallet",
  WalletGiftcard: "wallet_giftcard",
  WalletMembership: "wallet_membership",
  WalletTravel: "wallet_travel",
  Wallpaper: "wallpaper",
  WallpaperSlideshow: "wallpaper_slideshow",
  WandShine: "wand_shine",
  WandStars: "wand_stars",
  Ward: "ward",
  Warehouse: "warehouse",
  Warning: "warning",
  WarningAmber: "warning_amber",
  WarningOff: "warning_off",
  Wash: "wash",
  Washoku: "washoku",
  Watch: "watch",
  WatchAlert: "watch_alert",
  WatchArrow: "watch_arrow",
  WatchArrowDown: "watch_arrow_down",
  WatchButton: "watch_button",
  WatchButtonPress: "watch_button_press",
  WatchCheck: "watch_check",
  WatchLater: "watch_later",
  WatchLock: "watch_lock",
  WatchOff: "watch_off",
  WatchScreentime: "watch_screentime",
  WatchVibration: "watch_vibration",
  WatchWake: "watch_wake",
  Water: "water",
  WaterBottle: "water_bottle",
  WaterBottleLarge: "water_bottle_large",
  WaterDamage: "water_damage",
  WaterDo: "water_do",
  WaterDrop: "water_drop",
  WaterDrops: "water_drops",
  WaterEc: "water_ec",
  WaterFull: "water_full",
  WaterHeater: "water_heater",
  WaterLock: "water_lock",
  WaterLoss: "water_loss",
  WaterLux: "water_lux",
  WaterMedium: "water_medium",
  WaterOrp: "water_orp",
  WaterPh: "water_ph",
  WaterPump: "water_pump",
  WaterVoc: "water_voc",
  WaterfallChart: "waterfall_chart",
  Waves: "waves",
  WavingHand: "waving_hand",
  WbAuto: "wb_auto",
  WbCloudy: "wb_cloudy",
  WbIncandescent: "wb_incandescent",
  WbIridescent: "wb_iridescent",
  WbShade: "wb_shade",
  WbSunny: "wb_sunny",
  WbTwilight: "wb_twilight",
  WbTwilight2: "wb_twilight_2",
  Wc: "wc",
  WeatherHail: "weather_hail",
  WeatherMix: "weather_mix",
  WeatherSnowy: "weather_snowy",
  Web: "web",
  WebAsset: "web_asset",
  WebAssetOff: "web_asset_off",
  WebStories: "web_stories",
  WebTraffic: "web_traffic",
  Webhook: "webhook",
  Wechat: "wechat",
  Weekend: "weekend",
  Weight: "weight",
  West: "west",
  Whatshot: "whatshot",
  Wheat: "wheat",
  WheelchairPickup: "wheelchair_pickup",
  WhereToVote: "where_to_vote",
  WidgetMedium: "widget_medium",
  WidgetMenu: "widget_menu",
  WidgetSmall: "widget_small",
  WidgetWidth: "widget_width",
  Widgets: "widgets",
  Width: "width",
  WidthFull: "width_full",
  WidthNormal: "width_normal",
  WidthWide: "width_wide",
  Wifi: "wifi",
  Wifi1Bar: "wifi_1_bar",
  Wifi2Bar: "wifi_2_bar",
  WifiAdd: "wifi_add",
  WifiCalling: "wifi_calling",
  WifiCalling1: "wifi_calling_1",
  WifiCalling2: "wifi_calling_2",
  WifiCalling3: "wifi_calling_3",
  WifiCallingBar1: "wifi_calling_bar_1",
  WifiCallingBar2: "wifi_calling_bar_2",
  WifiCallingBar3: "wifi_calling_bar_3",
  WifiChannel: "wifi_channel",
  WifiDevice: "wifi_device",
  WifiFind: "wifi_find",
  WifiHome: "wifi_home",
  WifiLock: "wifi_lock",
  WifiNotification: "wifi_notification",
  WifiOff: "wifi_off",
  WifiPassword: "wifi_password",
  WifiProtectedSetup: "wifi_protected_setup",
  WifiProxy: "wifi_proxy",
  WifiTethering: "wifi_tethering",
  WifiTetheringError: "wifi_tethering_error",
  WifiTetheringErrorRounded: "wifi_tethering_error_rounded",
  WifiTetheringOff: "wifi_tethering_off",
  WindPower: "wind_power",
  Window: "window",
  WindowClosed: "window_closed",
  WindowOpen: "window_open",
  WindowSensor: "window_sensor",
  WindshieldDefrostAuto: "windshield_defrost_auto",
  WindshieldDefrostFront: "windshield_defrost_front",
  WindshieldDefrostRear: "windshield_defrost_rear",
  WindshieldHeatFront: "windshield_heat_front",
  WineBar: "wine_bar",
  Woman: "woman",
  Woman2: "woman_2",
  WooCommerce: "woo_commerce",
  Wordpress: "wordpress",
  Work: "work",
  WorkAlert: "work_alert",
  WorkHistory: "work_history",
  WorkOff: "work_off",
  WorkOutline: "work_outline",
  WorkUpdate: "work_update",
  Workflow: "workflow",
  WorkspacePremium: "workspace_premium",
  Workspaces: "workspaces",
  WorkspacesOutline: "workspaces_outline",
  WoundsInjuries: "wounds_injuries",
  WrapText: "wrap_text",
  Wrist: "wrist",
  WrongLocation: "wrong_location",
  Wysiwyg: "wysiwyg",
  XCircle: "x_circle",
  YCircle: "y_circle",
  Yakitori: "yakitori",
  Yard: "yard",
  Yoshoku: "yoshoku",
  YourTrips: "your_trips",
  YoutubeActivity: "youtube_activity",
  YoutubeSearchedFor: "youtube_searched_for",
  ZonePersonAlert: "zone_person_alert",
  ZonePersonIdle: "zone_person_idle",
  ZonePersonUrgent: "zone_person_urgent",
  ZoomIn: "zoom_in",
  ZoomInMap: "zoom_in_map",
  ZoomOut: "zoom_out",
  ZoomOutMap: "zoom_out_map"
};
var ICON_LIGATURES = __spreadValues(__spreadValues({}, COUNTRY_FLAG_LIGATURES), MUI_ICON_LIGATURES);
var ICON_NAMES = Object.keys(ICON_LIGATURES).sort();
var MUI_ICONS = Object.keys(
  MUI_ICON_LIGATURES
).sort();

// trabecula/components/buttons/icon-picker.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var SEARCH_STYLES = ["Filled", "Outlined", "Rounded", "TwoTone", "Sharp"];
var SEARCH_STYLES_UNFILLED = SEARCH_STYLES.filter((s) => s !== "Filled");
var IconPicker = Comp(
  (_a) => {
    var _b = _a, {
      label = "Icon",
      menuProps = {},
      setValue,
      value,
      viewProps = {},
      width = "fit-content",
      withStylePicker = false
    } = _b, buttonProps = __objRest(_b, [
      "label",
      "menuProps",
      "setValue",
      "value",
      "viewProps",
      "width",
      "withStylePicker"
    ]);
    const [page, setPage] = (0, import_react5.useState)(1);
    const [searchStyle, setSearchStyle] = (0, import_react5.useState)("Filled");
    const [searchVal, setSearchVal] = (0, import_react5.useState)("");
    const searchTerms = searchVal.split(" ").filter((t) => t.length > 0);
    const filteredIcons = ICON_NAMES.filter((icon) => {
      const name = icon.toLowerCase();
      if (icon === value) return false;
      if (withStylePicker) {
        if (searchStyle === "Filled") {
          if (SEARCH_STYLES_UNFILLED.some((s) => name.includes(s.toLowerCase()))) return false;
        } else if (!name.includes(searchStyle.toLowerCase())) return false;
      }
      if (!searchTerms.length) return true;
      return searchTerms.every((term) => name.includes(term.toLowerCase()));
    });
    const pageSize = 25 - ((value == null ? void 0 : value.length) ? 1 : 0);
    const pageCount = Math.ceil(filteredIcons.length / pageSize);
    const pageIcons = [
      (value == null ? void 0 : value.length) ? value : null,
      ...filteredIcons.slice(pageSize * (page - 1), pageSize * page)
    ].filter(Boolean);
    (0, import_react5.useEffect)(() => {
      if (page > pageCount) setPage(1);
    }, [pageCount, page]);
    const handleNoIcon = () => setValue(null);
    const handleSearchStyleChange = (event) => setSearchStyle(event.target.value);
    const renderButton = (onOpen) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      Button,
      __spreadProps(__spreadValues({}, buttonProps), {
        onClick: onOpen,
        justify: "center",
        padding: { left: "0.5em", right: "0.5em" },
        width,
        text: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { row: true, spacing: "0.5rem", align: "center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { lineHeight: 1, children: label }),
          value && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { name: value, size: "1.15em" })
        ] })
      })
    );
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(MenuButton, __spreadProps(__spreadValues({ button: renderButton, keepMounted: false }, menuProps), { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, __spreadProps(__spreadValues({ column: true, padding: { all: "0.5rem" }, spacing: "0.5rem", overflow: "auto" }, viewProps), { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Input, { header: "Search", value: searchVal, setValue: setSearchVal }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        Button,
        {
          text: "No Icon",
          icon: "Close",
          onClick: handleNoIcon,
          color: value === null ? colors.control : "transparent",
          colorOnHover: colors.control,
          textColor: value === null ? colors.custom.white : colors.custom.lightGrey
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { row: true, position: "relative", spacing: "0.5rem", children: [
        !withStylePicker ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Card, { column: true, header: "Style", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_material5.RadioGroup, { value: searchStyle, onChange: handleSearchStyleChange, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.FormControlLabel, { label: "Filled", value: "Filled", control: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.Radio, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.FormControlLabel, { label: "Outlined", value: "Outlined", control: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.Radio, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.FormControlLabel, { label: "Rounded", value: "Rounded", control: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.Radio, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.FormControlLabel, { label: "Two Tone", value: "TwoTone", control: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.Radio, {}) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.FormControlLabel, { label: "Sharp", value: "Sharp", control: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_material5.Radio, {}) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { column: true, width: "16rem", height: "19rem", children: chunkArray(pageIcons, 5).map((swatch, i) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { row: true, children: swatch.map((icon) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          IconButton,
          {
            name: icon,
            tooltip: icon,
            iconProps: { size: "1.4em" },
            sx: {
              border: `3px solid ${value === icon ? colors.custom.white : "transparent"}`
            },
            onClick: () => setValue(icon)
          },
          icon
        )) }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Pagination,
          {
            count: pageCount,
            page,
            onChange: setPage,
            siblingCount: 0,
            boundaryCount: withStylePicker ? 1 : 0
          }
        )
      ] })
    ] })) }));
  }
);

// trabecula/components/buttons/menu-button.tsx
var import_react6 = require("react");
var import_material6 = require("@mui/material");
var import_jsx_runtime9 = require("react/jsx-runtime");
var MenuButton = Comp(
  (_a, ref) => {
    var _b = _a, {
      anchorOrigin = { horizontal: "right", vertical: "bottom" },
      bgColor = colors.overlay,
      button,
      children,
      color,
      icon = "MoreVert",
      isOpen,
      keepMounted = true,
      menuClassName,
      menuWidth,
      setIsOpen,
      transformOrigin = { horizontal: "right", vertical: "top" }
    } = _b, props = __objRest(_b, [
      "anchorOrigin",
      "bgColor",
      "button",
      "children",
      "color",
      "icon",
      "isOpen",
      "keepMounted",
      "menuClassName",
      "menuWidth",
      "setIsOpen",
      "transformOrigin"
    ]);
    const { css, cx } = useClasses7({ bgColor, menuWidth });
    const [anchorEl, setAnchorEl] = (0, import_react6.useState)(null);
    const anchorRef = (0, import_react6.useRef)(null);
    const getAnchorEl = () => anchorEl != null ? anchorEl : anchorRef.current;
    const handleClose = () => {
      setAnchorEl(null);
      setIsOpen == null ? void 0 : setIsOpen(false);
    };
    const handleOpen = (event) => {
      event.stopPropagation();
      setAnchorEl(event.currentTarget);
      setIsOpen == null ? void 0 : setIsOpen(true);
    };
    const setAnchorRef = (element) => {
      anchorRef.current = element;
    };
    const setButtonRef = (element) => {
      setAnchorRef(element);
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      button ? button(handleOpen, setAnchorRef) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        IconButton,
        __spreadValues({
          ref: setButtonRef,
          name: icon,
          onClick: handleOpen,
          iconProps: { color }
        }, props)
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        import_material6.Menu,
        {
          anchorEl: getAnchorEl,
          keepMounted,
          open: isOpen != null ? isOpen : Boolean(anchorEl),
          onClose: handleClose,
          anchorOrigin,
          transformOrigin,
          className: cx(css.menu, menuClassName),
          children: typeof children === "function" ? children(handleClose) : children
        }
      )
    ] });
  }
);
var useClasses7 = makeClasses((props) => {
  var _a;
  return {
    menu: {
      "& .MuiPaper-root": {
        background: props.bgColor,
        minWidth: (_a = props.menuWidth) != null ? _a : "10rem",
        width: props.menuWidth
      },
      "& .MuiList-root": {
        padding: "4px 0"
      }
    }
  };
});

// trabecula/components/buttons/multi-action-button.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var MultiActionButton = (_a) => {
  var _b = _a, { tooltipProps = {} } = _b, props = __objRest(_b, ["tooltipProps"]);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconButton, __spreadProps(__spreadValues({}, props), { size: "medium", tooltipProps: __spreadValues({ placement: "bottom" }, tooltipProps) }));
};

// trabecula/components/buttons/selection-buttons/deselect-all-button.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var deselectAll = ({
  itemLabel,
  store,
  toast: toast2
}) => {
  store.toggleSelected(store.selectedIds.map((id) => ({ id, isSelected: false })));
  toast2.info(`Deselected all ${itemLabel}`);
};
var DeselectAllButton = Comp(
  (_a) => {
    var _b = _a, {
      itemLabel,
      store,
      toast: toast2
    } = _b, props = __objRest(_b, [
      "itemLabel",
      "store",
      "toast"
    ]);
    const handleClick = () => deselectAll({ itemLabel, store, toast: toast2 });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      MultiActionButton,
      __spreadProps(__spreadValues({
        disabled: !store.selectedIds.length,
        tooltip: `Deselect All ${Fmt.capitalize(itemLabel)}`
      }, props), {
        name: "Deselect",
        onClick: handleClick
      })
    );
  }
);

// trabecula/components/buttons/selection-buttons/select-all-button.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var selectAllInView = ({
  itemLabel,
  store,
  toast: toast2
}) => {
  store.toggleSelected(store.results.map(({ id }) => ({ id, isSelected: true })));
  toast2.info(`Added ${store.results.length} ${itemLabel} to selection`);
};
var SelectAllButton = Comp(
  (_a) => {
    var _b = _a, { itemLabel, store, toast: toast2 } = _b, props = __objRest(_b, ["itemLabel", "store", "toast"]);
    const handleClick = () => selectAllInView({ itemLabel, store, toast: toast2 });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      MultiActionButton,
      __spreadProps(__spreadValues({
        tooltip: `Select All ${Fmt.capitalize(itemLabel)} in View`
      }, props), {
        name: "SelectAll",
        onClick: handleClick
      })
    );
  }
);

// trabecula/components/buttons/selection-buttons/select-all-in-query-button.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var selectAllInQuery = (_0) => __async(null, [_0], function* ({
  itemLabel,
  store,
  toast: toast2
}) {
  const res = yield store.selectAllInQuery();
  if (!res.success) toast2.error(res.error);
  else if (res.data !== null) toast2.info(`Selected ${res.data} ${itemLabel}`);
});
var SelectAllInQueryButton = Comp(
  (_a) => {
    var _b = _a, { itemLabel, store, toast: toast2 } = _b, props = __objRest(_b, ["itemLabel", "store", "toast"]);
    const handleClick = () => selectAllInQuery({ itemLabel, store, toast: toast2 });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      MultiActionButton,
      __spreadProps(__spreadValues({
        tooltip: `Select All ${Fmt.capitalize(itemLabel)} in Query`
      }, props), {
        name: "LibraryAddCheck",
        onClick: handleClick
      })
    );
  }
);

// trabecula/components/buttons/selection-buttons/selection-buttons.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var SelectionButtons = (props) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DeselectAllButton, __spreadValues({}, props)),
  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SelectAllButton, __spreadValues({}, props)),
  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SelectAllInQueryButton, __spreadValues({}, props))
] });

// trabecula/components/buttons/sort-menu.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var import_react7 = require("react");
var SortMenu = (_a) => {
  var _b = _a, {
    hasHeader,
    height = "inherit",
    rows,
    setValue,
    value,
    width = "fit-content"
  } = _b, buttonProps = __objRest(_b, [
    "hasHeader",
    "height",
    "rows",
    "setValue",
    "value",
    "width"
  ]);
  const { css, cx } = useClasses8({ hasHeader });
  const activeRow = rows.find(({ attribute }) => attribute === (value == null ? void 0 : value.key));
  const renderButton = (onOpen) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
    Button,
    __spreadProps(__spreadValues({}, buttonProps), {
      onClick: onOpen,
      icon: "Sort",
      iconRight: (value == null ? void 0 : value.isDesc) ? "ArrowDownward" : "ArrowUpward",
      iconProps: { size: "1.15em" },
      justify: "space-between",
      height,
      width,
      borderRadiuses: __spreadValues({ all: CONTROL_RADIUS }, hasHeader ? { top: 0 } : {}),
      padding: { left: "0.5em", right: "0.5em" },
      className: cx(css.button, buttonProps == null ? void 0 : buttonProps.className),
      text: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { column: true, align: "flex-start", justify: "center", width: "100%", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { className: css.topText, children: "Sort By" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { className: css.label, children: activeRow == null ? void 0 : activeRow.label })
      ] })
    })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(MenuButton, { button: renderButton, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { column: true, children: rows.map((rowProps) => /* @__PURE__ */ (0, import_react7.createElement)(SortRow, __spreadProps(__spreadValues({}, rowProps), { setValue, value, key: rowProps.attribute }))) }) });
};
var useClasses8 = makeClasses({
  button: {
    flexShrink: 0,
    boxShadow: "none"
  },
  label: {
    fontSize: "0.9em",
    lineHeight: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    textAlign: "left",
    whiteSpace: "nowrap"
  },
  topText: {
    color: colors.custom.lightGrey,
    fontSize: "0.7em",
    fontWeight: 600,
    lineHeight: 1
  }
});

// trabecula/components/buttons/sort-row/sort-button.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var SortButton = ({ attribute, isDesc = false, setValue, value }) => {
  const isActive = attribute === (value == null ? void 0 : value.key) && isDesc === (value == null ? void 0 : value.isDesc);
  const color = isActive ? colors.custom.blue : colors.custom.lightGrey;
  const updateSort = () => setValue({ isDesc, key: attribute });
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    IconButton,
    {
      name: isDesc ? "ArrowDownward" : "ArrowUpward",
      onClick: updateSort,
      iconProps: { color },
      margins: { left: "0.5rem" },
      size: "small"
    }
  );
};

// trabecula/components/buttons/sort-row.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
var SortRow = ({
  attribute,
  icon,
  iconProps = {},
  label,
  setValue,
  value
}) => {
  const { css } = useClasses9(null);
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { className: css.row, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, __spreadValues({ name: icon }, iconProps)),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { className: css.label, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SortButton, { attribute, setValue, value, isDesc: true }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SortButton, { attribute, setValue, value })
  ] });
};
var useClasses9 = makeClasses({
  label: {
    flex: 1,
    whiteSpace: "nowrap",
    padding: "0 0.5rem"
  },
  row: {
    display: "flex",
    flexFlow: "row nowrap",
    alignItems: "center",
    padding: "0.5rem 0.8rem"
  }
});

// trabecula/components/charts/area-chart.tsx
var import_LineChart = require("@mui/x-charts/LineChart");
var import_jsx_runtime18 = require("react/jsx-runtime");
var AreaChart = Comp(
  ({ height = 250, series, valueFormatter, xValueFormatter, xValues }) => {
    const { css } = useClasses10(null);
    const formatValue = (value) => {
      var _a;
      return value === null ? "--" : (_a = valueFormatter == null ? void 0 : valueFormatter(value)) != null ? _a : String(value);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(View, { width: "100%", height, className: css.chart, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      import_LineChart.LineChart,
      {
        axisHighlight: { x: "line" },
        margin: { bottom: 5 },
        series: series.map(({ color, label, values }) => ({
          area: true,
          color,
          data: values,
          label,
          showMark: false,
          valueFormatter: formatValue
        })),
        skipAnimation: true,
        slotProps: { tooltip: { trigger: "axis" } },
        xAxis: [
          {
            data: xValues,
            domainLimit: "nice",
            height: 25,
            scaleType: "time",
            valueFormatter: xValueFormatter
          }
        ],
        yAxis: [{ valueFormatter: formatValue, width: 50 }]
      }
    ) });
  }
);
var useClasses10 = makeClasses({
  chart: {
    "& .MuiLineChart-area": {
      fillOpacity: 0.35
    },
    "& .MuiLineChart-line": {
      strokeWidth: 2
    }
  }
});

// trabecula/components/dashboard/dashboard-card.tsx
var import_react8 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var DASHBOARD_HOVER_ONLY_CLASS = "dashboard-hover-only";
var DashboardCard = Comp(
  (_a, ref) => {
    var _b = _a, {
      children,
      className,
      headerLeftNode,
      headerRightNode,
      onRemove,
      title
    } = _b, props = __objRest(_b, [
      "children",
      "className",
      "headerLeftNode",
      "headerRightNode",
      "onRemove",
      "title"
    ]);
    const isEditing = (0, import_react8.useContext)(DashboardEditingContext);
    const { css, cx } = useClasses11(null);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      Card,
      __spreadProps(__spreadValues({
        flex: 1,
        minHeight: 0,
        overflow: "hidden"
      }, props), {
        className: cx(css.card, className),
        ref,
        headerProps: {
          className: DASHBOARD_DRAG_HANDLE_CLASS,
          cursor: isEditing ? "grab" : void 0,
          flex: "none",
          minHeight: 40,
          padding: { all: "0 0.45rem" }
        },
        header: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(View, { className: css.header, children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(View, { row: true, align: "center", children: [
            isEditing && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { name: "DragIndicator", color: colors.custom.lightGrey }),
            headerLeftNode
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Text, { preset: "title", minWidth: 0, children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(View, { row: true, align: "center", justify: "flex-end", children: [
            headerRightNode,
            isEditing && onRemove && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(IconButton, { name: "Close", tooltip: "Remove", onClick: onRemove })
          ] })
        ] }),
        children
      })
    );
  }
);
var useClasses11 = makeClasses({
  card: {
    [`& .${DASHBOARD_HOVER_ONLY_CLASS}`]: {
      visibility: "hidden"
    },
    [`&:hover .${DASHBOARD_HOVER_ONLY_CLASS}`]: {
      visibility: "visible"
    }
  },
  header: {
    display: "grid",
    gridTemplateColumns: "minmax(max-content, 1fr) minmax(0, max-content) minmax(max-content, 1fr)",
    alignItems: "center",
    width: "100%"
  }
});

// trabecula/components/dashboard/dashboard-grid.tsx
var import_react9 = require("react");
var import_react_grid_layout = require("react-grid-layout");
var import_jsx_runtime20 = require("react/jsx-runtime");
var DASHBOARD_DRAG_HANDLE_CLASS = "dashboard-drag-handle";
var DashboardEditingContext = (0, import_react9.createContext)(false);
var DashboardGrid = Comp(
  ({
    breakpoints = import_react_grid_layout.DEFAULT_BREAKPOINTS,
    cols = import_react_grid_layout.DEFAULT_COLS,
    isEditing,
    items,
    layouts,
    onLayoutsChange,
    rowHeight = 40
  }) => {
    const { containerRef, mounted, width } = (0, import_react_grid_layout.useContainerWidth)({ measureBeforeMount: true });
    const { css } = useClasses12({ isEditing });
    const [shownWidth, setShownWidth] = (0, import_react9.useState)(0);
    if (mounted && width > 0 && width !== shownWidth) setShownWidth(width);
    const handleLayoutChange = (_, allLayouts) => onLayoutsChange(allLayouts);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(View, { ref: containerRef, flex: 1, minHeight: 0, overflow: "hidden auto", children: shownWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DashboardEditingContext.Provider, { value: isEditing, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      import_react_grid_layout.Responsive,
      {
        breakpoints,
        cols,
        dragConfig: {
          cancel: "button",
          enabled: isEditing,
          enableUserSelectHack: false,
          handle: `.${DASHBOARD_DRAG_HANDLE_CLASS}`
        },
        layouts: placeItems(layouts, items, breakpoints, cols),
        onLayoutChange: handleLayoutChange,
        resizeConfig: { enabled: isEditing, enableUserSelectHack: false },
        rowHeight,
        width: shownWidth,
        className: css.grid,
        children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(View, { column: true, overflow: "hidden", children: item.node }, item.id))
      }
    ) }) });
  }
);
var fillLayout = (layout, items, colCount) => {
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const filled = layout.filter((layoutItem) => itemsById.has(layoutItem.i)).map((layoutItem) => __spreadValues(__spreadValues({}, layoutItem), getMinSize(itemsById.get(layoutItem.i), colCount)));
  const placedIds = new Set(filled.map((layoutItem) => layoutItem.i));
  for (const item of items) {
    if (!placedIds.has(item.id)) filled.push(makeLayoutItem(item, colCount, 0, (0, import_react_grid_layout.bottom)(filled)));
  }
  return filled;
};
var flowLayout = (items, colCount) => {
  const layout = [];
  let rowHeight = 0;
  let x = 0;
  let y = 0;
  for (const item of items) {
    const w = Math.min(item.defaultSize.w, colCount);
    if (x + w > colCount) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    layout.push(makeLayoutItem(item, colCount, x, y));
    rowHeight = Math.max(rowHeight, item.defaultSize.h);
    x += w;
  }
  return layout;
};
var getMinSize = (item, colCount) => item.minSize ? { minH: item.minSize.h, minW: Math.min(item.minSize.w, colCount) } : {};
var makeLayoutItem = (item, colCount, x, y) => __spreadProps(__spreadValues({}, getMinSize(item, colCount)), {
  h: item.defaultSize.h,
  i: item.id,
  w: Math.min(item.defaultSize.w, colCount),
  x,
  y
});
var placeItems = (layouts, items, breakpoints, cols) => {
  const placed = Object.fromEntries(
    Object.keys(layouts).filter((breakpoint) => breakpoint in cols && layouts[breakpoint]).map((breakpoint) => [breakpoint, fillLayout(layouts[breakpoint], items, cols[breakpoint])])
  );
  const widest = Object.keys(breakpoints).reduce(
    (widestSoFar, breakpoint) => breakpoints[breakpoint] > breakpoints[widestSoFar] ? breakpoint : widestSoFar
  );
  if (!placed[widest]) placed[widest] = flowLayout(items, cols[widest]);
  return placed;
};
var useClasses12 = makeClasses((props) => ({
  grid: {
    position: "relative",
    transition: "height 200ms ease",
    userSelect: props.isEditing ? "none" : void 0,
    "& .react-grid-item": {
      transition: "all 200ms ease",
      transitionProperty: "left, top, width, height"
    },
    "& .react-grid-item.cssTransforms": {
      transitionProperty: "transform, width, height"
    },
    "& .react-grid-item.resizing": {
      transition: "none",
      zIndex: 1,
      willChange: "width, height"
    },
    "& .react-grid-item.react-draggable-dragging": {
      transition: "none",
      zIndex: 3,
      willChange: "transform"
    },
    "& .react-grid-item.react-grid-placeholder": {
      background: colors.custom.blue,
      borderRadius: "0.5rem",
      opacity: 0.2,
      transitionDuration: "100ms",
      zIndex: 2,
      userSelect: "none"
    },
    "& .react-grid-item.react-grid-placeholder.placeholder-resizing": {
      transition: "none"
    },
    "& .react-grid-item > .react-resizable-handle": {
      position: "absolute",
      bottom: 0,
      right: 0,
      width: 20,
      height: 20,
      cursor: "se-resize",
      zIndex: 1,
      "&::after": {
        content: '""',
        position: "absolute",
        right: 4,
        bottom: 4,
        width: 6,
        height: 6,
        borderRight: `2px solid ${colors.custom.lightGrey}`,
        borderBottom: `2px solid ${colors.custom.lightGrey}`
      }
    },
    "& .react-resizable-hide > .react-resizable-handle": {
      display: "none"
    }
  }
}));

// trabecula/components/dashboard/task-queue/task-queue-row.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
var TaskQueueRow = Comp(({ task }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
  View,
  {
    column: true,
    padding: { all: "0.3rem 0.5rem" },
    spacing: "0.2rem",
    bgColor: colors.foregroundCard,
    borderRadiuses: { all: CONTROL_RADIUS },
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(View, { row: true, align: "center", spacing: "0.5rem", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { name: task.icon, color: task.iconColor }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Text, { flex: 1, minWidth: 0, children: task.title }),
        task.status,
        task.controls
      ] }),
      task.error && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        Text,
        {
          color: colors.custom.red,
          fontSize: "0.8em",
          overflowWrap: "anywhere",
          whiteSpace: "pre-wrap",
          children: task.error
        }
      )
    ]
  }
));

// trabecula/components/dashboard/task-queue/task-queue.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var DRAG_TYPE = "trabecula/task-queue-task";
var TaskQueue = Comp(
  ({ isDisabled, noTasksText = "No tasks", onMove, tasks }) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    SortableList,
    {
      dragType: DRAG_TYPE,
      isDisabled,
      items: tasks.map((task) => ({ id: task.id, node: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TaskQueueRow, { task }) })),
      noItemsText: noTasksText,
      onMove,
      flex: 1,
      minHeight: 0,
      overflow: "hidden auto",
      padding: { all: "0.3rem" },
      spacing: "0.3rem"
    }
  )
);

// trabecula/components/inputs/auto-complete.tsx
var import_material7 = require("@mui/material");
var import_jsx_runtime23 = require("react/jsx-runtime");
var createAutoCompleteOptions = (values) => Array.isArray(values) ? values.map((v) => ({ label: String(v), value: v })) : [];
var AutoComplete = Comp(
  (_a, ref) => {
    var _b = _a, {
      header,
      inputProps = {},
      renderInput,
      required = false
    } = _b, props = __objRest(_b, [
      "header",
      "inputProps",
      "renderInput",
      "required"
    ]);
    var _a2, _b2;
    const { css, cx } = useClasses13(null);
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      import_material7.Autocomplete,
      __spreadProps(__spreadValues({
        autoComplete: true,
        autoHighlight: true,
        fullWidth: true,
        size: "small"
      }, props), {
        classes: __spreadProps(__spreadValues({}, props.classes), {
          listbox: cx(css.listbox, (_a2 = props.classes) == null ? void 0 : _a2.listbox),
          paper: cx(css.paper, (_b2 = props.classes) == null ? void 0 : _b2.paper)
        }),
        ref,
        renderInput: renderInput != null ? renderInput : ((params) => {
          var _a3, _b3;
          return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            Input,
            __spreadProps(__spreadValues(__spreadValues({
              header,
              required,
              variant: "outlined"
            }, inputProps), params), {
              slotProps: __spreadProps(__spreadValues(__spreadValues({}, inputProps.slotProps), params.slotProps), {
                htmlInput: __spreadValues(__spreadValues({}, (_a3 = inputProps.slotProps) == null ? void 0 : _a3.htmlInput), params.slotProps.htmlInput),
                input: __spreadValues(__spreadValues({}, (_b3 = inputProps.slotProps) == null ? void 0 : _b3.input), params.slotProps.input)
              }),
              stopKeyPropagation: false,
              value: params.slotProps.htmlInput.value
            })
          );
        })
      })
    );
  }
);
var useClasses13 = makeClasses({
  listbox: {
    padding: 0
  },
  paper: {
    backgroundColor: colors.overlay,
    backgroundImage: "none"
  }
});

// trabecula/components/inputs/chip-input.tsx
var import_react10 = require("react");
var import_material8 = require("@mui/material");
var import_jsx_runtime24 = require("react/jsx-runtime");
var import_react11 = require("react");
var filterOptions = (0, import_material8.createFilterOptions)({ limit: 100, matchFrom: "start" });
var ChipInput = Comp(
  (_a) => {
    var _b = _a, {
      className,
      onKeyDown,
      opaque = false,
      options = [],
      setValue,
      value = []
    } = _b, props = __objRest(_b, [
      "className",
      "onKeyDown",
      "opaque",
      "options",
      "setValue",
      "value"
    ]);
    const { css, cx } = useClasses14({ opaque });
    const [inputValue, setInputValue] = (0, import_react10.useState)("");
    const handleChange = (_, val) => {
      setValue == null ? void 0 : setValue(
        val.map((v) => typeof v === "string" ? { label: v, value: v } : v)
      );
      setInputValue("");
    };
    const handleKeyDown = (event) => {
      event.stopPropagation();
      onKeyDown == null ? void 0 : onKeyDown(event);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      import_material8.Autocomplete,
      __spreadValues({
        options,
        value,
        getOptionLabel: (option) => option.label,
        renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
          Input,
          __spreadProps(__spreadValues({}, params), {
            value: inputValue,
            setValue: setInputValue,
            className: cx(css.input, className),
            stopKeyPropagation: false
          })
        ),
        renderValue: (val, getItemProps) => val.map((option, index) => /* @__PURE__ */ (0, import_react11.createElement)(import_material8.Chip, __spreadProps(__spreadValues({}, getItemProps({ index })), { key: index, label: option.label }))),
        onChange: handleChange,
        onKeyDown: handleKeyDown,
        isOptionEqualToValue: (option, val) => option.value === val.value,
        filterOptions,
        size: "small",
        freeSolo: true,
        autoSelect: true,
        forcePopupIcon: false,
        clearOnBlur: false,
        disableClearable: true,
        multiple: true
      }, props)
    );
  }
);
var useClasses14 = makeClasses((props) => ({
  input: {
    backgroundColor: props.opaque ? colors.mui.grey["800"] : "transparent"
  }
}));

// trabecula/components/inputs/date-input.tsx
var import_react12 = require("react");
var import_x_date_pickers = require("@mui/x-date-pickers");
var import_AdapterDayjs = require("@mui/x-date-pickers/AdapterDayjs");
var import_DatePicker = require("@mui/x-date-pickers/DatePicker");
var import_jsx_runtime25 = require("react/jsx-runtime");
var DateInput = Comp(
  (_a) => {
    var _b = _a, {
      header,
      headerProps = {},
      inputProps = {},
      setValue,
      slotProps = {},
      value,
      viewProps = {},
      width
    } = _b, datePickerProps = __objRest(_b, [
      "header",
      "headerProps",
      "inputProps",
      "setValue",
      "slotProps",
      "value",
      "viewProps",
      "width"
    ]);
    const [dateValue, setDateValue] = (0, import_react12.useState)((value == null ? void 0 : value.length) ? (0, import_dayjs.default)(value) : null);
    (0, import_react12.useEffect)(() => {
      if (value == null ? void 0 : value.length) setDateValue((0, import_dayjs.default)(value));
      else setDateValue(null);
    }, [value]);
    const handleChange = (val) => {
      setDateValue(val);
      if (val === null) setValue == null ? void 0 : setValue("");
      else if (val.isValid()) setValue == null ? void 0 : setValue(val.format("YYYY-MM-DD"));
    };
    const textFieldProps = __spreadProps(__spreadValues(__spreadValues({}, inputProps), slotProps == null ? void 0 : slotProps.textField), {
      header,
      headerProps,
      width
    });
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_x_date_pickers.LocalizationProvider, { dateAdapter: import_AdapterDayjs.AdapterDayjs, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(View, __spreadProps(__spreadValues({}, viewProps), { width, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      import_DatePicker.DatePicker,
      __spreadProps(__spreadValues({}, datePickerProps), {
        value: dateValue,
        onChange: handleChange,
        slots: { textField: PickerField },
        slotProps: __spreadProps(__spreadValues({}, slotProps), {
          actionBar: __spreadValues({ actions: ["cancel", "clear", "today"] }, slotProps == null ? void 0 : slotProps.actionBar),
          inputAdornment: __spreadProps(__spreadValues({}, slotProps == null ? void 0 : slotProps.inputAdornment), { tabIndex: -1 }),
          openPickerButton: __spreadProps(__spreadValues({}, slotProps == null ? void 0 : slotProps.openPickerButton), { tabIndex: -1 }),
          textField: textFieldProps
        })
      })
    ) })) });
  }
);

// trabecula/components/inputs/date-range.tsx
var import_react13 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
var DateRange = Comp(
  ({
    dateInputProps = {},
    endDate,
    header,
    headerProps,
    lastDays,
    setEndDate,
    setLastDays,
    setStartDate,
    startDate
  }) => {
    const [isLastDaysPicked, setIsLastDaysPicked] = (0, import_react13.useState)(false);
    const hasLastDays = !!setLastDays;
    const isLastDays = hasLastDays && (lastDays > 0 || isLastDaysPicked && !startDate);
    const viewProps = __spreadValues({ flex: 1, minWidth: 0 }, dateInputProps.viewProps);
    const handleLastDaysChange = (val) => {
      setIsLastDaysPicked(true);
      setLastDays(val);
    };
    const toggleLastDays = () => {
      setIsLastDaysPicked(!isLastDays);
      if (isLastDays) setLastDays(null);
      else setStartDate("");
    };
    const startInput = isLastDays ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      NumInput,
      {
        value: lastDays,
        setValue: handleLastDaysChange,
        placeholder: "Last",
        adornment: "days",
        minValue: 1,
        disabled: dateInputProps.disabled,
        textAlign: "center",
        borderRadiuses: { all: 0 }
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      DateInput,
      __spreadProps(__spreadValues({}, dateInputProps), {
        value: startDate,
        setValue: setStartDate,
        inputProps: __spreadProps(__spreadValues({}, dateInputProps.inputProps), {
          borderRadiuses: hasLastDays ? { all: 0 } : { top: 0, right: 0 }
        }),
        viewProps
      })
    );
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      RangeWrapper,
      {
        header,
        headerProps,
        startInput: !hasLastDays ? startInput : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(View, { row: true, flex: 1, minWidth: 0, overflow: "hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
            View,
            {
              column: true,
              justify: "center",
              bgColor: colors.input,
              padding: { all: "0 0.2rem" },
              borders: { all: `1px dotted ${colors.custom.grey}`, right: 0 },
              borderRadiuses: { bottomLeft: CONTROL_RADIUS },
              children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                IconButton,
                {
                  name: "History",
                  tooltip: "Last N Days",
                  color: isLastDays ? colors.custom.lightBlue : colors.custom.lightGrey,
                  iconProps: { size: "1.1rem" },
                  onClick: toggleLastDays,
                  disabled: dateInputProps.disabled,
                  padding: { all: "0.2rem" }
                }
              )
            }
          ),
          startInput
        ] }),
        endInput: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
          DateInput,
          __spreadProps(__spreadValues({}, dateInputProps), {
            value: endDate,
            setValue: setEndDate,
            inputProps: __spreadProps(__spreadValues({}, dateInputProps.inputProps), { borderRadiuses: { top: 0, left: 0 } }),
            viewProps
          })
        )
      }
    );
  }
);

// trabecula/components/inputs/dropdown.tsx
var import_react14 = require("react");
var import_material10 = require("@mui/material");
var import_color5 = __toESM(require("color"));

// trabecula/components/wrappers/pill-label.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
var PillLabel = (_a) => {
  var _b = _a, {
    children,
    pill,
    pillPosition,
    pillProps
  } = _b, viewProps = __objRest(_b, [
    "children",
    "pill",
    "pillPosition",
    "pillProps"
  ]);
  const pillNode = pill !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    Pill,
    __spreadProps(__spreadValues({
      borderRadiuses: { all: "0.6rem" },
      fontSize: "0.85em",
      padding: { all: "0.1rem 0.4rem" }
    }, pillProps), {
      children: pill
    })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(View, __spreadProps(__spreadValues({ row: true, align: "center" }, viewProps), { children: [
    pillPosition === "left" && pillNode,
    children,
    pillPosition === "right" && pillNode
  ] }));
};

// trabecula/components/inputs/input.tsx
var import_material9 = require("@mui/material");
var import_color4 = __toESM(require("color"));
var import_jsx_runtime28 = require("react/jsx-runtime");
var DENSE_INPUT_PADDING = "0.1rem 0.5rem";
var DEFAULT_INPUT_HEADER_PROPS = {
  fontSize: "0.8em",
  padding: { all: "0.2rem 0.3rem" }
};
var Input = Comp((rawProps, ref) => {
  var _b, _c;
  const _a = rawProps, {
    adornment,
    adornmentColor = colors.custom.lightGrey,
    adornmentPosition = "end",
    background = colors.input,
    borderRadiuses,
    borders,
    children,
    className,
    color,
    dense = false,
    flex,
    floatingHelper = false,
    fontFamily = "Karla",
    fontSize,
    fontWeight,
    hasHelper = false,
    header,
    headerProps = {},
    height,
    helperText,
    helperTextProps = {},
    label,
    labelProps,
    labelTextProps = {},
    margins = {},
    maxLength,
    minWidth,
    noFade = false,
    onChange,
    onClick,
    onEnter,
    onKeyDown,
    padding = {},
    setValue,
    slotProps,
    stopKeyPropagation = true,
    textAlign,
    textColor,
    value,
    variant = "outlined",
    width = "100%"
  } = _a, props = __objRest(_a, [
    "adornment",
    "adornmentColor",
    "adornmentPosition",
    "background",
    "borderRadiuses",
    "borders",
    "children",
    "className",
    "color",
    "dense",
    "flex",
    "floatingHelper",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "hasHelper",
    "header",
    "headerProps",
    "height",
    "helperText",
    "helperTextProps",
    "label",
    "labelProps",
    "labelTextProps",
    "margins",
    "maxLength",
    "minWidth",
    "noFade",
    "onChange",
    "onClick",
    "onEnter",
    "onKeyDown",
    "padding",
    "setValue",
    "slotProps",
    "stopKeyPropagation",
    "textAlign",
    "textColor",
    "value",
    "variant",
    "width"
  ]);
  const resolvedLabel = label != null ? label : header;
  const resolvedLabelProps = deepMerge(DEFAULT_INPUT_HEADER_PROPS, labelProps != null ? labelProps : headerProps);
  const hasLabel = !!resolvedLabel;
  const inputHeight = rawProps.multiline && rawProps.height === void 0 ? void 0 : height;
  const inputRootHeight = rawProps.height === void 0 && !rawProps.multiline ? dense ? DENSE_FORM_ROW_HEIGHT : FORM_ROW_HEIGHT : void 0;
  const inputName = (_b = props.name) != null ? _b : typeof resolvedLabel === "string" ? resolvedLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : void 0;
  const { css, cx } = useClasses15({
    adornmentColor,
    background,
    borderRadiuses,
    borders,
    color,
    dense,
    flex,
    floatingHelper,
    fontFamily,
    fontSize,
    fontWeight,
    hasHelper,
    hasLabel,
    hasOnClick: !!onClick,
    height: inputHeight,
    helperText,
    helperTextProps,
    inputRootHeight,
    margins: hasLabel ? {} : margins,
    minWidth,
    noFade,
    padding,
    textAlign,
    textColor,
    width
  });
  const handleChange = (event) => {
    setValue == null ? void 0 : setValue(event.target.value);
    onChange == null ? void 0 : onChange(event);
  };
  const handleKeyDown = (event) => {
    if (stopKeyPropagation) event.stopPropagation();
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (!onEnter || event.defaultPrevented || event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    onEnter();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
    HeaderWrapper,
    {
      flex,
      header: resolvedLabel,
      headerProps: resolvedLabelProps,
      margins: hasLabel ? margins : void 0,
      overflow: "initial",
      textProps: labelTextProps,
      width,
      children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
        import_material9.TextField,
        __spreadProps(__spreadValues({}, props), {
          ref,
          name: inputName,
          onChange: handleChange,
          onClick,
          onKeyDown: handleKeyDown,
          value,
          variant,
          helperText: !helperText ? void 0 : typeof helperText === "string" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Text, __spreadProps(__spreadValues({ color: (_c = helperTextProps.color) != null ? _c : color }, helperTextProps), { children: helperText })) : helperText,
          slotProps: __spreadProps(__spreadValues({}, slotProps), {
            formHelperText: { component: "div" },
            htmlInput: __spreadProps(__spreadValues({
              title: typeof value === "string" ? value : void 0
            }, slotProps == null ? void 0 : slotProps.htmlInput), {
              maxLength,
              value: value != null ? value : ""
            }),
            input: __spreadValues({
              endAdornment: adornmentPosition === "end" && adornment ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_material9.InputAdornment, { position: "end", children: typeof adornment === "string" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Text, { fontSize: "0.9em", color: adornmentColor, children: adornment }) : adornment }) : null,
              startAdornment: adornmentPosition === "start" ? adornment : null
            }, slotProps == null ? void 0 : slotProps.input)
          }),
          size: "small",
          className: cx(css.input, className),
          "aria-label": "input",
          children
        })
      )
    }
  );
});
var useClasses15 = makeClasses((props) => {
  var _a, _b, _c, _d, _e, _f, _g;
  return {
    input: __spreadProps(__spreadValues({
      flex: props.flex
    }, makeMargins(__spreadProps(__spreadValues({}, props.margins), {
      bottom: (_b = (_a = props.margins) == null ? void 0 : _a.bottom) != null ? _b : props.hasHelper && (props.floatingHelper || !props.helperText) ? "1.3rem" : 0
    }))), {
      minWidth: props.minWidth,
      width: "100%",
      "& input, & textarea": __spreadProps(__spreadValues({}, makePadding(__spreadProps(__spreadValues({}, props.padding), {
        all: (_c = props.padding.all) != null ? _c : props.dense ? DENSE_INPUT_PADDING : void 0
      }))), {
        boxSizing: props.inputRootHeight ? "border-box" : void 0,
        color: props.textColor,
        cursor: props.hasOnClick ? "pointer" : void 0,
        fontFamily: props.fontFamily,
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        height: props.inputRootHeight ? "100%" : props.height,
        textAlign: props.textAlign,
        "&.Mui-disabled": props.noFade || props.textColor ? {
          color: props.textColor,
          opacity: props.noFade ? 1 : void 0,
          WebkitTextFillColor: props.textColor
        } : void 0
      }),
      "& .MuiInputAdornment-root svg": {
        color: props.adornmentColor
      },
      "& .MuiTypography-root": {
        display: "inline-grid",
        width: "100%",
        textAlign: props.textAlign
      },
      "& .MuiOutlinedInput-root": {
        background: props.background,
        minHeight: props.inputRootHeight ? 0 : void 0,
        height: props.inputRootHeight,
        "&.Mui-disabled": props.noFade ? { opacity: 1 } : void 0,
        "& fieldset": __spreadValues(__spreadValues({
          transition: "all 200ms ease-in-out",
          borderColor: props.color,
          borderStyle: "dotted"
        }, makeBorders(props.borders)), makeBorderRadiuses(
          deepMerge(props.hasLabel ? { top: 0 } : {}, (_d = props.borderRadiuses) != null ? _d : {})
        )),
        "&:hover fieldset": {
          borderColor: props.color ? (0, import_color4.default)(props.color).lighten(0.3).toString() : void 0
        },
        "&.Mui-focused fieldset": {
          borderColor: props.color
        }
      },
      "& .MuiSelect-select": {
        fontFamily: props.fontFamily,
        fontSize: (_e = props.fontSize) != null ? _e : "0.9em",
        padding: props.dense ? DENSE_INPUT_PADDING : void 0
      },
      "& .MuiFormHelperText-root": {
        margin: props.floatingHelper ? 0 : "0.3rem 0 0 0",
        color: (_g = (_f = props.helperTextProps) == null ? void 0 : _f.color) != null ? _g : props.color,
        fontSize: "0.75em",
        lineHeight: 1,
        textAlign: "center",
        position: props.floatingHelper ? "absolute" : void 0,
        top: props.floatingHelper ? "100%" : void 0,
        left: props.floatingHelper ? 0 : void 0,
        right: props.floatingHelper ? 0 : void 0,
        zIndex: props.floatingHelper ? 1 : void 0,
        pointerEvents: props.floatingHelper ? "none" : void 0
      }
    })
  };
});

// trabecula/components/inputs/dropdown.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var import_react15 = require("react");
function findValueOption(options, value) {
  var _a;
  return value === "" ? null : (_a = options.find((option) => option.value === value)) != null ? _a : null;
}
function getValueLabel(option, value, freeSolo) {
  var _a;
  return (_a = option == null ? void 0 : option.label) != null ? _a : freeSolo && typeof value === "string" ? value : "";
}
function Dropdown(_a) {
  var _b = _a, {
    autoHighlight = true,
    autoSelect = false,
    borderColor,
    caretColor,
    caretSize = "1.4rem",
    dense = false,
    disabled,
    freeSolo = false,
    header,
    headerProps,
    inputFontSize,
    inputFontWeight,
    inputHeight,
    inputLineHeight,
    inputOutlineWidth,
    inputPadding,
    inputRootAlignItems,
    inputRootHeight,
    inputRootMinHeight,
    inputRootPadding,
    itemBgColor,
    label,
    labelProps,
    labelTextProps,
    listboxBorder,
    listboxBorderRadius,
    menuItemBorder,
    menuItemMinHeight,
    menuItemPadding,
    menuItemSelectedBgColor,
    onReselect,
    optionTextProps,
    options,
    paperBorder,
    paperBorderRadius,
    pillPosition = "right",
    required,
    setValue,
    slotProps,
    textColor,
    value,
    withClearButton = false,
    withValueTest = false
  } = _b, props = __objRest(_b, [
    "autoHighlight",
    "autoSelect",
    "borderColor",
    "caretColor",
    "caretSize",
    "dense",
    "disabled",
    "freeSolo",
    "header",
    "headerProps",
    "inputFontSize",
    "inputFontWeight",
    "inputHeight",
    "inputLineHeight",
    "inputOutlineWidth",
    "inputPadding",
    "inputRootAlignItems",
    "inputRootHeight",
    "inputRootMinHeight",
    "inputRootPadding",
    "itemBgColor",
    "label",
    "labelProps",
    "labelTextProps",
    "listboxBorder",
    "listboxBorderRadius",
    "menuItemBorder",
    "menuItemMinHeight",
    "menuItemPadding",
    "menuItemSelectedBgColor",
    "onReselect",
    "optionTextProps",
    "options",
    "paperBorder",
    "paperBorderRadius",
    "pillPosition",
    "required",
    "setValue",
    "slotProps",
    "textColor",
    "value",
    "withClearButton",
    "withValueTest"
  ]);
  var _a2, _b2;
  const resolvedLabel = label != null ? label : header;
  const resolvedHeader = typeof resolvedLabel === "string" && required ? `${resolvedLabel} *` : resolvedLabel;
  const [inputValue, setInputValue] = (0, import_react14.useState)(
    () => getValueLabel(findValueOption(options, value), value, freeSolo)
  );
  const [valueOption, setValueOption] = (0, import_react14.useState)(null);
  const containerRef = (0, import_react14.useRef)(null);
  const isChangedRef = (0, import_react14.useRef)(false);
  const isTypingRef = (0, import_react14.useRef)(false);
  const { width: inputWidth } = useElementResize(containerRef);
  const { css, cx } = useClasses16({
    dense,
    inputFontSize,
    inputFontWeight,
    inputHeight,
    inputLineHeight,
    inputOutlineWidth,
    inputPadding,
    inputRootAlignItems,
    inputRootHeight,
    inputRootMinHeight,
    inputRootPadding,
    itemBgColor,
    listboxBorder,
    listboxBorderRadius,
    menuItemBorder,
    menuItemMinHeight,
    menuItemPadding,
    menuItemSelectedBgColor,
    paperBorder,
    paperBorderRadius,
    paperWidth: props.width || inputWidth,
    textColor
  });
  (0, import_react14.useEffect)(() => {
    const matched = findValueOption(options, value);
    setValueOption(matched);
    if (!isTypingRef.current) setInputValue(getValueLabel(matched, value, freeSolo));
  }, [freeSolo, options, value]);
  const filterOptions2 = (availableOptions, state) => {
    if (!state.inputValue || !isTypingRef.current) return availableOptions;
    const searchString = state.inputValue.trim().toLowerCase();
    const searchTerms = searchString.split(" ");
    const joinedTerms = searchTerms.join(" ");
    const scoreOption = (option) => {
      const optionLabel = option.label.toLowerCase();
      if (optionLabel === searchString) return 100;
      else if (optionLabel.startsWith(searchString)) return 50;
      else if (optionLabel.includes(joinedTerms)) return 25;
      else return 10;
    };
    return availableOptions.filter((option) => {
      const labelMatches = option.label.toLowerCase().includes(searchString);
      const valueMatches = withValueTest && typeof option.value === "string" ? option.value.toLowerCase().includes(searchString) : false;
      return labelMatches || valueMatches;
    }).map((option) => ({ option, score: scoreOption(option) })).sort((a, b) => b.score - a.score).map(({ option }) => option);
  };
  const handleChange = (_, newValue) => {
    var _a3;
    isChangedRef.current = true;
    isTypingRef.current = false;
    if (typeof newValue === "string") {
      setValue(newValue);
      setValueOption(null);
      setInputValue(newValue);
    } else {
      const newValueOption = (newValue == null ? void 0 : newValue.value) === "" ? null : newValue;
      setValue(newValue == null ? void 0 : newValue.value);
      setValueOption(newValueOption);
      setInputValue((_a3 = newValueOption == null ? void 0 : newValueOption.label) != null ? _a3 : "");
    }
  };
  const handleInputChange = (_, newInputValue, reason) => {
    if (reason !== "input") return;
    isTypingRef.current = true;
    setInputValue(newInputValue);
    if (freeSolo) setValue(newInputValue);
  };
  const handleInputKeyDown = (event) => {
    var _a3, _b3;
    if (typeof (slotProps == null ? void 0 : slotProps.htmlInput) === "object") (_b3 = (_a3 = slotProps.htmlInput).onKeyDown) == null ? void 0 : _b3.call(_a3, event);
    if (event.defaultPrevented || !freeSolo || event.key !== "Enter") return;
    event.preventDefault();
    event.stopPropagation();
    isTypingRef.current = false;
    setValue(inputValue);
    setValueOption(null);
    setInputValue(inputValue);
  };
  const handleKeyDown = (event) => event.stopPropagation();
  const handleOpen = () => {
    isChangedRef.current = false;
  };
  const handleClose = (_, reason) => {
    var _a3;
    if (reason === "selectOption") {
      if (!isChangedRef.current && valueOption) onReselect == null ? void 0 : onReselect(valueOption.value);
    } else if (reason === "blur" || reason === "escape") {
      isTypingRef.current = false;
      if (!freeSolo) setInputValue((_a3 = valueOption == null ? void 0 : valueOption.label) != null ? _a3 : "");
    }
    isChangedRef.current = false;
  };
  const renderInput = (params) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
    Input,
    __spreadProps(__spreadValues(__spreadValues({}, props), params), {
      className: cx(css.input, props.className),
      color: borderColor != null ? borderColor : props.color,
      dense,
      required,
      slotProps: __spreadProps(__spreadValues(__spreadValues({}, slotProps), params.slotProps), {
        htmlInput: __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, params.slotProps.htmlInput), {
          title: inputValue
        }), slotProps == null ? void 0 : slotProps.htmlInput), {
          onKeyDown: handleInputKeyDown
        }),
        input: __spreadValues(__spreadValues({}, params.slotProps.input), slotProps == null ? void 0 : slotProps.input)
      }),
      stopKeyPropagation: false,
      value: params.slotProps.htmlInput.value
    })
  );
  const renderOption = (itemProps, option) => /* @__PURE__ */ (0, import_react15.createElement)(
    View,
    __spreadProps(__spreadValues({}, itemProps), {
      key: String(option.value),
      component: "li",
      className: cx(itemProps.className, css.menuItem),
      title: option.label
    }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
      PillLabel,
      {
        flex: 1,
        minWidth: 0,
        pill: option.pill,
        pillPosition,
        spacing: "0.5rem",
        children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Text, __spreadProps(__spreadValues({ flex: 1, minWidth: 0 }, optionTextProps), { children: option.label }))
      }
    )
  );
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
    HeaderWrapper,
    {
      ref: containerRef,
      header: resolvedHeader,
      headerProps: deepMerge(DEFAULT_INPUT_HEADER_PROPS, (_a2 = labelProps != null ? labelProps : headerProps) != null ? _a2 : {}),
      overflow: "initial",
      textProps: labelTextProps,
      width: (_b2 = props.width) != null ? _b2 : "100%",
      children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        import_material10.Autocomplete,
        {
          autoHighlight,
          autoSelect,
          className: css.autocomplete,
          disableClearable: !withClearButton,
          disabled,
          filterOptions: filterOptions2,
          freeSolo,
          fullWidth: true,
          inputValue,
          onChange: handleChange,
          onClose: handleClose,
          onInputChange: handleInputChange,
          onKeyDown: handleKeyDown,
          onOpen: handleOpen,
          options,
          popupIcon: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Icon, { name: "ArrowDropDown", color: caretColor, size: caretSize }),
          renderInput,
          renderOption,
          selectOnFocus: false,
          size: "small",
          slotProps: { listbox: { className: css.listbox }, paper: { className: css.paper } },
          value: valueOption
        }
      )
    }
  );
}
var useClasses16 = makeClasses((props) => {
  var _a;
  const inputPadding = (_a = props.inputPadding) != null ? _a : props.dense ? DENSE_INPUT_PADDING : void 0;
  return {
    autocomplete: {
      height: "100%",
      "& > [aria-label='header-wrapper-content'], & .MuiFormControl-root": {
        height: "100%"
      }
    },
    input: {
      "& input": {
        fontSize: props.inputFontSize,
        fontWeight: props.inputFontWeight,
        height: props.inputHeight,
        lineHeight: props.inputLineHeight,
        padding: inputPadding
      },
      "& .MuiInputBase-input.MuiAutocomplete-input, & .MuiAutocomplete-inputRoot .MuiAutocomplete-input": {
        boxSizing: "border-box",
        height: props.inputHeight,
        lineHeight: props.inputLineHeight,
        padding: inputPadding
      },
      "& .MuiOutlinedInput-root": {
        alignItems: props.inputRootAlignItems,
        boxSizing: "border-box",
        minHeight: props.inputRootMinHeight,
        height: props.inputRootHeight,
        padding: props.inputRootPadding,
        "& fieldset": {
          borderWidth: props.inputOutlineWidth
        },
        "&:hover fieldset, &.Mui-focused fieldset": {
          borderWidth: props.inputOutlineWidth
        }
      }
    },
    listbox: {
      padding: 0,
      border: props.listboxBorder,
      borderRadius: props.listboxBorderRadius
    },
    menuItem: {
      alignItems: "center",
      justifyContent: "flex-start",
      minHeight: props.menuItemMinHeight,
      padding: props.menuItemPadding,
      whiteSpace: "normal",
      color: props.textColor,
      backgroundColor: props.itemBgColor,
      "&.Mui-focused, &.Mui-focusVisible, &[aria-selected='true'], &.Mui-focused[aria-selected='true']": {
        backgroundColor: props.menuItemSelectedBgColor
      },
      "&:hover": {
        backgroundColor: props.itemBgColor ? (0, import_color5.default)(props.itemBgColor).lighten(0.05).hex() : void 0
      },
      "&:not(:last-of-type)": {
        borderBottom: props.menuItemBorder
      }
    },
    paper: {
      border: props.paperBorder,
      borderRadius: props.paperBorderRadius,
      maxWidth: props.paperWidth,
      minWidth: props.paperWidth,
      backgroundColor: colors.overlay,
      backgroundImage: "none"
    }
  };
});

// trabecula/components/inputs/field.tsx
var import_react17 = require("react");

// trabecula/components/inputs/label-columns.tsx
var import_react16 = require("react");
var import_jsx_runtime30 = require("react/jsx-runtime");
var LabelColumnsContext = (0, import_react16.createContext)(null);
var LabelColumns = ({ children }) => {
  var _a;
  const [labels, setLabels] = (0, import_react16.useState)({});
  const columnWidths = {};
  for (const { left, width } of Object.values(labels))
    columnWidths[left] = Math.max((_a = columnWidths[left]) != null ? _a : 0, width);
  const getWidth = (id) => {
    var _a2;
    return columnWidths[(_a2 = labels[id]) == null ? void 0 : _a2.left];
  };
  const removeLabel = (0, import_react16.useCallback)(
    (id) => setLabels((prev) => {
      const next = __spreadValues({}, prev);
      delete next[id];
      return next;
    }),
    []
  );
  const setLabel = (0, import_react16.useCallback)(
    (id, label) => setLabels(
      (prev) => {
        var _a2, _b;
        return ((_a2 = prev[id]) == null ? void 0 : _a2.left) === label.left && ((_b = prev[id]) == null ? void 0 : _b.width) === label.width ? prev : __spreadProps(__spreadValues({}, prev), { [id]: label });
      }
    ),
    []
  );
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(LabelColumnsContext.Provider, { value: { getWidth, removeLabel, setLabel }, children });
};

// trabecula/components/inputs/field.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
var Field = ({
  alignTop = false,
  children,
  description,
  label,
  labelColor,
  labelProps,
  spacing = "1rem",
  wide = false
}) => {
  const columns = (0, import_react17.useContext)(LabelColumnsContext);
  const { css, cx } = useClasses17(null);
  const id = (0, import_react17.useId)();
  const labelRef = (0, import_react17.useRef)(null);
  const rowRef = (0, import_react17.useRef)(null);
  (0, import_react17.useLayoutEffect)(() => {
    const labelEl = labelRef.current;
    const measure = () => {
      const width = labelEl.offsetWidth;
      if (!width) return;
      const { left } = labelEl.getBoundingClientRect();
      columns.setLabel(id, { left: Math.round(left), width });
    };
    const observer2 = new ResizeObserver(measure);
    observer2.observe(labelEl);
    observer2.observe(rowRef.current);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer2.disconnect();
      window.removeEventListener("resize", measure);
      columns.removeLabel(id);
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(View, { ref: rowRef, row: true, align: "center", minWidth: 0, spacing, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(View, { row: true, flex: "none", minWidth: columns.getWidth(id), className: cx(alignTop && css.top), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(View, { ref: labelRef, row: true, align: "center", spacing: "0.3rem", children: [
      typeof label === "string" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Text, __spreadProps(__spreadValues({}, labelProps), { color: labelColor, children: label })) : label,
      description && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(InfoTooltip, { text: description })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(View, { row: true, flex: wide ? 1 : void 0, align: "center", minWidth: 0, spacing: "0.5rem", children })
  ] });
};
var useClasses17 = makeClasses({
  top: {
    alignSelf: "flex-start",
    paddingTop: "0.5rem"
  }
});

// trabecula/components/inputs/filter-header.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
var FilterHeader = Comp(({ label, mode, setMode }) => {
  const toggleMode = () => setMode(mode === "required" ? "optional" : "required");
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    HeaderContent,
    {
      rightNode: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        IconButton,
        {
          color: mode === "optional" ? colors.custom.lightBlue : colors.custom.grey,
          iconProps: { size: "0.8rem" },
          name: mode === "optional" ? "AddCircle" : "Circle",
          onClick: toggleMode,
          padding: { all: 0 },
          tooltip: mode === "optional" ? "Optional" : "Required"
        }
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Text, { fontSize: "0.8em", textAlign: "center", children: label })
    }
  );
});

// trabecula/components/inputs/filter-menu/saved-search-menu.tsx
var import_react18 = require("react");

// trabecula/components/inputs/filter-menu/saved-search-modal.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
var SavedSearchModal = Comp(
  ({ label, onClose, onSave, setLabel }) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(Modal.Container, { onClose, width: "24rem", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Modal.Header, { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Text, { preset: "title", children: "Save Search" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Modal.Content, { spacing: "0.5rem", dividers: false, children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Input, { header: "Label", value: label, setValue: setLabel, autoFocus: true }) }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(Modal.Footer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Button, { text: "Cancel", icon: "Close", onClick: onClose }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
        Button,
        {
          text: "Save",
          icon: "Save",
          onClick: onSave,
          disabled: !label.trim(),
          color: colors.custom.green
        }
      )
    ] })
  ] })
);

// trabecula/components/inputs/filter-menu/saved-search-menu.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
var SavedSearchMenu = Comp(({ searchFn, store }) => {
  var _a;
  const [inputValue, setInputValue] = (0, import_react18.useState)("");
  const [label, setLabel] = (0, import_react18.useState)("");
  const activeSearch = store.savedSearches.find((s) => s.id === store.selectedSavedSearchId);
  const options = store.savedSearches.map((savedSearch) => ({
    label: savedSearch.label,
    value: savedSearch.id
  }));
  (0, import_react18.useEffect)(() => {
    store.loadSavedSearches();
  }, [store]);
  (0, import_react18.useEffect)(() => {
    var _a2;
    setInputValue((_a2 = activeSearch == null ? void 0 : activeSearch.label) != null ? _a2 : "");
  }, [activeSearch == null ? void 0 : activeSearch.id, activeSearch == null ? void 0 : activeSearch.label]);
  const handleDelete = () => __async(null, null, function* () {
    yield store.deleteSavedSearch(store.selectedSavedSearchId);
    return true;
  });
  const handleEdit = () => {
    var _a2;
    setLabel((_a2 = activeSearch == null ? void 0 : activeSearch.label) != null ? _a2 : "");
    store.setIsSaveModalOpen(true);
  };
  const handleSave = () => store.saveSavedSearch(label);
  const handleInputChange = (_, value, reason) => {
    if (value === "" && reason === "reset") return;
    setInputValue(value);
  };
  const handleSelect = (_, option) => __async(null, null, function* () {
    if (!option) return;
    yield store.applySavedSearch(option.value);
    searchFn == null ? void 0 : searchFn();
  });
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      AutoComplete,
      {
        options,
        inputValue,
        isOptionEqualToValue: (option, value) => option.value === value.value,
        onChange: handleSelect,
        onInputChange: handleInputChange,
        inputProps: {
          height: "1em",
          placeholder: "Saved Searches",
          width: "100%"
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      Button,
      {
        icon: "Save",
        onClick: handleEdit,
        disabled: store.isLoading,
        colorOnHover: colors.custom.blue
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      Button,
      {
        icon: "Delete",
        onClick: () => store.setIsDeleteModalOpen(true),
        disabled: store.isLoading || !store.selectedSavedSearchId,
        colorOnHover: colors.custom.red
      }
    ),
    store.isDeleteModalOpen && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      ConfirmModal,
      {
        subText: `Delete saved search "${(_a = activeSearch == null ? void 0 : activeSearch.label) != null ? _a : "Selected Search"}"?`,
        setVisible: store.setIsDeleteModalOpen,
        onConfirm: handleDelete
      }
    ),
    store.isSaveModalOpen && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      SavedSearchModal,
      {
        label,
        onClose: () => store.setIsSaveModalOpen(false),
        onSave: handleSave,
        setLabel
      }
    )
  ] });
});

// trabecula/components/inputs/filter-menu.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
var FilterMenu = Comp(
  (_a) => {
    var _b = _a, {
      children,
      color,
      menuProps = {},
      resetFn,
      searchFn,
      sortOptions,
      store,
      viewProps = {}
    } = _b, buttonProps = __objRest(_b, [
      "children",
      "color",
      "menuProps",
      "resetFn",
      "searchFn",
      "sortOptions",
      "store",
      "viewProps"
    ]);
    const { css } = useClasses18(null);
    const hasSavedSearchApi = !!store.applySavedSearch && !!store.deleteSavedSearch && !!store.loadSavedSearches && !!store.saveSavedSearch;
    const handleReset = () => {
      if (resetFn) resetFn();
      else store.reset();
      handleSearch();
    };
    const handleSearch = () => {
      if (searchFn) searchFn();
      else {
        store.setPageCount(1);
        store.loadFiltered({ noCache: true, page: 1 });
      }
    };
    const handleSearchClick = (onClose) => {
      onClose();
      handleSearch();
    };
    const renderButton = (onOpen, setAnchorRef) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(View, { ref: setAnchorRef, display: "inline-flex", position: "relative", flex: "none", children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        Button,
        __spreadProps(__spreadValues({}, buttonProps), {
          onClick: onOpen,
          color,
          justify: "space-between",
          padding: { left: "0.5em", right: "0.7em" },
          text: /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(View, { row: true, align: "center", spacing: "0.5rem", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Icon, { name: "FilterAlt", size: "1.15em" }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Text, { children: "Filter" })
          ] })
        })
      ),
      store.hasChanges && /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(View, { className: css.badge })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(MenuButton, __spreadProps(__spreadValues({ button: renderButton }, menuProps), { children: (onClose) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(View, __spreadProps(__spreadValues({ column: true, padding: { all: "0.5rem" }, spacing: "0.5rem", overflow: "auto" }, viewProps), { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(View, { row: true, spacing: "0.5rem", width: "100%", children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
          Button,
          {
            icon: "Search",
            onClick: () => handleSearchClick(onClose),
            disabled: store.isLoading,
            color: store.hasChanges ? colors.custom.purple : colors.custom.blue
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
          Button,
          {
            icon: "Refresh",
            onClick: handleReset,
            disabled: store.isLoading,
            colorOnHover: colors.custom.red
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
          SortMenu,
          {
            rows: sortOptions,
            value: store.sortValue,
            setValue: store.setSortValue,
            width: "9rem"
          }
        ),
        hasSavedSearchApi && /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Divider, { orientation: "vertical" }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(SavedSearchMenu, { store, searchFn })
        ] })
      ] }),
      children
    ] })) }));
  }
);
var useClasses18 = makeClasses({
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    transform: "translate(50%, -50%)",
    height: 10,
    width: 10,
    borderRadius: "50%",
    backgroundColor: colors.custom.purple,
    pointerEvents: "none",
    zIndex: 1
  }
});

// trabecula/components/inputs/log-ops-input.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
var LOG_OPS_OPTS = [
  { label: "Any", value: "" },
  ...LOGICAL_OPS.map((op) => ({ label: op, value: op }))
];
var LogOpsInput = Comp(
  (_a) => {
    var _b = _a, {
      dropdownProps = {},
      header,
      headerProps,
      logOpValue,
      numInputProps,
      numValue,
      numValueDisplay,
      setLogOpValue,
      setNumValue,
      setNumValueDisplay
    } = _b, props = __objRest(_b, [
      "dropdownProps",
      "header",
      "headerProps",
      "logOpValue",
      "numInputProps",
      "numValue",
      "numValueDisplay",
      "setLogOpValue",
      "setNumValue",
      "setNumValueDisplay"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(HeaderWrapper, __spreadProps(__spreadValues({ row: true, overflow: "hidden", header, headerProps }, props), { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        Dropdown,
        __spreadValues({
          value: logOpValue,
          setValue: setLogOpValue,
          options: LOG_OPS_OPTS,
          minWidth: "3.7em",
          borderRadiuses: { top: 0, right: 0 },
          textAlign: "center"
        }, dropdownProps)
      ),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        NumInput,
        __spreadValues({
          value: numValue,
          valueDisplay: numValueDisplay,
          setValue: setNumValue,
          setValueDisplay: setNumValueDisplay,
          disabled: logOpValue === "",
          width: "100%",
          textAlign: "center",
          hasHelper: false,
          borderRadiuses: { top: 0, left: 0 },
          borders: { left: 0 }
        }, numInputProps)
      )
    ] }));
  }
);

// trabecula/components/inputs/multi-input.tsx
var import_react19 = require("react");

// trabecula/components/inputs/multi-input-list/multi-input-list.tsx
var import_react_window = require("react-window");

// trabecula/components/inputs/multi-input-row.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
var MULTI_INPUT_ROW_HEIGHT = 35;
var MultiInputRow = (_a) => {
  var _b = _a, { bgColor } = _b, props = __objRest(_b, ["bgColor"]);
  var _a2, _b2;
  const hasClick = !!props.onClick;
  const { css } = useClasses19({ bgColor: bgColor || colors.foreground, hasClick });
  const value = (_b2 = (_a2 = props.valueExtractor) == null ? void 0 : _a2.call(props, props.value)) != null ? _b2 : props.value;
  const label = String(value != null ? value : "");
  const handleClick = () => {
    var _a3;
    return (_a3 = props.onClick) == null ? void 0 : _a3.call(props, props.value);
  };
  const handleDelete = () => props.search.onChange(
    props.search.value.filter((v) => {
      var _a3, _b3;
      return ((_b3 = (_a3 = props.valueExtractor) == null ? void 0 : _a3.call(props, v)) != null ? _b3 : v) !== value;
    })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(View, { row: true, className: css.root, style: props.style, children: [
    props.leftNode,
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      View,
      {
        onClick: hasClick ? handleClick : null,
        row: true,
        flex: 1,
        overflow: "hidden",
        padding: { all: "0 0.3rem" },
        children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          Text,
          {
            tooltip: label,
            tooltipProps: {
              enterDelay: _CONSTANTS.TOOLTIP.ENTER_DELAY,
              enterNextDelay: _CONSTANTS.TOOLTIP.ENTER_NEXT_DELAY,
              flexShrink: 1
            },
            className: css.label,
            children: label
          }
        )
      }
    ),
    props.rightNode,
    props.hasDelete && /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      Button,
      {
        onClick: handleDelete,
        icon: "Close",
        color: "transparent",
        colorOnHover: colors.custom.red,
        boxShadow: "none"
      }
    )
  ] });
};
var useClasses19 = makeClasses((props) => ({
  label: {
    padding: "0 0.3rem",
    fontSize: "0.8em",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  root: {
    alignItems: "center",
    borderBottom: `1px solid ${colors.border}`,
    height: MULTI_INPUT_ROW_HEIGHT,
    width: "100%",
    backgroundColor: props.bgColor,
    color: getContrastText(props.bgColor),
    cursor: props.hasClick ? "pointer" : void 0
  }
}));

// trabecula/components/inputs/multi-input-list/multi-input-list-row.tsx
var import_jsx_runtime38 = require("react/jsx-runtime");
var MultiInputListRow = ({
  hasDelete,
  index,
  renderRow,
  search,
  style
}) => renderRow ? renderRow(index, style) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
  MultiInputRow,
  {
    hasDelete,
    value: search.value[index],
    search,
    style
  }
);

// trabecula/components/inputs/multi-input-list/multi-input-list.tsx
var import_jsx_runtime39 = require("react/jsx-runtime");
var MultiInputList = ({
  hasDelete,
  hasDeleteAll = false,
  hasInput,
  renderRow,
  search,
  viewProps = {}
}) => {
  const { css } = useClasses20({ hasDeleteAll, hasInput });
  const handleDeleteAll = () => search.onChange([]);
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(View, { column: true, flex: 1, minHeight: 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
      View,
      __spreadProps(__spreadValues({}, viewProps), {
        column: true,
        flex: 1,
        borderRadiuses: {
          all: "0.3rem",
          top: hasInput ? 0 : void 0,
          bottom: hasDeleteAll ? 0 : void 0
        },
        className: css.listContainer,
        children: !search.value.length ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(CenteredText, { text: "No items", color: colors.custom.lightGrey }) : /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
          import_react_window.List,
          {
            rowComponent: MultiInputListRow,
            rowCount: search.value.length,
            rowHeight: MULTI_INPUT_ROW_HEIGHT,
            rowProps: { hasDelete, renderRow, search }
          }
        )
      })
    ),
    hasDeleteAll && /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
      Button,
      {
        text: "Delete All",
        icon: "Close",
        onClick: handleDeleteAll,
        colorOnHover: colors.custom.red,
        textColor: colors.custom.lightGrey,
        outlined: true,
        width: "100%",
        borderRadiuses: { top: 0 }
      }
    )
  ] });
};
var useClasses20 = makeClasses((props) => ({
  listContainer: {
    border: `1px dotted ${colors.custom.grey}`,
    borderTop: props.hasInput ? "none" : void 0,
    borderBottom: props.hasDeleteAll ? "none" : void 0,
    minHeight: "2.5rem",
    backgroundColor: colors.input,
    overflowY: "auto"
  }
}));

// trabecula/components/inputs/multi-input.tsx
var import_jsx_runtime40 = require("react/jsx-runtime");
var MultiInput = Comp(
  ({
    hasDelete = true,
    hasDeleteAll = false,
    hasHelper = false,
    hasList = true,
    header,
    headerProps = {},
    inputProps,
    max,
    onChange,
    single,
    value = []
  }, inputRef) => {
    const isMax = max > -1 && value.length >= max;
    const disabled = (inputProps == null ? void 0 : inputProps.disabled) || isMax;
    const [inputValue, setInputValue] = (0, import_react19.useState)("");
    const onKeyDown = (e) => {
      if (e.key === "Enter" && !isMax) {
        e.preventDefault();
        const trimmedValue = inputValue.trim();
        if (trimmedValue && !value.includes(trimmedValue)) onChange([...value, trimmedValue]);
        setInputValue("");
      }
    };
    const renderList = () => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
      MultiInputList,
      {
        hasDelete,
        hasDeleteAll,
        search: { onChange, value },
        hasInput: true
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(View, { column: true, height: "100%", width: "100%", children: single && value.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(HeaderWrapper, { header, headerProps, children: renderList() }) : /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(import_jsx_runtime40.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
        Input,
        __spreadProps(__spreadValues({
          disabled,
          hasHelper,
          header,
          headerProps
        }, inputProps), {
          onKeyDown,
          ref: inputRef,
          value: inputValue,
          setValue: setInputValue,
          borderRadiuses: { bottom: !single && hasList ? 0 : void 0 }
        })
      ),
      !single && hasList && renderList()
    ] }) });
  }
);

// trabecula/components/inputs/num-input.tsx
var import_react20 = require("react");
var import_jsx_runtime41 = require("react/jsx-runtime");
var PARTIAL_NUMBER_REGEX = /^-?\d*\.?\d*$/;
var NumInput = Comp(
  (_a, ref) => {
    var _b = _a, {
      color,
      maxValue,
      minValue,
      setValue,
      setValueDisplay,
      value,
      valueDisplay
    } = _b, props = __objRest(_b, [
      "color",
      "maxValue",
      "minValue",
      "setValue",
      "setValueDisplay",
      "value",
      "valueDisplay"
    ]);
    const [draft, setDraft] = (0, import_react20.useState)(null);
    const currentValue = value != null ? value : null;
    const error = setValueDisplay || currentValue === null ? null : maxValue != null && currentValue > maxValue ? `Max: ${maxValue}` : minValue != null && currentValue < minValue ? `Min: ${minValue}` : null;
    const text = valueDisplay != null ? valueDisplay : (draft == null ? void 0 : draft.value) === currentValue ? draft.text : currentValue !== null && !isNaN(+currentValue) ? String(currentValue) : "";
    const handleChange = (val) => {
      if (!val) {
        setDraft({ text: "", value: null });
        setValue == null ? void 0 : setValue(null);
        setValueDisplay == null ? void 0 : setValueDisplay(null);
      } else if (setValueDisplay) {
        setValueDisplay(val);
      } else if (val.trim() && !isNaN(+val)) {
        setDraft({ text: val, value: +val });
        setValue == null ? void 0 : setValue(+val);
      } else if (PARTIAL_NUMBER_REGEX.test(val)) {
        setDraft({ text: val, value: currentValue });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      Input,
      __spreadValues({
        ref,
        value: text,
        setValue: handleChange,
        color: error ? colors.custom.red : color,
        helperText: error,
        floatingHelper: true
      }, props)
    );
  }
);

// trabecula/components/inputs/num-range.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
var NumRange = Comp(
  ({
    hasHelper = false,
    header,
    headerProps,
    max,
    min,
    numInputProps = {},
    setMax,
    setMin
  }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
      RangeWrapper,
      {
        header,
        headerProps,
        startInput: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
          NumInput,
          __spreadProps(__spreadValues({}, numInputProps), {
            hasHelper,
            value: min,
            setValue: setMin,
            placeholder: "Min",
            textAlign: "center",
            borderRadiuses: { top: 0, right: 0 }
          })
        ),
        endInput: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
          NumInput,
          __spreadProps(__spreadValues({}, numInputProps), {
            hasHelper,
            value: max,
            setValue: setMax,
            placeholder: "Max",
            textAlign: "center",
            borderRadiuses: { top: 0, left: 0 }
          })
        )
      }
    );
  }
);

// trabecula/components/inputs/picker-field.tsx
var import_PickersTextField = require("@mui/x-date-pickers/PickersTextField");
var import_jsx_runtime43 = require("react/jsx-runtime");
var PickerField = (_a) => {
  var _b = _a, {
    borderRadiuses,
    className,
    header,
    headerProps = {},
    onKeyDown,
    width = "100%"
  } = _b, props = __objRest(_b, [
    "borderRadiuses",
    "className",
    "header",
    "headerProps",
    "onKeyDown",
    "width"
  ]);
  const { css, cx } = useClasses21({ borderRadiuses, hasHeader: !!header });
  const handleKeyDown = (event) => {
    event.stopPropagation();
    onKeyDown == null ? void 0 : onKeyDown(event);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
    HeaderWrapper,
    {
      header,
      headerProps: deepMerge(DEFAULT_INPUT_HEADER_PROPS, headerProps),
      overflow: "initial",
      width,
      children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
        import_PickersTextField.PickersTextField,
        __spreadProps(__spreadValues({}, props), {
          onKeyDown: handleKeyDown,
          size: "small",
          className: cx(css.field, className)
        })
      )
    }
  );
};
var useClasses21 = makeClasses((props) => {
  var _a;
  return {
    field: {
      width: "100%",
      "& .MuiInputAdornment-root svg": {
        color: colors.custom.grey
      },
      "& .MuiPickersOutlinedInput-root": {
        background: colors.input,
        height: FORM_ROW_HEIGHT,
        paddingLeft: "0.5rem",
        "& fieldset": __spreadValues({
          transition: "all 200ms ease-in-out",
          borderStyle: "dotted"
        }, makeBorderRadiuses(
          deepMerge(props.hasHeader ? { top: 0 } : {}, (_a = props.borderRadiuses) != null ? _a : {})
        )),
        "&.Mui-focused fieldset": {
          borderStyle: "dotted"
        }
      },
      "& .MuiIconButton-root": {
        padding: "0.2rem"
      },
      "& .MuiPickersInputBase-sectionsContainer": {
        paddingBottom: 0,
        paddingTop: 0
      }
    }
  };
});

// trabecula/components/inputs/range-wrapper.tsx
var import_jsx_runtime44 = require("react/jsx-runtime");
var RangeWrapper = Comp((props) => {
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(HeaderWrapper, { row: true, header: props.header, headerProps: props.headerProps, children: [
    props.startInput,
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
      View,
      {
        column: true,
        justify: "center",
        bgColor: colors.input,
        padding: { all: "0 0.4rem" },
        borders: {
          top: `1px dotted ${colors.custom.grey}`,
          bottom: `1px dotted ${colors.custom.grey}`
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(Text, { flexShrink: 0, fontSize: "0.8em", fontWeight: 600, children: "\u2014" })
      }
    ),
    props.endInput
  ] });
});

// trabecula/components/inputs/slider.tsx
var import_material11 = require("@mui/material");
var import_jsx_runtime45 = require("react/jsx-runtime");
var Slider = Comp(
  (_a, ref) => {
    var _b = _a, {
      className,
      color = colors.custom.blue,
      flex,
      height,
      margins,
      onCommit,
      orientation = "horizontal",
      padding,
      setValue,
      value,
      width
    } = _b, props = __objRest(_b, [
      "className",
      "color",
      "flex",
      "height",
      "margins",
      "onCommit",
      "orientation",
      "padding",
      "setValue",
      "value",
      "width"
    ]);
    const { css, cx } = useClasses22({ color, flex, height, margins, orientation, padding, width });
    const handleChange = (_, value2) => setValue == null ? void 0 : setValue(value2);
    const handleCommit = (_, value2) => onCommit == null ? void 0 : onCommit(value2);
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
      import_material11.Slider,
      __spreadProps(__spreadValues({}, props), {
        ref,
        className: cx(css.slider, className),
        onChange: handleChange,
        onChangeCommitted: handleCommit,
        orientation,
        value
      })
    );
  }
);
var useClasses22 = makeClasses((props) => ({
  slider: __spreadProps(__spreadValues(__spreadValues({
    color: props.color,
    "& .MuiSlider-markLabel": {
      top: props.orientation === "horizontal" ? -10 : void 0,
      fontSize: "0.65em",
      fontWeight: 600
    },
    "& .MuiSlider-thumb": {
      borderRadius: "0.5rem",
      height: props.orientation === "vertical" ? 4 : 18,
      width: props.orientation === "vertical" ? 18 : 4
    },
    flex: props.flex,
    height: props.height
  }, makeMargins(props.margins)), makePadding(props.padding)), {
    width: props.width
  })
}));

// trabecula/components/inputs/time-input.tsx
var import_react21 = require("react");
var import_x_date_pickers2 = require("@mui/x-date-pickers");
var import_AdapterDayjs2 = require("@mui/x-date-pickers/AdapterDayjs");
var import_TimePicker = require("@mui/x-date-pickers/TimePicker");
var import_jsx_runtime46 = require("react/jsx-runtime");
var TimeInput = (_a) => {
  var _b = _a, {
    inputProps = {},
    label,
    labelProps = {},
    setValue,
    slotProps = {},
    value,
    viewProps = {},
    width
  } = _b, timePickerProps = __objRest(_b, [
    "inputProps",
    "label",
    "labelProps",
    "setValue",
    "slotProps",
    "value",
    "viewProps",
    "width"
  ]);
  const [timeValue, setTimeValue] = (0, import_react21.useState)(
    (value == null ? void 0 : value.length) ? (0, import_dayjs.default)(value, TIME_FORMAT) : null
  );
  (0, import_react21.useEffect)(() => {
    if (value == null ? void 0 : value.length) setTimeValue((0, import_dayjs.default)(value, TIME_FORMAT));
    else setTimeValue(null);
  }, [value]);
  const handleChange = (val) => {
    setTimeValue(val);
    if (val === null) setValue == null ? void 0 : setValue("");
    else if (val.isValid()) setValue == null ? void 0 : setValue(val.format(TIME_FORMAT));
  };
  const textFieldProps = __spreadProps(__spreadValues(__spreadValues({}, inputProps), slotProps == null ? void 0 : slotProps.textField), {
    header: label,
    headerProps: labelProps,
    width
  });
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_x_date_pickers2.LocalizationProvider, { dateAdapter: import_AdapterDayjs2.AdapterDayjs, children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(View, __spreadProps(__spreadValues({}, viewProps), { width, children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
    import_TimePicker.TimePicker,
    __spreadProps(__spreadValues({}, timePickerProps), {
      value: timeValue,
      onChange: handleChange,
      slots: { textField: PickerField },
      slotProps: __spreadProps(__spreadValues({}, slotProps), {
        textField: textFieldProps
      })
    })
  ) })) });
};
var TIME_FORMAT = "HH:mm:ss";

// trabecula/components/kanban/kanban.tsx
var import_react22 = require("react");
var import_jsx_runtime47 = require("react/jsx-runtime");
var COLUMN_DRAG_TYPE = "trabecula/kanban-column";
var MIN_COLUMN_WIDTH = 192;
var Kanban = Comp(
  ({
    columns,
    labels,
    onAddCard,
    onChangeColumnColor,
    onMoveCard,
    onMoveColumn,
    onOpenCard,
    onRemoveColumn,
    onRenameColumn,
    onResizeColumn,
    onSortColumnByPriority
  }) => {
    const [columnResize, setColumnResize] = (0, import_react22.useState)(null);
    const [resizeWidth, setResizeWidth] = (0, import_react22.useState)(null);
    const labelsById = new Map(labels.map((label) => [label.id, label]));
    (0, import_react22.useEffect)(() => {
      if (!columnResize) return;
      const bodyCursor = document.body.style.cursor;
      const bodyUserSelect = document.body.style.userSelect;
      let width = null;
      const handlePointerMove = (event) => {
        width = Math.max(
          MIN_COLUMN_WIDTH,
          Math.round(columnResize.startWidth + event.clientX - columnResize.startClientX)
        );
        setResizeWidth(width);
      };
      const handlePointerUp = () => {
        if (width !== null) onResizeColumn(columnResize.id, width);
        setColumnResize(null);
        setResizeWidth(null);
      };
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("pointermove", handlePointerMove);
      document.addEventListener("pointerup", handlePointerUp);
      return () => {
        document.body.style.cursor = bodyCursor;
        document.body.style.userSelect = bodyUserSelect;
        document.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerup", handlePointerUp);
      };
    }, [columnResize]);
    const handleResizeReset = (columnId) => onResizeColumn(columnId, null);
    const handleResizeStart = (id, startWidth, startClientX) => {
      if (startWidth) setColumnResize({ id, startClientX, startWidth });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
      SortableList,
      {
        row: true,
        hasHandles: true,
        dragType: COLUMN_DRAG_TYPE,
        items: columns.map((column) => {
          const width = column.id === (columnResize == null ? void 0 : columnResize.id) && resizeWidth !== null ? resizeWidth : column.width;
          return {
            flex: width ? "none" : "1 1 0",
            id: column.id,
            node: /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
              KanbanColumn,
              {
                column,
                labelsById,
                width,
                onAddCard,
                onChangeColor: onChangeColumnColor,
                onMoveCard,
                onOpenCard,
                onRemove: onRemoveColumn,
                onRename: onRenameColumn,
                onResizeReset: onResizeColumn ? handleResizeReset : void 0,
                onResizeStart: onResizeColumn ? handleResizeStart : void 0,
                onSortByPriority: onSortColumnByPriority
              }
            )
          };
        }),
        noItemsText: "No columns",
        onMove: onMoveColumn,
        flex: 1,
        minHeight: 0,
        overflow: "auto hidden",
        padding: { all: "0.5rem" },
        spacing: "0.5rem"
      }
    );
  }
);

// trabecula/components/kanban/kanban-card.tsx
var import_jsx_runtime48 = require("react/jsx-runtime");
var KanbanCard = Comp(({ card, labelsById, onOpen }) => {
  const { css } = useClasses23(null);
  const labels = card.labelIds.map((id) => labelsById.get(id)).filter(Boolean);
  const priority = card.priority ? KANBAN_PRIORITY_META[card.priority] : null;
  const handleClick = () => onOpen(card.id);
  const handleExtraClick = (event) => event.stopPropagation();
  return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(
    Card,
    {
      onClick: handleClick,
      cursor: "pointer",
      padding: { all: "0.4rem" },
      spacing: "0.3rem",
      bgColor: colors.foregroundCard,
      children: [
        labels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(View, { row: true, wrap: "wrap", className: css.labels, children: labels.map((label) => {
          var _a;
          return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Chip2, { label: label.label, bgColor: (_a = label.color) != null ? _a : void 0 }, label.id);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(View, { row: true, align: "center", spacing: "0.3rem", children: [
          priority && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(TooltipWrapper, { tooltip: priority.label, children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Icon, { name: priority.icon, color: priority.color, size: "1.2em" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Text, { minWidth: 0, overflowWrap: "anywhere", whiteSpace: "normal", children: card.title })
        ] }),
        card.notes && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Text, { preset: "sub-text", whiteSpace: "pre-wrap", className: css.notes, children: card.notes }),
        card.extra && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(View, { onClick: handleExtraClick, children: card.extra })
      ]
    }
  );
});
var useClasses23 = makeClasses({
  labels: {
    gap: "0.2rem"
  },
  notes: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 3,
    overflow: "hidden"
  }
});

// trabecula/components/kanban/kanban-card-editor.tsx
var import_react23 = require("react");

// trabecula/components/kanban/kanban-priorities.ts
var KANBAN_PRIORITY_META = {
  high: { color: colors.custom.orange, icon: "KeyboardArrowUp", label: "High" },
  highest: { color: colors.custom.red, icon: "KeyboardDoubleArrowUp", label: "Highest" },
  low: { color: colors.custom.blue, icon: "KeyboardArrowDown", label: "Low" },
  lowest: { color: colors.palette.sky[300], icon: "KeyboardDoubleArrowDown", label: "Lowest" },
  medium: { color: colors.custom.yellow, icon: "DragHandle", label: "Medium" }
};

// trabecula/components/kanban/kanban-card-editor.tsx
var import_jsx_runtime49 = require("react/jsx-runtime");
var PRIORITY_OPTIONS = KANBAN_PRIORITIES.map((priority) => ({
  label: KANBAN_PRIORITY_META[priority].label,
  value: priority
}));
var KanbanCardEditor = Comp(
  ({
    children,
    isLoading,
    isNew = false,
    labelIds,
    labels,
    notes,
    onAddLabel,
    onCancel,
    onChangeLabel,
    onDelete,
    onRemoveLabel,
    onSave,
    priority,
    setLabelIds,
    setNotes,
    setPriority,
    setTitle,
    title
  }) => {
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = (0, import_react23.useState)(false);
    const [isConfirmRemoveLabelOpen, setIsConfirmRemoveLabelOpen] = (0, import_react23.useState)(false);
    const [labelToRemove, setLabelToRemove] = (0, import_react23.useState)(null);
    const confirmRemoveLabel = () => __async(null, null, function* () {
      onRemoveLabel(labelToRemove.id);
      return true;
    });
    const handleDelete = () => setIsConfirmDeleteOpen(true);
    const handleRemoveLabel = (label) => {
      setLabelToRemove(label);
      setIsConfirmRemoveLabelOpen(true);
    };
    const toggleLabel = (id, isChecked) => setLabelIds(isChecked ? [...labelIds, id] : labelIds.filter((labelId) => labelId !== id));
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(Modal.Container, { isLoading, onClose: onCancel, height: "auto", width: "64rem", children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Modal.Header, { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Text, { preset: "title", children: isNew ? "Add Card" : "Edit Card" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Modal.Content, { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(View, { row: true, align: "flex-start", spacing: "0.5rem", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(View, { column: true, flex: 2, minWidth: 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
            Input,
            {
              placeholder: "Title",
              value: title,
              setValue: setTitle,
              borders: { bottom: "none" },
              borderRadiuses: { bottom: 0 },
              autoFocus: true
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
            Input,
            {
              placeholder: "Notes",
              value: notes,
              setValue: setNotes,
              borderRadiuses: { top: 0 },
              multiline: true,
              minRows: 12
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(View, { column: true, flex: 1, minWidth: 0, spacing: "0.5rem", children: [
          setPriority && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Card, { header: "Priority", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
            Dropdown,
            {
              options: PRIORITY_OPTIONS,
              value: priority,
              setValue: setPriority,
              dense: true
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(Card, { header: "Labels", spacing: "0.3rem", children: [
            labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(View, { row: true, align: "center", spacing: "0.5rem", children: [
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
                Checkbox,
                {
                  checked: labelIds.includes(label.id),
                  setChecked: (isChecked) => toggleLabel(label.id, isChecked),
                  flex: "none",
                  width: "auto"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
                Input,
                {
                  value: label.label,
                  setValue: (value) => onChangeLabel(label.id, { label: value }),
                  dense: true
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
                ColorPicker,
                {
                  value: label.color,
                  setValue: (color) => onChangeLabel(label.id, { color }),
                  swatches: colors.swatches,
                  dense: true
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
                IconButton,
                {
                  name: "Delete",
                  tooltip: "Remove Label",
                  onClick: () => handleRemoveLabel(label)
                }
              )
            ] }, label.id)),
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Button, { text: "Add Label", icon: "Add", onClick: onAddLabel })
          ] }),
          children
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(Modal.Footer, { children: [
        !isNew && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Button, { text: "Delete", icon: "Delete", onClick: handleDelete, color: colors.custom.red }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Button, { text: "Cancel", icon: "Close", onClick: onCancel }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Button, { text: "Save", icon: "Save", onClick: onSave, disabled: !title.trim() })
      ] }),
      isConfirmDeleteOpen && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
        ConfirmModal,
        {
          headerText: "Delete Card",
          subText: "Delete this card?",
          onConfirm: onDelete,
          setVisible: setIsConfirmDeleteOpen
        }
      ),
      isConfirmRemoveLabelOpen && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
        ConfirmModal,
        {
          headerText: "Remove Label",
          subText: `Remove ${labelToRemove.label} from every card?`,
          confirmText: "Remove",
          onConfirm: confirmRemoveLabel,
          setVisible: setIsConfirmRemoveLabelOpen
        }
      )
    ] });
  }
);

// trabecula/components/kanban/kanban-column.tsx
var import_react24 = require("react");
var import_jsx_runtime50 = require("react/jsx-runtime");
var CARD_DRAG_TYPE = "trabecula/kanban-card";
var KanbanColumn = Comp(
  ({
    column,
    labelsById,
    onAddCard,
    onChangeColor,
    onMoveCard,
    onOpenCard,
    onRemove,
    onRename,
    onResizeReset,
    onResizeStart,
    onSortByPriority,
    width
  }) => {
    var _a;
    const { css } = useClasses24(null);
    const [draftTitle, setDraftTitle] = (0, import_react24.useState)(null);
    const [isColorOpen, setIsColorOpen] = (0, import_react24.useState)(false);
    const [isConfirmRemoveOpen, setIsConfirmRemoveOpen] = (0, import_react24.useState)(false);
    const cardCount = column.cards.length;
    const textColor = column.color ? getContrastText(column.color) : void 0;
    const confirmRemove = () => __async(null, null, function* () {
      onRemove(column.id);
      return true;
    });
    const handleAddCard = () => onAddCard(column.id);
    const handleColorChange = (color) => onChangeColor(column.id, color);
    const handleOpenColor = (onClose) => {
      onClose();
      setIsColorOpen(true);
    };
    const handleRemove = (onClose) => {
      onClose();
      if (cardCount > 0) setIsConfirmRemoveOpen(true);
      else onRemove(column.id);
    };
    const handleRenameBlur = (event) => {
      const title = event.target.value.trim();
      if (title && title !== column.title) onRename(column.id, title);
      setDraftTitle(null);
    };
    const handleRenameKeyDown = (event) => {
      if (event.key === "Enter") event.target.blur();
    };
    const handleResizeReset = () => onResizeReset(column.id);
    const handleResizeStart = (event) => {
      var _a2, _b;
      event.preventDefault();
      event.stopPropagation();
      onResizeStart(column.id, (_b = (_a2 = event.currentTarget.parentElement) == null ? void 0 : _a2.offsetWidth) != null ? _b : 0, event.clientX);
    };
    const handleSortByPriority = (onClose) => {
      onClose();
      onSortByPriority(column.id);
    };
    const handleStartRename = (onClose) => {
      onClose();
      setDraftTitle(column.title);
    };
    const renderColorAnchor = (_onOpen, setAnchorRef) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(View, { ref: setAnchorRef });
    return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(import_jsx_runtime50.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
        Card,
        {
          flex: 1,
          minHeight: 0,
          minWidth: width ? void 0 : "16rem",
          width: width ? `${width}px` : "100%",
          overflow: "hidden",
          padding: { all: 0 },
          headerProps: __spreadProps(__spreadValues({}, column.color ? { bgColor: column.color } : {}), {
            flex: "none",
            minHeight: 40,
            padding: { all: "0 0.3rem" }
          }),
          header: draftTitle !== null ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
            Input,
            {
              value: draftTitle,
              setValue: setDraftTitle,
              onBlur: handleRenameBlur,
              onKeyDown: handleRenameKeyDown,
              autoFocus: true,
              dense: true
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(View, { row: true, flex: 1, align: "center", minWidth: 0, children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
              SortableHandle,
              {
                row: true,
                flex: 1,
                align: "center",
                minWidth: 0,
                spacing: "0.3rem",
                padding: { left: "0.3rem" },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(Text, { color: textColor, flex: 1, minWidth: 0, children: column.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(Chip2, { label: Fmt.commas(cardCount), width: "3rem" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
              IconButton,
              {
                name: "Add",
                tooltip: "Add Card",
                color: textColor,
                onClick: handleAddCard
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(MenuButton, { tooltip: "More Actions", color: textColor, keepMounted: false, children: (onClose) => [
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
                ListItem,
                {
                  text: "Rename",
                  icon: "Edit",
                  onClick: () => handleStartRename(onClose)
                },
                "rename"
              ),
              onChangeColor && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
                ListItem,
                {
                  text: "Color",
                  icon: "Palette",
                  onClick: () => handleOpenColor(onClose)
                },
                "color"
              ),
              onSortByPriority && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
                ListItem,
                {
                  text: "Sort by Priority",
                  icon: "Sort",
                  onClick: () => handleSortByPriority(onClose)
                },
                "sort"
              ),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
                ListItem,
                {
                  text: "Remove",
                  icon: "Delete",
                  color: colors.custom.red,
                  iconProps: { color: colors.custom.red },
                  onClick: () => handleRemove(onClose)
                },
                "remove"
              )
            ] }),
            onChangeColor && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
              ColorPicker,
              {
                value: (_a = column.color) != null ? _a : null,
                setValue: handleColorChange,
                swatches: colors.swatches,
                menuProps: {
                  button: renderColorAnchor,
                  isOpen: isColorOpen,
                  setIsOpen: setIsColorOpen
                }
              }
            )
          ] }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
              SortableList,
              {
                dragType: CARD_DRAG_TYPE,
                listId: column.id,
                items: column.cards.map((card) => ({
                  id: card.id,
                  node: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(KanbanCard, { card, labelsById, onOpen: onOpenCard })
                })),
                onMove: onMoveCard,
                flex: 1,
                minHeight: 0,
                overflow: "hidden auto",
                padding: { all: "0.3rem" },
                spacing: "0.3rem"
              }
            ),
            isConfirmRemoveOpen && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
              ConfirmModal,
              {
                headerText: "Remove Column",
                subText: `Remove ${column.title} and its ${getCountLabel(cardCount, "card")}?`,
                confirmText: "Remove",
                onConfirm: confirmRemove,
                setVisible: setIsConfirmRemoveOpen
              }
            )
          ]
        }
      ),
      onResizeStart && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
        View,
        {
          className: css.resizeHandle,
          cursor: "col-resize",
          position: "absolute",
          onDoubleClick: handleResizeReset,
          onPointerDown: handleResizeStart
        }
      )
    ] });
  }
);
var useClasses24 = makeClasses({
  resizeHandle: {
    bottom: 0,
    right: "-0.45rem",
    top: 0,
    width: "0.4rem",
    "&:hover": {
      background: colors.custom.blue
    }
  }
});

// trabecula/components/list/detail-rows.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
var DetailRows = ({ labelWidth = "8rem", rows }) => {
  const { css } = useClasses25({ labelWidth });
  return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(View, { className: css.table, children: rows.map(({ label, value }, i) => /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(View, { className: css.row, children: [
    typeof label === "string" ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Text, { className: css.label, children: label }) : label,
    typeof value === "string" ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Text, { noWrap: true, tooltip: value, children: value }) : value
  ] }, `${i}-${label}`)) });
};
var useClasses25 = makeClasses((props) => ({
  label: {
    flexShrink: 0,
    marginRight: "1rem",
    width: props.labelWidth,
    color: colors.custom.blue,
    fontWeight: "bold",
    whiteSpace: "nowrap"
  },
  row: {
    display: "flex",
    flexFlow: "row nowrap"
  },
  table: {
    display: "flex",
    flexFlow: "column nowrap",
    padding: "0.5rem"
  }
}));

// trabecula/components/list/list.tsx
var import_material12 = require("@mui/material");
var import_jsx_runtime52 = require("react/jsx-runtime");
var List2 = (_a) => {
  var _b = _a, {
    children,
    className,
    dividerColor = colors.border,
    noDividers = false
  } = _b, props = __objRest(_b, [
    "children",
    "className",
    "dividerColor",
    "noDividers"
  ]);
  const { css, cx } = useClasses26({ dividerColor, noDividers });
  return /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_material12.List, __spreadProps(__spreadValues({ className: cx(css.list, className) }, props), { children }));
};
var useClasses26 = makeClasses((props) => ({
  list: {
    padding: 0,
    "& > *:not(:last-child)": {
      borderBottom: props.noDividers ? void 0 : `1px solid ${props.dividerColor}`
    }
  }
}));

// trabecula/components/list/list-item.tsx
var import_material13 = require("@mui/material");
var import_jsx_runtime53 = require("react/jsx-runtime");
var DEFAULT_ICON_END_MARGINS = { left: "1em" };
var DEFAULT_ICON_MARGINS = { right: "1em" };
var ListItem = (_a) => {
  var _b = _a, {
    children,
    className,
    color,
    icon,
    iconEnd,
    iconEndMargins,
    iconMargins,
    iconProps,
    onClick,
    text
  } = _b, props = __objRest(_b, [
    "children",
    "className",
    "color",
    "icon",
    "iconEnd",
    "iconEndMargins",
    "iconMargins",
    "iconProps",
    "onClick",
    "text"
  ]);
  iconMargins = __spreadValues(__spreadValues({}, DEFAULT_ICON_MARGINS), iconMargins);
  iconEndMargins = __spreadValues(__spreadValues({}, DEFAULT_ICON_END_MARGINS), iconEndMargins);
  const { css, cx } = useClasses27({ color });
  const content = /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(import_jsx_runtime53.Fragment, { children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_material13.ListItemIcon, { className: css.icon, children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Icon, __spreadProps(__spreadValues({}, iconProps), { name: icon, margins: iconMargins })) }),
    /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_material13.ListItemText, { className: css.text, children: text }),
    iconEnd && /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_material13.ListItemIcon, { className: css.icon, children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Icon, { name: iconEnd, margins: iconEndMargins }) })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(
    TooltipWrapper,
    {
      tooltip: children,
      tooltipProps: {
        arrow: false,
        bgColor: colors.overlay,
        borderColor: colors.overlay,
        padding: 0,
        placement: "right-start",
        slotProps: { popper: { className: css.tooltipPopper } }
      },
      children: onClick ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(
        import_material13.ListItemButton,
        __spreadProps(__spreadValues({
          component: "li",
          onClick
        }, props), {
          className: cx(css.root, className),
          children: content
        })
      ) : /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_material13.ListItem, __spreadProps(__spreadValues({}, props), { className: cx(css.root, className), children: content }))
    }
  );
};
var useClasses27 = makeClasses((props) => ({
  icon: {
    minWidth: 0
  },
  root: {
    padding: "0.1rem 0.8rem",
    "&:not(:last-child)": {
      borderBottom: `1px solid ${colors.border}`
    }
  },
  text: {
    color: props.color
  },
  tooltipPopper: {
    marginLeft: "-0.75rem !important"
  }
}));

// trabecula/components/list/sortable-list/sortable-handle.tsx
var import_jsx_runtime54 = require("react/jsx-runtime");
var SortableHandle = Comp((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  const { css, cx } = useHandleClasses(null);
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
    View,
    __spreadProps(__spreadValues({}, props), {
      ref,
      draggable: true,
      className: cx(css.handle, className),
      "data-sortable-handle": true
    })
  );
});
var useHandleClasses = makeClasses({
  handle: {
    cursor: "grab"
  }
});

// trabecula/components/list/sortable-list/sortable-list.tsx
var import_react25 = require("react");
var import_jsx_runtime55 = require("react/jsx-runtime");
var HANDLE_SELECTOR = "[data-sortable-handle]";
var SortableList = Comp(
  (_a) => {
    var _b = _a, {
      className,
      dragType,
      hasHandles = false,
      isDisabled = false,
      items,
      listId = "",
      noItemsText,
      onMove,
      row = false
    } = _b, viewProps = __objRest(_b, [
      "className",
      "dragType",
      "hasHandles",
      "isDisabled",
      "items",
      "listId",
      "noItemsText",
      "onMove",
      "row"
    ]);
    const { css, cx } = useClasses28({ row });
    const [dropIndex, setDropIndex] = (0, import_react25.useState)(null);
    const listRef = (0, import_react25.useRef)(null);
    const isEmptyTarget = dropIndex !== null && items.length === 0;
    const getDropIndex = (event) => {
      const elements = [...listRef.current.querySelectorAll(":scope > [data-sortable-id]")];
      const index = elements.findIndex((element) => {
        const rect = element.getBoundingClientRect();
        return row ? event.clientX < rect.left + rect.width / 2 : event.clientY < rect.top + rect.height / 2;
      });
      return index < 0 ? elements.length : index;
    };
    const getIsListDrag = (event) => !isDisabled && event.dataTransfer.types.includes(dragType);
    const handleDragLeave = (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setDropIndex(null);
    };
    const handleDragOver = (event) => {
      if (!getIsListDrag(event)) return;
      event.preventDefault();
      event.stopPropagation();
      event.dataTransfer.dropEffect = "move";
      setDropIndex(getDropIndex(event));
    };
    const handleDragStart = (event, id) => {
      if (hasHandles && !event.target.closest(HANDLE_SELECTOR)) return;
      event.stopPropagation();
      if (isDisabled) event.preventDefault();
      else {
        const rect = event.currentTarget.getBoundingClientRect();
        const data = { id, listId };
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData(dragType, JSON.stringify(data));
        event.dataTransfer.setDragImage(
          event.currentTarget,
          event.clientX - rect.left,
          event.clientY - rect.top
        );
      }
    };
    const handleDrop = (event) => {
      if (!getIsListDrag(event)) return;
      event.preventDefault();
      event.stopPropagation();
      const { id, listId: fromListId } = JSON.parse(event.dataTransfer.getData(dragType));
      const index = getDropIndex(event);
      const fromIndex = fromListId === listId ? items.findIndex((item) => item.id === id) : -1;
      const toIndex = fromIndex >= 0 && fromIndex < index ? index - 1 : index;
      setDropIndex(null);
      if (toIndex !== fromIndex) onMove({ fromListId, id, toIndex, toListId: listId });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
      View,
      __spreadProps(__spreadValues({}, viewProps), {
        ref: listRef,
        row,
        column: !row,
        onDragLeave: handleDragLeave,
        onDragOver: handleDragOver,
        onDrop: handleDrop,
        className: cx(isEmptyTarget && css.emptyTarget, className),
        children: items.length === 0 && noItemsText ? /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(CenteredText, { text: noItemsText }) : items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
          View,
          {
            flex: item.flex,
            draggable: !hasHandles && !isDisabled,
            onDragStart: (event) => handleDragStart(event, item.id),
            className: cx(
              css.item,
              dropIndex === index && css.dropBefore,
              dropIndex === items.length && index === items.length - 1 && css.dropAfter
            ),
            "data-sortable-id": item.id,
            children: item.node
          },
          item.id
        ))
      })
    );
  }
);
var useClasses28 = makeClasses((props) => {
  const line = __spreadProps(__spreadValues({
    content: '""',
    position: "absolute"
  }, props.row ? { bottom: 0, top: 0, width: 2 } : { height: 2, left: 0, right: 0 }), {
    backgroundColor: colors.custom.blue,
    borderRadius: 1,
    pointerEvents: "none"
  });
  return {
    dropAfter: {
      "&::after": __spreadProps(__spreadValues({}, line), { [props.row ? "right" : "bottom"]: -3 })
    },
    dropBefore: {
      "&::before": __spreadProps(__spreadValues({}, line), { [props.row ? "left" : "top"]: -3 })
    },
    emptyTarget: {
      outline: `2px dashed ${colors.custom.blue}`,
      outlineOffset: -2
    },
    item: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      flex: "none"
    }
  };
});

// trabecula/components/media/icon.tsx
var import_material14 = require("@mui/material");
var import_jsx_runtime56 = require("react/jsx-runtime");
var import_react26 = require("react");
var Icon = (_a) => {
  var _b = _a, {
    className,
    color = "inherit",
    layers,
    margins,
    name,
    rotation,
    size,
    style,
    viewProps = {}
  } = _b, props = __objRest(_b, [
    "className",
    "color",
    "layers",
    "margins",
    "name",
    "rotation",
    "size",
    "style",
    "viewProps"
  ]);
  var _a2;
  const { css, cx } = useClasses29({
    color,
    hasLayers: !!(layers == null ? void 0 : layers.length),
    layers,
    layerSize: size != null ? size : (_a2 = layers == null ? void 0 : layers[0]) == null ? void 0 : _a2.size,
    rotation,
    size
  });
  return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(View, __spreadProps(__spreadValues({ column: true, margins, className: cx(css.root, className) }, viewProps), { children: (layers == null ? void 0 : layers.length) ? layers.map((layer, i) => /* @__PURE__ */ (0, import_react26.createElement)(
    import_material14.Icon,
    __spreadProps(__spreadValues({}, props), {
      baseClassName: getIconClassName(layer.name),
      key: `${layer.name}-${i}`,
      className: css.layer,
      "data-icon-layer": i
    }),
    ICON_LIGATURES[layer.name]
  )) : name ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
    import_material14.Icon,
    __spreadProps(__spreadValues({}, props), {
      baseClassName: getIconClassName(name),
      className: css.icon,
      style: style && __spreadProps(__spreadValues({}, style), { color, fontSize: size }),
      children: ICON_LIGATURES[name]
    })
  ) : "" }));
};
var getIconClassName = (name) => name in COUNTRY_FLAG_LIGATURES ? "country-flags" : "material-icons";
var defaultCssValue = (value) => value === void 0 ? "0" : typeof value === "number" ? `${value}px` : value;
var makeLayerTransform = ({ rotation, x, y }) => {
  const offsetX = defaultCssValue(x);
  const offsetY = defaultCssValue(y);
  const rotate = rotation !== void 0 ? ` rotate(${rotation}deg)` : "";
  return `translate(-50%, -50%) translate(${offsetX}, ${offsetY})${rotate}`;
};
var useClasses29 = makeClasses((props) => {
  var _a;
  const rootSize = !props.hasLayers ? void 0 : defaultCssValue(props.layerSize);
  return {
    icon: {
      "&.MuiIcon-root": {
        color: props.color,
        fontSize: props.size
      }
    },
    layer: {
      left: "50%",
      position: "absolute",
      top: "50%"
    },
    root: __spreadProps(__spreadValues({}, Object.fromEntries(
      ((_a = props.layers) != null ? _a : []).map((layer, index) => {
        var _a2, _b;
        return [
          `& > [data-icon-layer="${index}"]`,
          {
            color: (_a2 = layer.color) != null ? _a2 : props.color,
            fontSize: (_b = layer.size) != null ? _b : props.size,
            transform: makeLayerTransform(layer)
          }
        ];
      })
    )), {
      alignItems: props.hasLayers ? "center" : void 0,
      height: rootSize,
      justifyContent: "center",
      position: props.hasLayers ? "relative" : void 0,
      transform: props.rotation !== void 0 ? `rotate(${props.rotation}deg)` : void 0,
      transition: "all 200ms ease-in-out",
      width: rootSize
    })
  };
});

// trabecula/components/modals/confirm-modal.tsx
var import_react27 = require("react");
var import_jsx_runtime57 = require("react/jsx-runtime");
var ConfirmModal = ({
  cancelColor,
  cancelIcon = "Close",
  cancelText = "Cancel",
  children,
  confirmColor = colors.custom.red,
  confirmIcon = "Delete",
  confirmText = "Delete",
  headerText = "Confirm Delete",
  height = "25rem",
  onCancel,
  onConfirm,
  setVisible,
  subText,
  width = "25rem"
}) => {
  const [isLoading, setIsLoading] = (0, import_react27.useState)(false);
  const handleClose = () => setVisible(false);
  const handleCancel = () => {
    if (!isLoading) {
      onCancel == null ? void 0 : onCancel();
      handleClose();
    }
  };
  const handleConfirm = () => __async(null, null, function* () {
    var _a;
    if (!isLoading) {
      setIsLoading(true);
      try {
        const success = yield onConfirm();
        if (success) handleClose();
      } catch (error) {
        toast.error((_a = error == null ? void 0 : error.message) != null ? _a : String(error));
      } finally {
        setIsLoading(false);
      }
    }
  });
  return /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Modal.Container, { isLoading, onClose: handleCancel, height, width, children: [
    /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(Modal.Header, { children: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(Text, { preset: "title", children: headerText }) }),
    /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Modal.Content, { align: "center", justify: "center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(Icon, { name: confirmIcon, color: confirmColor, size: "5rem" }),
      (subText == null ? void 0 : subText.length) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(Text, { fontSize: "1.3em", textAlign: "center", whiteSpace: "normal", children: subText }) : null,
      children
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Modal.Footer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
        Button,
        {
          text: cancelText,
          icon: cancelIcon,
          color: cancelColor,
          onClick: handleCancel,
          disabled: isLoading
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
        Button,
        {
          text: confirmText,
          icon: confirmIcon,
          color: confirmColor,
          onClick: handleConfirm,
          disabled: isLoading
        }
      )
    ] })
  ] });
};

// trabecula/components/modals/modal/container.tsx
var import_react29 = require("react");
var import_material16 = require("@mui/material");

// trabecula/components/modals/modal/container/draggable-paper.tsx
var import_react28 = require("react");
var import_react_draggable = __toESM(require("react-draggable"));
var import_material15 = require("@mui/material");
var import_jsx_runtime58 = require("react/jsx-runtime");
var DraggablePaper = (props) => {
  const { css, cx } = useDraggableClasses(null);
  const ref = (0, import_react28.useRef)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_react_draggable.default, { nodeRef: ref, cancel: '[class*="MuiDialogContent-root"]', children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_material15.Paper, __spreadProps(__spreadValues({}, props), { ref, className: cx(props.className, css.draggable) })) });
};
var useDraggableClasses = makeClasses({
  draggable: {
    cursor: "grab",
    "& .MuiDialogContent-root": {
      cursor: "initial"
    }
  }
});

// trabecula/components/modals/modal/container.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
var ModalGroupContext = (0, import_react29.createContext)(void 0);
var Container = (_a) => {
  var _b = _a, {
    children,
    className,
    closeOnBackdrop = true,
    draggable = false,
    height,
    isLoading,
    keepMounted = false,
    margin = "20px",
    maxHeight,
    maxWidth,
    onClose,
    scroll = "paper",
    visible = true,
    width
  } = _b, props = __objRest(_b, [
    "children",
    "className",
    "closeOnBackdrop",
    "draggable",
    "height",
    "isLoading",
    "keepMounted",
    "margin",
    "maxHeight",
    "maxWidth",
    "onClose",
    "scroll",
    "visible",
    "width"
  ]);
  const group = (0, import_react29.useContext)(ModalGroupContext);
  const { css, cx } = useClasses30({ height, margin, maxHeight, maxWidth, width });
  const [ownerGroup, setOwnerGroup] = (0, import_react29.useState)(group);
  if (!visible && ownerGroup !== group) setOwnerGroup(group);
  const isGroupActive = ownerGroup === group;
  const handleClose = (_, reason) => {
    if (reason !== "backdropClick" || closeOnBackdrop) onClose == null ? void 0 : onClose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)(
    import_material16.Dialog,
    __spreadProps(__spreadValues({}, props), {
      keepMounted: keepMounted || !isGroupActive,
      scroll,
      PaperComponent: draggable ? DraggablePaper : void 0,
      open: visible && isGroupActive,
      onClose: handleClose,
      className: cx(css.modal, className),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(LoadingOverlay, { isLoading }),
        children
      ]
    })
  );
};
var useClasses30 = makeClasses((props) => {
  var _a, _b;
  return {
    modal: {
      "& .MuiDialog-paper": {
        position: "relative",
        margin: props.margin,
        maxHeight: (_a = props.maxHeight) != null ? _a : `calc(100% - 2 * ${props.margin})`,
        maxWidth: (_b = props.maxWidth) != null ? _b : `calc(100% - 2 * ${props.margin})`,
        height: props.height,
        width: props.width,
        background: colors.background,
        border: `1px solid ${colors.border}`,
        overflow: "hidden"
      }
    }
  };
});

// trabecula/components/modals/modal/content.tsx
var import_material17 = require("@mui/material");
var import_jsx_runtime60 = require("react/jsx-runtime");
var Content = (_a) => {
  var _b = _a, {
    children,
    className,
    dividers = true,
    overflow = "auto",
    padding,
    position = "relative"
  } = _b, viewProps = __objRest(_b, [
    "children",
    "className",
    "dividers",
    "overflow",
    "padding",
    "position"
  ]);
  const { css } = useClasses31(null);
  padding = __spreadValues({ all: `${dividers ? "0.5rem" : "0.2rem"} 1rem` }, padding);
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_material17.DialogContent, { dividers, className: css.content, children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
    View,
    __spreadProps(__spreadValues({
      column: true,
      flex: 1,
      spacing: "0.5rem",
      width: "100%",
      height: "100%",
      className,
      overflow,
      padding,
      position
    }, viewProps), {
      children
    })
  ) });
};
var useClasses31 = makeClasses({
  content: {
    display: "flex",
    padding: 0
  }
});

// trabecula/components/modals/modal/footer.tsx
var import_material18 = require("@mui/material");
var import_jsx_runtime61 = require("react/jsx-runtime");
var Footer = (_a) => {
  var _b = _a, { children, uniformWidth = "10rem" } = _b, props = __objRest(_b, ["children", "uniformWidth"]);
  return /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(import_material18.DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
    UniformList,
    __spreadProps(__spreadValues({
      row: true,
      justify: "center",
      spacing: "0.5rem",
      width: "100%",
      uniformWidth
    }, props), {
      children
    })
  ) });
};

// trabecula/components/modals/modal/header.tsx
var import_material19 = require("@mui/material");
var import_jsx_runtime62 = require("react/jsx-runtime");
var Header = ({
  children,
  className,
  justify = "center",
  leftNode,
  rightNode
}) => {
  const { css, cx } = useClasses32({ justify });
  return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_material19.DialogTitle, { className: cx(css.root, className), children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(HeaderContent, { leftNode, rightNode, children }) });
};
var useClasses32 = makeClasses((props) => ({
  root: {
    display: "flex",
    flexDirection: "row",
    justifyContent: props.justify,
    alignItems: "center",
    padding: "0.5rem 1rem",
    textAlign: "center"
  }
}));

// trabecula/components/modals/modal/index.ts
var Modal = {
  Container,
  Content,
  Footer,
  Header
};

// trabecula/components/progress/bar.tsx
var import_material20 = require("@mui/material");
var import_jsx_runtime63 = require("react/jsx-runtime");
var ProgressBar = Comp((props) => {
  var _a, _b, _c, _d, _e;
  const minWidth = (props == null ? void 0 : props.minWidth) || "2em";
  const { css } = useClasses33(null);
  return /* @__PURE__ */ (0, import_jsx_runtime63.jsxs)(View, __spreadProps(__spreadValues({ row: true, flex: 1, align: "center", spacing: "1rem" }, props.viewProps), { children: [
    props.withText ? /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
      Chip2,
      {
        label: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(Text, { minWidth, textAlign: "center", children: props.numerator > -1 ? (_b = (_a = props.numeratorFormatter) == null ? void 0 : _a.call(props, props.numerator)) != null ? _b : props.numerator : "--" }),
        denominator: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(Text, { minWidth, textAlign: "center", children: props.denominator > -1 ? (_d = (_c = props.denominatorFormatter) == null ? void 0 : _c.call(props, props.denominator)) != null ? _d : props.denominator : "--" })
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
      import_material20.LinearProgress,
      {
        "aria-label": props["aria-label"],
        "aria-labelledby": props["aria-labelledby"],
        variant: (_e = props.variant) != null ? _e : "determinate",
        value: Math.min(
          100,
          Math.max(0, (props.numerator || 0) / (props.denominator || 1) * 100)
        ),
        className: css.progressBar
      }
    )
  ] }));
});
var useClasses33 = makeClasses({
  progressBar: {
    flex: 1,
    backgroundColor: colors.control,
    "& .MuiLinearProgress-bar": {
      backgroundColor: colors.custom.blue
    }
  }
});

// trabecula/components/progress/circle.tsx
var import_material21 = require("@mui/material");
var import_color6 = __toESM(require("color"));
var import_jsx_runtime64 = require("react/jsx-runtime");
var ProgressCircle = Comp((props) => {
  var _a;
  const color = props.color || colors.custom.white;
  const { css } = useClasses34({
    bgColor: props.variant === "indeterminate" ? void 0 : props.bgColor || (0, import_color6.default)(color).fade(0.5).string(),
    color
  });
  return /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(View, { column: true, position: "relative", justify: "center", align: "center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(View, { column: true, position: "absolute", children: props.children }),
    /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
      import_material21.CircularProgress,
      {
        color: "inherit",
        value: props.percent || 0,
        variant: (_a = props.variant) != null ? _a : "determinate",
        size: props.size,
        className: css.circle
      }
    ),
    props.variant !== "indeterminate" && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(View, { column: true, position: "absolute", children: /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
      import_material21.CircularProgress,
      {
        color: "inherit",
        value: 100,
        variant: "determinate",
        size: props.size,
        className: css.bgCircle
      }
    ) })
  ] });
});
var useClasses34 = makeClasses((props) => ({
  bgCircle: {
    zIndex: 1,
    "& circle": { color: props.bgColor }
  },
  circle: {
    zIndex: 10,
    "& circle": { color: props.color }
  }
}));

// trabecula/components/table/data-grid.tsx
var import_react30 = require("react");
var import_jsx_runtime65 = require("react/jsx-runtime");
var DataGrid = ({
  alternatingBgColor = colors.foregroundCard,
  alternatingColors = true,
  className,
  columns,
  data,
  defaultTextPreset,
  emptyColor = colors.custom.lightBlue,
  emptyJustify = "center",
  emptyMessage = "No data available",
  expandColumnWidth = "5rem",
  expandableContent,
  getRowBgColor,
  hasPagination = false,
  hasResizableColumns = false,
  hasSearch = false,
  hasSorting = false,
  headerBorder = "1px solid #000",
  initialSort,
  isExpanded,
  isRowSelected,
  onRowClick,
  rowAlign = "start",
  rowGap = "0.5rem",
  rowPadding = { all: "0.3rem" },
  rowsPerPage = 15,
  selectedBgColor = colors.custom.blue,
  selectedTextColor = colors.custom.white,
  spacing = "0.3rem",
  textPreset = "default"
}) => {
  const [columnResize, setColumnResize] = (0, import_react30.useState)(null);
  const [columnWidths, setColumnWidths] = (0, import_react30.useState)(
    {}
  );
  const [expandedRows, setExpandedRows] = (0, import_react30.useState)(/* @__PURE__ */ new Set());
  const [page, setPage] = (0, import_react30.useState)(1);
  const [search, setSearch] = (0, import_react30.useState)("");
  const [sort, setSort] = (0, import_react30.useState)(initialSort != null ? initialSort : null);
  (0, import_react30.useEffect)(() => {
    if (isExpanded === false) setExpandedRows(/* @__PURE__ */ new Set());
  }, [isExpanded]);
  (0, import_react30.useEffect)(() => {
    if (!columnResize) return;
    const bodyCursor = document.body.style.cursor;
    const bodyUserSelect = document.body.style.userSelect;
    const handlePointerMove = (event) => {
      const width = clampDataGridColumnWidth(
        columnResize.startWidth + event.clientX - columnResize.startClientX,
        columnResize.minWidth,
        columnResize.maxWidth
      );
      setColumnWidths(
        (prev) => prev[columnResize.key] === width ? prev : __spreadProps(__spreadValues({}, prev), { [columnResize.key]: width })
      );
    };
    const handlePointerUp = () => setColumnResize(null);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    return () => {
      document.body.style.cursor = bodyCursor;
      document.body.style.userSelect = bodyUserSelect;
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, [columnResize]);
  (0, import_react30.useEffect)(() => {
    setPage(1);
  }, [data, search, sort]);
  const resizedColumns = (0, import_react30.useMemo)(
    () => columns.map((column) => {
      const width = columnWidths[column.key];
      return width === void 0 ? column : __spreadProps(__spreadValues({}, column), { width: `${width}px` });
    }),
    [columns, columnWidths]
  );
  const filteredData = (0, import_react30.useMemo)(() => {
    const indexedData = data.map((row, index) => ({ index, row }));
    const searchTerms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!searchTerms.length) return indexedData;
    const searchColumns = columns.filter((column) => column.searchable !== false);
    return indexedData.filter(({ row }) => {
      const searchText = searchColumns.map((column) => getDataGridValueText(getDataGridColumnValue(row, column, "search"))).join(" ").toLowerCase();
      return searchTerms.every((term) => searchText.includes(term));
    });
  }, [columns, data, search]);
  const sortedData = (0, import_react30.useMemo)(() => {
    if (!hasSorting || !sort) return filteredData;
    const column = columns.find(({ key }) => key === sort.key);
    if (!column || column.sortable === false) return filteredData;
    return filteredData.map((item) => ({ item, value: getDataGridColumnValue(item.row, column, "sort") })).sort((a, b) => {
      const compared = compareDataGridValues(a.value, b.value);
      return compared === 0 ? a.item.index - b.item.index : sort.direction === "asc" ? compared : -compared;
    }).map(({ item }) => item);
  }, [columns, filteredData, hasSorting, sort]);
  const pageSize = Number.isSafeInteger(rowsPerPage) && rowsPerPage > 0 ? rowsPerPage : 15;
  const pageCount = hasPagination ? Math.ceil(sortedData.length / pageSize) : 1;
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const displayedData = hasPagination ? sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sortedData;
  (0, import_react30.useEffect)(() => {
    setPage((previous) => Math.min(previous, Math.max(pageCount, 1)));
  }, [pageCount]);
  const handleSort = (column) => {
    setSort((prev) => ({
      direction: (prev == null ? void 0 : prev.key) === column.key && prev.direction === "asc" ? "desc" : "asc",
      key: column.key
    }));
  };
  const handleColumnResizeStart = (column, startWidth, startClientX) => {
    if (!startWidth) return;
    setColumnResize({
      key: column.key,
      maxWidth: column.maxWidth,
      minWidth: column.minWidth,
      startClientX,
      startWidth
    });
  };
  const renderEmptyState = () => /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(View, { display: "flex", justify: emptyJustify, children: /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(Text, { preset: textPreset, color: emptyColor, children: emptyMessage }) });
  return !data.length ? renderEmptyState() : /* @__PURE__ */ (0, import_jsx_runtime65.jsxs)(View, { column: true, spacing, width: "100%", children: [
    !hasSearch ? null : /* @__PURE__ */ (0, import_jsx_runtime65.jsxs)(View, { row: true, justify: "flex-end", align: "center", spacing: "0.5rem", width: "100%", children: [
      /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(Text, { preset: textPreset, whiteSpace: "nowrap", children: "Search all columns:" }),
      /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(Input, { dense: true, value: search, setValue: setSearch, height: "1.5rem", width: "16rem" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
      DataGridHeader,
      {
        columns: resizedColumns,
        expandableContent,
        expandColumnWidth,
        hasResizableColumns,
        hasSorting,
        headerBorder,
        onColumnResizeStart: handleColumnResizeStart,
        onSort: handleSort,
        rowGap,
        sort,
        textPreset
      }
    ),
    !displayedData.length ? renderEmptyState() : /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(View, { column: true, width: "100%", children: displayedData.map(({ index, row }, pageIndex) => /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
      DataGridRow,
      {
        alternatingBgColor,
        alternatingColors,
        className,
        columns: resizedColumns,
        defaultTextPreset: defaultTextPreset != null ? defaultTextPreset : textPreset,
        expandableContent,
        expandedRows,
        expandColumnWidth,
        getRowBgColor,
        index,
        isRowSelected,
        onRowClick,
        pageIndex,
        row,
        rowAlign,
        rowGap,
        rowPadding,
        selectedBgColor,
        selectedTextColor,
        setExpandedRows,
        textPreset
      },
      index
    )) }),
    !hasPagination ? null : /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(Pagination, { inline: true, count: pageCount, onChange: setPage, page: currentPage })
  ] });
};

// trabecula/components/table/data-grid.utils.ts
var valueCollator = new Intl.Collator(void 0, { numeric: true, sensitivity: "base" });
var dataGridCellClasses = {
  cell: {
    "& > *": {
      maxWidth: "100%",
      minWidth: "0 !important"
    }
  },
  noWrapCell: {
    "& .MuiTypography-root": {
      display: "block",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      width: "100%"
    }
  }
};
var getDataGridCellLayout = (width, minWidth, maxWidth) => {
  if (!width || width === "1fr") return { flex: 1, maxWidth, minWidth };
  else if (typeof width === "string" && width.endsWith("fr")) {
    const flex = Number(width.replace("fr", ""));
    return { flex: Number.isFinite(flex) && flex > 0 ? flex : 1, maxWidth, minWidth };
  } else {
    return {
      flex: `0 0 ${typeof width === "number" ? `${width}px` : width}`,
      maxWidth: maxWidth != null ? maxWidth : width,
      minWidth: minWidth != null ? minWidth : width,
      width
    };
  }
};
var clampDataGridColumnWidth = (width, minWidth, maxWidth) => {
  var _a;
  const minWidthPx = (_a = getDataGridPixelValue(minWidth)) != null ? _a : 40;
  const maxWidthPx = getDataGridPixelValue(maxWidth);
  return Math.min(Math.max(width, minWidthPx), maxWidthPx != null ? maxWidthPx : Number.MAX_SAFE_INTEGER);
};
var compareDataGridValues = (a, b) => {
  if (a == null && b == null) return 0;
  else if (a == null) return 1;
  else if (b == null) return -1;
  if (a instanceof Date || b instanceof Date) {
    const aTime = getTime(a);
    const bTime = getTime(b);
    if (Number.isFinite(aTime) && Number.isFinite(bTime)) return aTime - bTime;
  }
  if (typeof a === "number" && typeof b === "number") return a - b;
  else if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);
  else return valueCollator.compare(String(a), String(b));
};
var getDataGridColumnValue = (row, column, mode) => {
  if (mode === "search" && column.searchValue) return column.searchValue(row);
  else if (mode === "sort" && column.sortValue) return column.sortValue(row);
  else return row[column.key];
};
var getDataGridValueText = (value) => {
  if (value == null) return "";
  else if (value instanceof Date) return value.toISOString();
  else return String(value);
};
var getTime = (value) => {
  if (value instanceof Date) return value.getTime();
  else if (typeof value === "boolean" || value == null) return NaN;
  else return new Date(value).getTime();
};
var getDataGridPixelValue = (value) => {
  if (typeof value === "number") return value;
  else if (typeof value !== "string" || !value.endsWith("px")) return void 0;
  else {
    const parsed = Number(value.replace("px", ""));
    return Number.isFinite(parsed) ? parsed : void 0;
  }
};

// trabecula/components/table/data-grid-header.tsx
var import_react31 = require("react");
var import_jsx_runtime66 = require("react/jsx-runtime");
var DataGridHeader = ({
  columns,
  expandableContent,
  expandColumnWidth,
  hasResizableColumns,
  hasSorting,
  headerBorder,
  onColumnResizeStart,
  onSort,
  rowGap,
  sort,
  textPreset
}) => {
  const { css, cx } = useClasses35(null);
  const [hoveredColumnKey, setHoveredColumnKey] = (0, import_react31.useState)(null);
  const suppressSortClickRef = (0, import_react31.useRef)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
    View,
    {
      row: true,
      align: "flex-start",
      spacing: rowGap,
      borders: { bottom: headerBorder },
      padding: { all: "0 0.3rem 0.3rem" },
      minWidth: 0,
      width: "100%",
      children: [
        columns.map((column, columnIndex) => {
          var _a;
          const isSortable = hasSorting && column.sortable !== false;
          const isResizable = hasResizableColumns && column.resizable !== false;
          const isSorted = (sort == null ? void 0 : sort.key) === column.key;
          const isHovered = hoveredColumnKey === column.key;
          const handleHeaderClick = () => {
            if (suppressSortClickRef.current) suppressSortClickRef.current = false;
            else if (isSortable) onSort(column);
          };
          const handleHeaderMouseEnter = () => {
            if (isSortable) setHoveredColumnKey(column.key);
          };
          const handleHeaderMouseLeave = () => {
            if (isSortable) setHoveredColumnKey(null);
          };
          const handleResizeClick = (event) => {
            event.preventDefault();
            event.stopPropagation();
            suppressSortClickRef.current = false;
          };
          const handleResizeStart = (event) => {
            var _a2, _b;
            event.preventDefault();
            event.stopPropagation();
            suppressSortClickRef.current = true;
            onColumnResizeStart(
              column,
              (_b = (_a2 = event.currentTarget.parentElement) == null ? void 0 : _a2.offsetWidth) != null ? _b : 0,
              event.clientX
            );
          };
          return /* @__PURE__ */ (0, import_jsx_runtime66.jsxs)(
            View,
            __spreadProps(__spreadValues({
              row: true,
              align: "center",
              className: cx(css.cell, column.wrapText === false && css.noWrapCell),
              cursor: isSortable ? "pointer" : void 0,
              minWidth: 0,
              overflow: "hidden",
              position: "relative",
              spacing: "0.2rem",
              title: typeof column.header === "string" ? column.header : void 0,
              onClick: handleHeaderClick,
              onMouseEnter: handleHeaderMouseEnter,
              onMouseLeave: handleHeaderMouseLeave
            }, getDataGridCellLayout(column.width, column.minWidth, column.maxWidth)), {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                  Text,
                  {
                    preset: (_a = column.textPreset) != null ? _a : textPreset,
                    textAlign: column.align || "left",
                    overflow: "hidden",
                    children: column.header
                  }
                ),
                !isSortable ? null : /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                  Icon,
                  {
                    name: isSorted && (sort == null ? void 0 : sort.direction) === "asc" ? "ArrowDropUp" : "ArrowDropDown",
                    color: colors.custom.darkGrey,
                    size: "1rem",
                    viewProps: { opacity: isSorted ? 1 : isHovered ? 0.35 : 0 }
                  }
                ),
                !isResizable ? null : /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
                  View,
                  {
                    className: css.resizeHandle,
                    cursor: "col-resize",
                    height: "100%",
                    position: "absolute",
                    onClick: handleResizeClick,
                    onPointerDown: handleResizeStart
                  }
                )
              ]
            }),
            `${column.key}-${columnIndex}`
          );
        }),
        expandableContent ? /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(View, __spreadProps(__spreadValues({ minWidth: 0, overflow: "hidden" }, getDataGridCellLayout(expandColumnWidth)), { children: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(Text, { preset: textPreset }) })) : null
      ]
    }
  );
};
var useClasses35 = makeClasses({
  cell: dataGridCellClasses.cell,
  resizeHandle: {
    bottom: 0,
    right: 0,
    top: 0,
    width: "0.4rem",
    "&:hover": {
      background: colors.custom.blue
    }
  },
  noWrapCell: dataGridCellClasses.noWrapCell
});

// trabecula/components/table/data-grid-row.tsx
var import_react32 = __toESM(require("react"));
var import_material22 = require("@mui/material");
var import_jsx_runtime67 = require("react/jsx-runtime");
var DataGridRow = ({
  alternatingBgColor,
  alternatingColors,
  className,
  columns,
  defaultTextPreset,
  expandableContent,
  expandedRows,
  expandColumnWidth,
  getRowBgColor,
  index,
  isRowSelected,
  onRowClick,
  pageIndex,
  row,
  rowAlign,
  rowGap,
  rowPadding,
  selectedBgColor,
  selectedTextColor,
  setExpandedRows,
  textPreset
}) => {
  var _a;
  const { css, cx } = useClasses36(null);
  const isExpanded = expandedRows.has(index);
  const isSelected = (_a = isRowSelected == null ? void 0 : isRowSelected(row, index)) != null ? _a : false;
  const getBackgroundColor = () => {
    var _a2;
    return (_a2 = getRowBgColor == null ? void 0 : getRowBgColor(row, index)) != null ? _a2 : isSelected ? selectedBgColor : alternatingColors && pageIndex % 2 === 1 ? alternatingBgColor : "transparent";
  };
  const handleRowExpand = (event) => {
    const newExpandedRows = new Set(expandedRows);
    event.stopPropagation();
    if (newExpandedRows.has(index)) newExpandedRows.delete(index);
    else newExpandedRows.add(index);
    setExpandedRows(newExpandedRows);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(import_react32.default.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
      View,
      {
        row: true,
        align: rowAlign,
        bgColor: getBackgroundColor(),
        cursor: onRowClick ? "pointer" : "default",
        padding: rowPadding,
        borderRadiuses: { all: isExpanded ? "0.3rem 0.3rem 0 0" : "0.3rem" },
        spacing: rowGap,
        minWidth: 0,
        width: "100%",
        onClick: () => onRowClick == null ? void 0 : onRowClick(row, index),
        className,
        children: [
          columns.map((column, columnIndex) => {
            var _a2;
            const title = column.searchable === false ? void 0 : getDataGridValueText(getDataGridColumnValue(row, column, "search")).trim() || void 0;
            const value = column.render ? column.render({ index, isExpanded, isSelected, row, value: row[column.key] }) : getDataGridValueText(getDataGridColumnValue(row, column, "search")) || "--";
            return /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
              View,
              __spreadProps(__spreadValues({
                className: cx(css.cell, column.wrapText === false && css.noWrapCell),
                minHeight: "fit-content",
                minWidth: 0,
                overflow: "hidden",
                title
              }, getDataGridCellLayout(column.width, column.minWidth, column.maxWidth)), {
                children: typeof value !== "string" ? value : /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
                  Text,
                  {
                    preset: (_a2 = column.textPreset) != null ? _a2 : defaultTextPreset,
                    textAlign: column.align || "left",
                    color: isSelected ? selectedTextColor : void 0,
                    overflow: "hidden",
                    whiteSpace: column.wrapText === false ? "nowrap" : void 0,
                    textOverflow: column.wrapText === false ? "ellipsis" : void 0,
                    overflowWrap: column.wrapText !== false ? "break-word" : void 0,
                    wordBreak: column.wrapText !== false ? "break-word" : void 0,
                    children: value
                  }
                )
              }),
              `${column.key}-${columnIndex}`
            );
          }),
          expandableContent ? /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            View,
            __spreadProps(__spreadValues({
              display: "flex",
              justify: "center",
              align: "flex-start",
              height: "100%"
            }, getDataGridCellLayout(expandColumnWidth)), {
              children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
                Button,
                {
                  type: "link",
                  text: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(Text, { preset: textPreset, color: isSelected ? selectedTextColor : void 0, children: isExpanded ? "Close" : "Open" }),
                  iconRight: isExpanded ? "ArrowDropUp" : "ArrowDropDown",
                  onClick: handleRowExpand,
                  textColor: colors.custom.lightBlue,
                  underline: "hover"
                }
              )
            })
          ) : null
        ]
      }
    ),
    expandableContent ? /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_material22.Collapse, { in: isExpanded, className: css.expansion, timeout: 300, children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
      View,
      {
        padding: { all: 0 },
        bgColor: getBackgroundColor(),
        borderRadiuses: { all: "0 0 0.3rem 0.3rem" },
        children: expandableContent(row, index)
      }
    ) }) : null
  ] });
};
var useClasses36 = makeClasses({
  cell: dataGridCellClasses.cell,
  expansion: {
    margin: 0,
    padding: 0
  },
  noWrapCell: __spreadValues({
    "& .MuiButton-root": {
      maxWidth: "100%",
      minWidth: "0 !important",
      overflow: "hidden"
    },
    "& .MuiButton-root > *": {
      maxWidth: "100%",
      minWidth: "0 !important"
    }
  }, dataGridCellClasses.noWrapCell)
});

// trabecula/components/table/pagination.tsx
var import_react33 = require("react");
var import_material23 = require("@mui/material");
var import_jsx_runtime68 = require("react/jsx-runtime");
var Pagination = Comp(
  (_a) => {
    var _b = _a, {
      className,
      count,
      inline = false,
      isLoading,
      onChange,
      onFullLoad,
      viewProps = {}
    } = _b, props = __objRest(_b, [
      "className",
      "count",
      "inline",
      "isLoading",
      "onChange",
      "onFullLoad",
      "viewProps"
    ]);
    const { css, cx } = useClasses37({ inline });
    const [isJumpModalOpen, setIsJumpModalOpen] = (0, import_react33.useState)(false);
    const [jumpPage, setJumpPage] = (0, import_react33.useState)(null);
    const hasError = !Number.isInteger(jumpPage) || jumpPage < 1 || jumpPage > count;
    const handleChange = (_, page) => onChange(page);
    const handleJump = () => {
      if (!hasError) {
        setIsJumpModalOpen(false);
        onChange(jumpPage);
      }
    };
    const handleJumpModalOpen = () => {
      var _a2;
      setJumpPage((_a2 = props.page) != null ? _a2 : null);
      setIsJumpModalOpen(true);
    };
    const handleLastPageClick = (event, item) => {
      var _a2;
      if (onFullLoad) {
        event.preventDefault();
        onFullLoad();
      } else (_a2 = item.onClick) == null ? void 0 : _a2.call(item, event);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
      View,
      __spreadProps(__spreadValues({}, viewProps), {
        className: cx(css.root, viewProps == null ? void 0 : viewProps.className),
        flex: inline ? "0 0 auto" : viewProps.flex,
        position: inline ? "relative" : viewProps.position,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(View, { position: "relative", overflow: "hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(LoadingOverlay, { isLoading }),
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
              import_material23.Pagination,
              __spreadValues({
                onChange: handleChange,
                showFirstButton: true,
                showLastButton: true,
                siblingCount: 4,
                boundaryCount: 2,
                count,
                className: cx(css.pagination, className),
                renderItem: (item) => {
                  const isEllipsis = ["end-ellipsis", "start-ellipsis"].includes(item.type);
                  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
                    import_material23.PaginationItem,
                    __spreadProps(__spreadValues({}, item), {
                      page: isEllipsis ? "..." : item.page,
                      type: isEllipsis ? "page" : item.type,
                      disabled: isEllipsis ? false : item.disabled,
                      onClick: isEllipsis ? handleJumpModalOpen : item.type === "last" ? (e) => handleLastPageClick(e, item) : item.onClick
                    })
                  );
                }
              }, props)
            )
          ] }),
          isJumpModalOpen && /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(Modal.Container, { onClose: () => setIsJumpModalOpen(false), width: "24rem", children: [
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(Modal.Header, { children: /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(Text, { preset: "title", children: "Jump to Page" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(Modal.Content, { row: true, dividers: false, justify: "center", children: /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
              NumInput,
              {
                placeholder: "Page",
                value: jumpPage,
                setValue: setJumpPage,
                minValue: 1,
                maxValue: count,
                error: hasError,
                helperText: `Max: ${count}`,
                autoFocus: true,
                textAlign: "center",
                width: "6rem",
                dense: true
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(Modal.Footer, { uniformWidth: "7rem", children: [
              /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(Button, { text: "Cancel", icon: "Close", onClick: () => setIsJumpModalOpen(false) }),
              /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
                Button,
                {
                  text: "Jump",
                  icon: "Send",
                  onClick: handleJump,
                  disabled: hasError,
                  color: colors.custom.blue
                }
              )
            ] })
          ] })
        ]
      })
    );
  }
);
var useClasses37 = makeClasses((props) => ({
  pagination: {
    borderRadius: 0,
    borderTop: `1px solid ${colors.border}`,
    margin: 0,
    padding: "0.2rem 0.5rem 0.2rem",
    width: "100%",
    backgroundColor: colors.background,
    "& .MuiPagination-ul": { flexWrap: "nowrap" },
    "& > ul": { justifyContent: "center" },
    "& li button": { borderRadius: CONTROL_RADIUS }
  },
  root: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    zIndex: props.inline ? void 0 : 100
  }
}));

// trabecula/components/table/table.tsx
var import_react34 = require("react");
var import_material25 = require("@mui/material");

// trabecula/components/table/table/table-cell-trunc.tsx
var import_material24 = require("@mui/material");
var import_jsx_runtime69 = require("react/jsx-runtime");
var TableCellTrunc = ({ className, value, wrap = false }) => {
  const { css, cx } = useClasses38(null);
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_material24.TableCell, { className: cx(css.tableCell, className), title: String(value), children: wrap ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
    Text,
    {
      className: css.wrapped,
      component: "span",
      fontFamily: "inherit",
      fontSize: "inherit",
      fontWeight: "inherit",
      lineHeight: "inherit",
      whiteSpace: "normal",
      children: value
    }
  ) : value });
};
var useClasses38 = makeClasses({
  tableCell: {
    maxWidth: "10em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  wrapped: {
    display: "-webkit-inline-box",
    overflow: "hidden",
    whiteSpace: "normal",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 2
  }
});

// trabecula/components/table/table.tsx
var import_jsx_runtime70 = require("react/jsx-runtime");
var MUI_TABLE_ROW_HEIGHT = 33;
var Table = ({
  className,
  columns,
  hasEmptyRows = false,
  hasPagination = false,
  paginationClassName,
  rowCountOptions = [10, 25, 50],
  rows
}) => {
  const [page, setPage] = (0, import_react34.useState)(0);
  const [rowsPerPage, setRowsPerPage] = (0, import_react34.useState)(rowCountOptions[0]);
  const displayedRows = (0, import_react34.useMemo)(
    () => rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, rows]
  );
  const emptyRows = rowsPerPage - displayedRows.length;
  const { css, cx } = useClasses39({ emptyRows });
  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime70.jsxs)(import_jsx_runtime70.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableContainer, { component: import_material25.Paper, className, children: /* @__PURE__ */ (0, import_jsx_runtime70.jsxs)(import_material25.Table, { size: "small", children: [
      /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableRow, { className: css.tableHeader, children: columns.map((column, i) => /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableCell, { className: css.tableHeaderCell, children: column.header }, `${i}-${column.header}`)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime70.jsxs)(import_material25.TableBody, { children: [
        displayedRows.map((row, rowKey) => /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableRow, { className: css.tableRowAlt, children: columns.map((column, cellKey) => /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(
          TableCellTrunc,
          {
            value: column.valueFunc(row),
            wrap: column.wrap,
            className: column.className
          },
          `${rowKey}-${cellKey}`
        )) }, `displayed-${rowKey}`)),
        hasEmptyRows && emptyRows > 0 && /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableRow, { className: cx(css.emptyRow, css.tableRowAlt), children: /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(import_material25.TableCell, { colSpan: columns.length }) })
      ] })
    ] }) }),
    hasPagination && /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(
      import_material25.TablePagination,
      {
        count: rows.length,
        page,
        onPageChange: (_, p) => setPage(p),
        labelRowsPerPage: "Row count :",
        rowsPerPage,
        rowsPerPageOptions: rowCountOptions,
        onRowsPerPageChange: handleRowsPerPageChange,
        className: cx(css.pagination, paginationClassName)
      }
    )
  ] });
};
var useClasses39 = makeClasses((props) => {
  var _a;
  return {
    emptyRow: { height: MUI_TABLE_ROW_HEIGHT * ((_a = props == null ? void 0 : props.emptyRows) != null ? _a : 0) },
    pagination: {
      borderBottom: "none",
      padding: 0
    },
    tableHeader: {
      backgroundColor: colors.custom.blue
    },
    tableHeaderCell: {
      color: colors.custom.white,
      fontWeight: 400,
      fontSize: "1em",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    },
    tableRowAlt: {
      "&:nth-of-type(even) > td": { backgroundColor: colors.custom.grey },
      "&:nth-of-type(odd) > td": { backgroundColor: colors.foreground }
    }
  };
});

// trabecula/components/text/centered-text.tsx
var import_jsx_runtime71 = require("react/jsx-runtime");
var CenteredText = (_a) => {
  var _b = _a, {
    color = colors.custom.lightGrey,
    text,
    viewProps = {}
  } = _b, props = __objRest(_b, [
    "color",
    "text",
    "viewProps"
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(View, __spreadProps(__spreadValues({ row: true, justify: "center", align: "center", flex: 1 }, viewProps), { children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(Text, __spreadProps(__spreadValues({}, props), { color, children: text })) }));
};

// trabecula/components/text/date-detail.tsx
var import_jsx_runtime72 = require("react/jsx-runtime");
var DateDetail = (props) => {
  var _a;
  return /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(
    Detail,
    __spreadProps(__spreadValues({}, props), {
      value: ((_a = props.value) == null ? void 0 : _a.length) ? (0, import_dayjs.default)(props.value).format("MMM D, YYYY [@] hh:mm:ss A") : null
    })
  );
};

// trabecula/components/text/detail.tsx
var import_jsx_runtime73 = require("react/jsx-runtime");
var Detail = (_a) => {
  var _b = _a, {
    emptyValueText = "--",
    label,
    labelProps = {},
    overflow = "hidden",
    row = false,
    tooltip,
    value,
    valueProps,
    whiteSpace = "nowrap",
    withTooltip
  } = _b, props = __objRest(_b, [
    "emptyValueText",
    "label",
    "labelProps",
    "overflow",
    "row",
    "tooltip",
    "value",
    "valueProps",
    "whiteSpace",
    "withTooltip"
  ]);
  const isEmpty = !value && value !== 0;
  return /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)(View, __spreadProps(__spreadValues({ column: !row, row, spacing: row ? "0.5rem" : null }, props), { children: [
    ["number", "string"].includes(typeof label) ? /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(Text, __spreadProps(__spreadValues({ preset: "detail-label", fontSize: "0.9em", fontWeight: 600 }, labelProps), { children: label })) : label,
    isEmpty || ["number", "string"].includes(typeof value) ? /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
      Text,
      __spreadProps(__spreadValues({
        tooltip: tooltip != null ? tooltip : withTooltip ? value : void 0,
        whiteSpace,
        overflow
      }, valueProps), {
        children: isEmpty ? emptyValueText : value
      })
    ) : value
  ] }));
};

// trabecula/components/text/link.tsx
var import_material26 = require("@mui/material");
var import_jsx_runtime74 = require("react/jsx-runtime");
var Link = (_a) => {
  var _b = _a, {
    bold = false,
    children,
    className,
    color = colors.custom.blue,
    rel = "noopener",
    target = "_blank",
    underline = "hover"
  } = _b, props = __objRest(_b, [
    "bold",
    "children",
    "className",
    "color",
    "rel",
    "target",
    "underline"
  ]);
  const { css, cx } = useClasses40({ bold, color });
  return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
    import_material26.Link,
    __spreadProps(__spreadValues({
      rel,
      target,
      underline
    }, props), {
      className: cx(css.link, className),
      children
    })
  );
};
var useClasses40 = makeClasses((props) => ({
  link: {
    color: props.color,
    fontSize: "1em",
    fontWeight: props.bold ? 500 : 400
  }
}));

// trabecula/components/text/text.tsx
var import_material27 = require("@mui/material");
var import_jsx_runtime75 = require("react/jsx-runtime");
var SUB_TEXT = {
  fontWeight: 400,
  fontSize: "0.7em",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis"
};
var PRESETS = {
  default: {
    fontSize: "1em",
    fontWeight: 500,
    overflow: "hidden"
  },
  "detail-label": {
    color: colors.custom.lightGrey,
    fontWeight: 500,
    whiteSpace: "nowrap"
  },
  "faint-info": __spreadProps(__spreadValues({}, SUB_TEXT), {
    color: colors.custom.grey
  }),
  "label-glow": {
    color: colors.custom.white,
    fontWeight: 400,
    fontSize: "0.8em",
    textAlign: "center",
    textShadow: `0 0 10px ${colors.custom.blue}`,
    overflow: "visible"
  },
  "sub-text": __spreadProps(__spreadValues({}, SUB_TEXT), {
    color: colors.custom.lightGrey
  }),
  title: {
    color: colors.custom.white,
    fontSize: "1.1em",
    fontWeight: 600,
    textAlign: "center",
    textOverflow: "ellipsis",
    overflow: "hidden",
    whiteSpace: "nowrap"
  }
};
var Text = (_a) => {
  var _b = _a, {
    alignSelf,
    bold = false,
    children,
    className,
    color,
    component = "span",
    display,
    flex,
    flexShrink,
    fontFamily = "Karla",
    fontSize,
    fontWeight,
    italic = false,
    lineHeight,
    margins,
    minHeight,
    minWidth,
    opacity,
    overflow,
    overflowWrap,
    padding,
    preset = "default",
    textAlign,
    textOverflow,
    textTransform,
    tooltip,
    tooltipProps,
    whiteSpace = "nowrap",
    width,
    wordBreak
  } = _b, props = __objRest(_b, [
    "alignSelf",
    "bold",
    "children",
    "className",
    "color",
    "component",
    "display",
    "flex",
    "flexShrink",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "italic",
    "lineHeight",
    "margins",
    "minHeight",
    "minWidth",
    "opacity",
    "overflow",
    "overflowWrap",
    "padding",
    "preset",
    "textAlign",
    "textOverflow",
    "textTransform",
    "tooltip",
    "tooltipProps",
    "whiteSpace",
    "width",
    "wordBreak"
  ]);
  const { css, cx } = useClasses41({
    alignSelf,
    bold,
    color,
    display,
    flex,
    flexShrink,
    fontFamily,
    fontSize,
    fontWeight,
    italic,
    lineHeight,
    margins,
    minHeight,
    minWidth,
    opacity,
    overflow,
    overflowWrap,
    padding,
    preset,
    textAlign,
    textOverflow,
    textTransform,
    whiteSpace,
    width,
    wordBreak
  });
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_material27.Typography, __spreadProps(__spreadValues({}, props), { component, className: cx(css.root, className), children })) });
};
Text.Inline = (props) => /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(Text, __spreadValues({ display: "inline" }, props));
var useClasses41 = makeClasses((props) => {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const preset = PRESETS[props.preset];
  return {
    root: __spreadProps(__spreadValues(__spreadProps(__spreadValues(__spreadProps(__spreadValues({}, preset), {
      alignSelf: props.alignSelf,
      color: (_a = props.color) != null ? _a : preset == null ? void 0 : preset.color,
      display: props.display,
      flex: props.flex,
      flexShrink: props.flexShrink,
      fontFamily: props.fontFamily,
      fontSize: (_b = props.fontSize) != null ? _b : preset == null ? void 0 : preset.fontSize,
      fontWeight: props.bold ? 600 : (_c = props.fontWeight) != null ? _c : preset == null ? void 0 : preset.fontWeight,
      fontStyle: props.italic ? "italic" : void 0,
      lineHeight: (_d = props.lineHeight) != null ? _d : 1.2
    }), makeMargins(props.margins)), {
      minHeight: props.minHeight,
      minWidth: props.minWidth,
      opacity: props.opacity,
      overflow: (_e = props.overflow) != null ? _e : preset == null ? void 0 : preset.overflow,
      overflowWrap: props.overflowWrap
    }), makePadding(props.padding)), {
      textAlign: (_f = props.textAlign) != null ? _f : preset == null ? void 0 : preset.textAlign,
      textOverflow: (_g = props.textOverflow) != null ? _g : "ellipsis",
      textTransform: props.textTransform,
      whiteSpace: (_h = props.whiteSpace) != null ? _h : preset == null ? void 0 : preset.whiteSpace,
      width: props.width,
      wordBreak: props.wordBreak
    })
  };
});

// trabecula/components/text/truncated-text.tsx
var import_jsx_runtime76 = require("react/jsx-runtime");
var getTextTruncation = (text, maxLength, wordBoundaryRatio = 0.8) => {
  if (text.length <= maxLength) {
    return {
      isTruncated: false,
      preview: text,
      remainder: "",
      truncationIndex: text.length
    };
  } else {
    const truncatedText = text.substring(0, maxLength);
    const lastSpaceIndex = truncatedText.lastIndexOf(" ");
    const truncationIndex = lastSpaceIndex > maxLength * wordBoundaryRatio ? lastSpaceIndex : maxLength;
    return {
      isTruncated: true,
      preview: text.substring(0, truncationIndex),
      remainder: text.substring(truncationIndex).trim(),
      truncationIndex
    };
  }
};
var TruncatedText = (_a) => {
  var _b = _a, {
    className,
    display,
    ellipsis = "...",
    expanded = false,
    lineClamp = 1,
    maxLength,
    overflow,
    overflowWrap,
    sx,
    text,
    textOverflow,
    wordBoundaryRatio,
    wordBreak
  } = _b, textProps = __objRest(_b, [
    "className",
    "display",
    "ellipsis",
    "expanded",
    "lineClamp",
    "maxLength",
    "overflow",
    "overflowWrap",
    "sx",
    "text",
    "textOverflow",
    "wordBoundaryRatio",
    "wordBreak"
  ]);
  const { css, cx } = useClasses42({ lineClamp });
  const { isTruncated, preview } = getTextTruncation(text, maxLength, wordBoundaryRatio);
  const shouldClamp = lineClamp > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime76.jsxs)(
    Text,
    __spreadProps(__spreadValues({
      className: cx(!sx && css.text, className),
      display: display != null ? display : shouldClamp ? "-webkit-box" : void 0,
      overflow: overflow != null ? overflow : shouldClamp ? "hidden" : void 0,
      overflowWrap: overflowWrap != null ? overflowWrap : "break-word",
      textOverflow: textOverflow != null ? textOverflow : shouldClamp ? "ellipsis" : void 0,
      wordBreak: wordBreak != null ? wordBreak : "break-word",
      sx: sx && shouldClamp ? __spreadValues({ WebkitBoxOrient: "vertical", WebkitLineClamp: lineClamp }, sx) : sx
    }, textProps), {
      children: [
        preview,
        !expanded && isTruncated ? ellipsis : null
      ]
    })
  );
};
TruncatedText.Remainder = (_a) => {
  var _b = _a, {
    maxLength,
    text,
    wordBoundaryRatio
  } = _b, textProps = __objRest(_b, [
    "maxLength",
    "text",
    "wordBoundaryRatio"
  ]);
  const { isTruncated, remainder } = getTextTruncation(text, maxLength, wordBoundaryRatio);
  if (!isTruncated) return null;
  else return /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(Text, __spreadProps(__spreadValues({}, textProps), { children: remainder }));
};
var useClasses42 = makeClasses((props) => ({
  text: {
    WebkitBoxOrient: props.lineClamp > 0 ? "vertical" : void 0,
    WebkitLineClamp: props.lineClamp > 0 ? props.lineClamp : void 0
  }
}));

// trabecula/components/toggles/accordion.tsx
var import_react35 = require("react");
var import_material28 = require("@mui/material");
var import_jsx_runtime77 = require("react/jsx-runtime");
var Accordion = (rawProps) => {
  var _b, _c;
  const _a = rawProps, {
    borderColor,
    buttonProps = {},
    children,
    className,
    color = "transparent",
    contentPadding,
    dense = false,
    expanded,
    fullWidth = false,
    header,
    headerBgColor,
    headerBorderColor,
    headerBorderMode = "visibleBorder",
    headerButton,
    headerPadding,
    isExpanded,
    isLoading = false,
    onToggle,
    setExpanded,
    showBorder = true,
    showExpandToggle = true,
    title,
    titleProps = {},
    toggleButtonProps = {},
    width
  } = _a, props = __objRest(_a, [
    "borderColor",
    "buttonProps",
    "children",
    "className",
    "color",
    "contentPadding",
    "dense",
    "expanded",
    "fullWidth",
    "header",
    "headerBgColor",
    "headerBorderColor",
    "headerBorderMode",
    "headerButton",
    "headerPadding",
    "isExpanded",
    "isLoading",
    "onToggle",
    "setExpanded",
    "showBorder",
    "showExpandToggle",
    "title",
    "titleProps",
    "toggleButtonProps",
    "width"
  ]);
  const [internalExpanded, setInternalExpanded] = (0, import_react35.useState)(expanded != null ? expanded : false);
  const effectiveExpanded = isExpanded != null ? isExpanded : internalExpanded;
  const contentExpanded = showExpandToggle ? effectiveExpanded : true;
  const hasHeaderWrapper = title !== void 0 || headerBgColor !== void 0 || headerBorderColor !== void 0 || headerPadding !== void 0;
  const { css, cx } = useClasses43({
    borderColor,
    contentExpanded,
    contentPadding,
    dense,
    fullWidth,
    headerBgColor,
    headerBorderColor,
    headerBorderMode,
    headerPadding,
    isLoading,
    showBorder,
    showExpandToggle,
    width
  });
  const handleToggle = () => {
    onToggle == null ? void 0 : onToggle();
    setInternalExpanded(!effectiveExpanded);
    setExpanded == null ? void 0 : setExpanded(!effectiveExpanded);
  };
  const headerContent = title !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(View, { row: true, align: "center", justify: "space-between", width: "100%", children: [
    typeof title === "string" ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(Text, __spreadProps(__spreadValues({}, titleProps), { children: title })) : title,
    /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(View, { row: true, align: "center", spacing: "0.6rem", children: [
      headerButton,
      showExpandToggle ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
        Button,
        __spreadValues({
          type: "link",
          text: contentExpanded ? "Minimize" : "Expand",
          iconRight: contentExpanded ? "ArrowDropUp" : "ArrowDropDown",
          iconSize: "1.3rem",
          onClick: handleToggle
        }, toggleButtonProps)
      ) : null
    ] })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
    Button,
    __spreadValues({
      text: header,
      endNode: showExpandToggle ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
        Icon,
        {
          name: "ExpandMore",
          color: (_c = (_b = buttonProps.iconProps) == null ? void 0 : _b.color) != null ? _c : buttonProps.textColor,
          rotation: contentExpanded ? 180 : 0,
          size: buttonProps.iconSize
        }
      ) : void 0,
      onClick: handleToggle,
      color,
      width: "100%",
      justify: "space-between",
      className: css.button
    }, buttonProps)
  );
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(
    import_material28.Accordion,
    __spreadProps(__spreadValues({}, props), {
      expanded: contentExpanded,
      slotProps: __spreadProps(__spreadValues({}, props.slotProps), { transition: { unmountOnExit: true } }),
      disableGutters: true,
      className: cx(css.accordion, className),
      children: [
        hasHeaderWrapper ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(View, { className: css.header, children: headerContent }) : headerContent,
        /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(View, { column: true, className: css.content, children: [
          /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(LoadingOverlay, { isLoading }),
          children
        ] })
      ]
    })
  );
};
var shouldShowHeaderBorder = (props) => {
  if (!props.headerBorderColor) return false;
  else if (props.headerBorderMode === "always") return true;
  else if (props.headerBorderMode === "expanded") return props.contentExpanded;
  else return props.showExpandToggle ? props.showBorder : true;
};
var useClasses43 = makeClasses((props) => {
  var _a;
  return {
    accordion: {
      margin: 0,
      padding: 0,
      width: (_a = props.width) != null ? _a : props.fullWidth ? "100%" : "auto",
      background: "transparent",
      border: props.borderColor && props.showBorder ? `1px solid ${props.borderColor}` : void 0,
      borderRadius: props.borderColor && props.showBorder ? "0.3rem" : void 0,
      boxShadow: "none",
      overflow: props.borderColor && props.showBorder ? "hidden" : void 0,
      "& button": {
        boxShadow: "none"
      },
      "&:before": {
        display: "none"
      }
    },
    button: {
      justifyContent: "space-between",
      borderBottomLeftRadius: props.contentExpanded ? 0 : void 0,
      borderBottomRightRadius: props.contentExpanded ? 0 : void 0,
      padding: props.dense ? "0.2rem 0.6rem" : "0.5rem 1rem",
      fontSize: "1em",
      textTransform: "capitalize"
    },
    content: {
      padding: props.contentPadding,
      position: props.isLoading ? "relative" : void 0
    },
    header: {
      background: props.headerBgColor,
      borderBottom: shouldShowHeaderBorder(props) ? `1px solid ${props.headerBorderColor}` : void 0,
      padding: props.headerPadding
    }
  };
});

// trabecula/components/toggles/accordion-group.tsx
var import_react36 = require("react");
var import_jsx_runtime78 = require("react/jsx-runtime");
var AccordionGroupContext = (0, import_react36.createContext)(null);
var AccordionGroup = ({
  children,
  defaultExpanded = true,
  sectionIds
}) => {
  const [expandedSections, setExpandedSections] = (0, import_react36.useState)(
    () => getInitialExpandedSections(sectionIds, defaultExpanded)
  );
  (0, import_react36.useEffect)(() => {
    setExpandedSections((prev) => {
      const next = __spreadValues({}, prev);
      let hasChanged = false;
      sectionIds.forEach((sectionId) => {
        if (next[sectionId] !== void 0) return;
        next[sectionId] = defaultExpanded;
        hasChanged = true;
      });
      return hasChanged ? next : prev;
    });
  }, [defaultExpanded, sectionIds]);
  const allExpanded = sectionIds.every((sectionId) => expandedSections[sectionId]);
  const value = (0, import_react36.useMemo)(
    () => ({
      allExpanded,
      expandedSections,
      setAllExpanded: (expanded) => {
        setExpandedSections((prev) => {
          const next = __spreadValues({}, prev);
          sectionIds.forEach((sectionId) => {
            next[sectionId] = expanded;
          });
          return next;
        });
      },
      setExpanded: (sectionId, expanded) => {
        setExpandedSections((prev) => __spreadProps(__spreadValues({}, prev), {
          [sectionId]: expanded
        }));
      }
    }),
    [allExpanded, expandedSections, sectionIds]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(AccordionGroupContext.Provider, { value, children });
};
var useAccordionGroup = () => {
  const { allExpanded, setAllExpanded } = useAccordionGroupContext();
  return {
    allExpanded,
    setAllExpanded,
    toggleAll: () => setAllExpanded(!allExpanded)
  };
};
var useAccordionGroupSection = (sectionId) => {
  var _a;
  const { expandedSections, setExpanded } = useAccordionGroupContext();
  const isExpanded = (_a = expandedSections[sectionId]) != null ? _a : true;
  return {
    isExpanded,
    setExpanded: (expanded) => setExpanded(sectionId, expanded)
  };
};
var useAccordionGroupContext = () => {
  const context = (0, import_react36.useContext)(AccordionGroupContext);
  if (!context) throw new Error("AccordionGroup hooks must be used within an AccordionGroup");
  return context;
};
var getInitialExpandedSections = (sectionIds, defaultExpanded) => {
  return sectionIds.reduce((acc, sectionId) => {
    acc[sectionId] = defaultExpanded;
    return acc;
  }, {});
};

// trabecula/components/toggles/checkbox.tsx
var import_material29 = require("@mui/material");
var import_color7 = __toESM(require("color"));
var import_jsx_runtime79 = require("react/jsx-runtime");
var UNCHECKED_TOGGLE_COLOR = (0, import_color7.default)(colors.custom.lightGrey).fade(0.5).string();
var Checkbox = ({
  center,
  checked,
  checkedIcon,
  className,
  color = colors.custom.blue,
  disabled,
  flex = 1,
  icon,
  indeterminate,
  indeterminateColor,
  label,
  labelProps,
  margins = { all: 0 },
  noHover = false,
  padding = { all: "0.3rem" },
  setChecked,
  stateIcons,
  ternary,
  ternaryColor,
  ternaryIcon,
  whiteSpace = "nowrap",
  width = "100%"
}) => {
  var _a, _b, _c;
  const { css, cx } = useClasses44({
    center,
    color: (ternary != null ? ternary : indeterminate) ? ternaryColor || indeterminateColor || color : color,
    disabled,
    flex,
    margins,
    noHover,
    padding,
    whiteSpace,
    width
  });
  const toggleChecked = (event) => {
    if (disabled) return;
    if (ternary === void 0) setChecked(!checked, void 0, event);
    else if (ternary) setChecked(true, false, event);
    else if (checked) setChecked(false, false, event);
    else setChecked(false, true, event);
  };
  const labelNode = typeof label === "string" && labelProps ? /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(Text, __spreadProps(__spreadValues({}, labelProps), { children: label })) : label;
  return /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(
    import_material29.FormControlLabel,
    {
      disabled,
      label: labelNode,
      control: /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(
        import_material29.Checkbox,
        {
          checked,
          checkedIcon: (_a = stateIcons == null ? void 0 : stateIcons.true) != null ? _a : checkedIcon,
          disabled,
          icon: (_b = stateIcons == null ? void 0 : stateIcons.false) != null ? _b : icon,
          indeterminate: ternary != null ? ternary : indeterminate,
          indeterminateIcon: (_c = stateIcons == null ? void 0 : stateIcons.null) != null ? _c : ternaryIcon,
          onClick: toggleChecked,
          className: css.checkbox
        }
      ),
      className: cx(css.label, className)
    }
  );
};
var useClasses44 = makeClasses((props) => ({
  checkbox: __spreadProps(__spreadValues({}, makePadding(props.padding)), {
    color: `${UNCHECKED_TOGGLE_COLOR} !important`,
    opacity: props.disabled ? 0.5 : 1,
    "&.Mui-checked, &.MuiCheckbox-indeterminate": {
      color: `${props.color} !important`
    }
  }),
  label: __spreadProps(__spreadValues({
    display: "flex",
    flex: props.flex,
    justifyContent: props.center ? "center" : void 0,
    borderRadius: "0.5rem"
  }, makeMargins(props.margins)), {
    width: props.width || "auto",
    whiteSpace: props.whiteSpace,
    transition: "all 200ms ease-in-out",
    userSelect: "none",
    "&:hover": props.noHover ? {} : { backgroundColor: (0, import_color7.default)(props.color).fade(0.8).string() },
    "& .MuiFormControlLabel-label": {
      paddingRight: "0.4rem",
      fontFamily: "Karla"
    }
  })
}));

// trabecula/components/toggles/radio.tsx
var import_material30 = require("@mui/material");
var import_color8 = __toESM(require("color"));
var import_jsx_runtime80 = require("react/jsx-runtime");
var Radio2 = (rawProps) => {
  const {
    boldWhenChecked = false,
    center,
    checked,
    checkedIcon,
    className,
    color = colors.custom.blue,
    disabled,
    flex = 1,
    fontFamily,
    icon,
    label,
    margins = { all: 0 },
    name,
    noHover = false,
    padding = { all: "0.3rem" },
    setChecked,
    value,
    whiteSpace = "nowrap",
    width = "100%"
  } = rawProps;
  const { css, cx } = useClasses45({
    center,
    color,
    disabled,
    flex,
    margins,
    noHover,
    padding,
    whiteSpace,
    width
  });
  const selectRadio = () => {
    if (!disabled) setChecked(true);
  };
  const renderedLabel = typeof label === "string" ? /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(Text, { bold: boldWhenChecked && checked, fontFamily, children: label }) : label;
  return /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(
    import_material30.FormControlLabel,
    {
      label: renderedLabel,
      disabled,
      className: cx(css.label, className),
      control: /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(
        import_material30.Radio,
        {
          checked,
          checkedIcon,
          disabled,
          icon,
          name,
          onClick: selectRadio,
          value,
          className: css.radio
        }
      )
    }
  );
};
var useClasses45 = makeClasses((props) => ({
  label: __spreadProps(__spreadValues({
    display: "flex",
    flex: props.flex,
    justifyContent: props.center ? "center" : void 0,
    alignItems: "center",
    borderRadius: "0.5rem",
    border: `1px solid transparent`
  }, makeMargins(props.margins)), {
    width: props.width || "auto",
    whiteSpace: props.whiteSpace,
    transition: "all 200ms ease-in-out",
    userSelect: "none",
    "&:hover": props.noHover ? {} : {
      border: `1px solid ${(0, import_color8.default)(props.color).fade(0.8).string()}`,
      backgroundColor: (0, import_color8.default)(props.color).fade(0.9).string()
    }
  }),
  radio: __spreadProps(__spreadValues({}, makePadding(props.padding)), {
    color: `${UNCHECKED_TOGGLE_COLOR} !important`,
    opacity: props.disabled ? 0.5 : 1,
    "&.Mui-checked": {
      color: `${props.color} !important`
    }
  })
}));

// trabecula/components/tooltip/info-tooltip.tsx
var import_jsx_runtime81 = require("react/jsx-runtime");
var InfoTooltip = ({ text }) => /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(TooltipWrapper, { tooltip: text, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(Icon, { name: "InfoOutline", size: "1em", color: colors.custom.lightGrey }) });

// trabecula/components/tooltip/tooltip.tsx
var import_material31 = require("@mui/material");
var import_color9 = __toESM(require("color"));
var import_jsx_runtime82 = require("react/jsx-runtime");
var Tooltip = (_a) => {
  var _b = _a, {
    arrow = true,
    bgColor = colors.overlay,
    borderColor = colors.border,
    children,
    color,
    flexShrink = 0,
    fontSize = "0.95em",
    maxWidth = "25rem",
    minWidth,
    padding = "0.4rem 0.8rem",
    placement = "bottom-start",
    title,
    viewProps = {}
  } = _b, props = __objRest(_b, [
    "arrow",
    "bgColor",
    "borderColor",
    "children",
    "color",
    "flexShrink",
    "fontSize",
    "maxWidth",
    "minWidth",
    "padding",
    "placement",
    "title",
    "viewProps"
  ]);
  const { css } = useClasses46({
    bgColor,
    borderColor,
    color,
    flexShrink,
    fontSize,
    maxWidth,
    minWidth,
    padding
  });
  return /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
    import_material31.Tooltip,
    __spreadProps(__spreadValues({}, props), {
      arrow,
      placement,
      title,
      classes: { arrow: css.arrow, popper: css.popper, tooltip: css.tooltip },
      children: /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(View, __spreadProps(__spreadValues({}, viewProps), { className: css.container, children }))
    })
  );
};
var useClasses46 = makeClasses((props) => {
  const bgColor = (0, import_color9.default)(props.bgColor).fade(0.03).string();
  return {
    arrow: {
      color: bgColor,
      "&::before": {
        border: `1px solid ${props.borderColor}`,
        boxSizing: "border-box"
      }
    },
    container: {
      display: "flex",
      flexShrink: props.flexShrink,
      overflow: "hidden",
      textOverflow: "ellipsis",
      userSelect: "auto",
      "& > *": {
        flexGrow: 1
      }
    },
    tooltip: {
      border: `1px solid ${props.borderColor}`,
      borderRadius: CONTROL_RADIUS,
      maxWidth: props.maxWidth,
      minWidth: props.minWidth,
      padding: props.padding,
      backgroundColor: bgColor,
      color: props.color,
      fontSize: props.fontSize,
      whiteSpace: "pre-wrap",
      width: "max-content",
      boxShadow: "0 0.5rem 1.5rem rgb(0 0 0 / 45%)"
    },
    popper: {
      zIndex: 1e6
    }
  };
});

// trabecula/components/tooltip/tooltip-wrapper.tsx
var import_jsx_runtime83 = require("react/jsx-runtime");
var TooltipWrapper = ({ children, tooltip, tooltipProps = {} }) => {
  const wrap = (c) => /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(Tooltip, __spreadProps(__spreadValues({ title: tooltip }, tooltipProps), { children: c }));
  return /* @__PURE__ */ (0, import_jsx_runtime83.jsx)(
    ConditionalWrap,
    {
      wrap,
      condition: tooltip !== void 0 && !(typeof tooltip === "string" && !(tooltip == null ? void 0 : tooltip.length)),
      children
    }
  );
};

// trabecula/components/wrappers/card.tsx
var import_jsx_runtime84 = require("react/jsx-runtime");
var Card = Comp(
  (_a, ref) => {
    var _b = _a, {
      align,
      bgColor = colors.foreground,
      borderRadiuses = {},
      borders,
      boxShadow,
      children,
      className,
      column = true,
      cursor,
      display = "flex",
      elevated = false,
      flex,
      header,
      headerProps,
      height,
      justify,
      margins,
      maxHeight,
      maxWidth,
      minHeight,
      minWidth,
      onScroll,
      opacity,
      overflow,
      padding = {},
      position,
      row = false,
      spacing,
      width,
      wrap
    } = _b, viewProps = __objRest(_b, [
      "align",
      "bgColor",
      "borderRadiuses",
      "borders",
      "boxShadow",
      "children",
      "className",
      "column",
      "cursor",
      "display",
      "elevated",
      "flex",
      "header",
      "headerProps",
      "height",
      "justify",
      "margins",
      "maxHeight",
      "maxWidth",
      "minHeight",
      "minWidth",
      "onScroll",
      "opacity",
      "overflow",
      "padding",
      "position",
      "row",
      "spacing",
      "width",
      "wrap"
    ]);
    const sizeProps = { flex, maxHeight, maxWidth, minHeight, minWidth, position };
    const hasHeader = !!header;
    borderRadiuses = deepMerge({ bottom: "0.5rem", top: hasHeader ? 0 : "0.5rem" }, borderRadiuses);
    headerProps = deepMerge(
      { bgColor, borders: { all: `1px solid ${colors.border}` }, width: "100%" },
      headerProps != null ? headerProps : {}
    );
    padding = deepMerge({ all: "0.5rem" }, padding);
    const { css } = useClasses47({ boxShadow, elevated, hasHeader });
    return /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
      HeaderWrapper,
      __spreadProps(__spreadValues(__spreadValues({}, sizeProps), viewProps), {
        borderRadiuses,
        className,
        cursor,
        display,
        header,
        headerProps,
        height,
        margins,
        onScroll,
        opacity,
        overflow,
        width,
        children: /* @__PURE__ */ (0, import_jsx_runtime84.jsx)(
          View,
          __spreadProps(__spreadValues({}, sizeProps), {
            borders,
            align,
            justify,
            wrap,
            className: css.root,
            position: position != null ? position : "relative",
            column: column && !row,
            flex: flex != null ? flex : 1,
            bgColor,
            borderRadiuses,
            height,
            onScroll,
            overflow,
            padding,
            ref,
            row,
            spacing,
            width: header ? "100%" : width,
            "aria-label": "card",
            children
          })
        )
      })
    );
  }
);
var useClasses47 = makeClasses((props) => {
  var _a;
  return {
    root: {
      border: `1px solid ${colors.border}`,
      borderTop: props.hasHeader ? "none" : void 0,
      boxShadow: (_a = props.boxShadow) != null ? _a : props.elevated ? "0.1rem 0.1rem 0.3rem rgb(0 0 0 / 50%)" : void 0
    }
  };
});

// trabecula/components/wrappers/card-base/chip.tsx
var import_jsx_runtime85 = require("react/jsx-runtime");
var Chip3 = (_a) => {
  var _b = _a, {
    className,
    flush = false,
    hasFooter,
    opacity = 0.6,
    position
  } = _b, props = __objRest(_b, [
    "className",
    "flush",
    "hasFooter",
    "opacity",
    "position"
  ]);
  const { css, cx } = useClasses48({ flush, hasFooter, opacity, position });
  return /* @__PURE__ */ (0, import_jsx_runtime85.jsx)(Chip2, __spreadProps(__spreadValues({ overMedia: true }, props), { className: cx(css.chip, className) }));
};
var useClasses48 = makeClasses((props) => ({
  chip: {
    position: "absolute",
    top: props.position.includes("top") ? props.flush ? 0 : "0.3rem" : void 0,
    right: props.position.includes("right") ? props.flush ? 0 : "0.3rem" : void 0,
    bottom: props.position.includes("bottom") ? props.hasFooter ? "2rem" : props.flush ? 0 : "0.3rem" : void 0,
    left: props.position.includes("left") ? props.flush ? 0 : "0.3rem" : void 0,
    cursor: "pointer",
    opacity: props.opacity,
    "&:hover": { opacity: Math.min(1, props.opacity + 0.3) }
  }
}));

// trabecula/components/wrappers/card-base/container.tsx
var import_material32 = require("@mui/material");
var import_jsx_runtime86 = require("react/jsx-runtime");
var Container2 = (_a) => {
  var _b = _a, {
    children,
    className,
    disabled,
    display = "block",
    height,
    onClick,
    onDoubleClick,
    selected,
    selectedColor = colors.custom.blue,
    width
  } = _b, viewProps = __objRest(_b, [
    "children",
    "className",
    "disabled",
    "display",
    "height",
    "onClick",
    "onDoubleClick",
    "selected",
    "selectedColor",
    "width"
  ]);
  const { css, cx } = useClasses49({ disabled, display, height, selected, selectedColor, width });
  return /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(View, __spreadProps(__spreadValues({}, viewProps), { className: cx(css.container, className), children: /* @__PURE__ */ (0, import_jsx_runtime86.jsx)(
    import_material32.Paper,
    {
      onClick: !disabled ? onClick : void 0,
      onDoubleClick: !disabled ? onDoubleClick : void 0,
      elevation: 3,
      className: css.paper,
      children
    }
  ) }));
};
var useClasses49 = makeClasses((props, theme) => {
  var _a;
  return {
    container: __spreadProps(__spreadValues({
      position: "relative",
      display: props.display,
      border: "2px solid transparent",
      borderRadius: 4,
      padding: "0.25rem",
      height: (_a = props.height) != null ? _a : "20rem",
      [theme.breakpoints.down("xl")]: props.height ? void 0 : { height: "18rem" },
      [theme.breakpoints.down("lg")]: props.height ? void 0 : { height: "16rem" },
      [theme.breakpoints.down("md")]: props.height ? void 0 : { height: "14rem" },
      [theme.breakpoints.down("sm")]: props.height ? void 0 : { height: "12rem" }
    }, props.width ? { width: props.width } : {}), {
      background: !props.disabled && props.selected ? props.selectedColor : "transparent",
      backgroundClip: "padding-box",
      overflow: "hidden",
      cursor: "pointer",
      userSelect: "none"
    }),
    paper: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      flex: 1,
      height: "100%",
      backgroundColor: colors.foreground,
      backgroundImage: "none",
      border: `1px solid ${colors.border}`,
      userSelect: "none"
    }
  };
});

// trabecula/components/wrappers/card-base/footer.tsx
var import_jsx_runtime87 = require("react/jsx-runtime");
var Footer2 = ({ children }) => {
  const { css } = useClasses50(null);
  return /* @__PURE__ */ (0, import_jsx_runtime87.jsx)(View, { className: css.footer, children });
};
var useClasses50 = makeClasses({
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
    padding: 0,
    height: "3rem",
    background: `linear-gradient(to bottom, transparent, ${colors.foreground})`
  }
});

// trabecula/components/wrappers/card-base/footer-text.tsx
var import_jsx_runtime88 = require("react/jsx-runtime");
var FooterText = (props) => {
  var _a;
  return ((_a = props.text) == null ? void 0 : _a.length) > 0 && /* @__PURE__ */ (0, import_jsx_runtime88.jsx)(Text, { fontSize: "0.9em", width: "100%", textAlign: "center", padding: { all: "0 0.4rem 0.2rem" }, children: props.text });
};

// trabecula/components/wrappers/card-base/image.tsx
var import_react37 = require("react");
var import_jsx_runtime89 = require("react/jsx-runtime");
var Image = ({
  autoAnimate = false,
  children,
  className,
  disabled,
  draggable = false,
  fit = "cover",
  height,
  loading = "lazy",
  onDragEnd,
  onDragStart,
  rounded = "all",
  thumbPaths,
  title
}) => {
  var _a;
  const [hasError, setHasError] = (0, import_react37.useState)(false);
  const [imagePos, setImagePos] = (0, import_react37.useState)(null);
  const [isHovered, setIsHovered] = (0, import_react37.useState)(false);
  const [thumbIndex, setThumbIndex] = (0, import_react37.useState)(0);
  const { css, cx } = useClasses51({ fit, height, imagePos, rounded });
  const thumbPath = (_a = thumbPaths == null ? void 0 : thumbPaths[thumbIndex]) != null ? _a : thumbPaths == null ? void 0 : thumbPaths[0];
  (0, import_react37.useEffect)(() => {
    const interval = !disabled && (autoAnimate || isHovered) && (thumbPaths == null ? void 0 : thumbPaths.length) > 1 ? setInterval(() => setThumbIndex((index) => (index + 1) % thumbPaths.length), 300) : null;
    return () => clearInterval(interval);
  }, [autoAnimate, disabled, isHovered, thumbPaths == null ? void 0 : thumbPaths.length]);
  (0, import_react37.useEffect)(() => {
    setHasError(false);
  }, [thumbPath]);
  const handleError = () => {
    setHasError(true);
  };
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  const handleMouseLeave = () => {
    setIsHovered(false);
    setImagePos(null);
    if (!autoAnimate) setThumbIndex(0);
  };
  const handleMouseMove = (event) => {
    const { height: height2, left, top, width } = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - left;
    const offsetY = event.clientY - top;
    const pos = `${Math.max(0, offsetX) / width * 100}% ${Math.max(0, offsetY) / height2 * 100}%`;
    setImagePos(pos);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime89.jsxs)(
    View,
    {
      className: cx(css.imageContainer, className),
      onMouseEnter: !disabled ? handleMouseEnter : void 0,
      onMouseLeave: handleMouseLeave,
      children: [
        hasError ? /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(View, { className: css.image, children: /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(
          Icon,
          {
            color: colors.custom.grey,
            name: "ImageNotSupported",
            size: "4rem",
            viewProps: { align: "center", height: "100%" }
          }
        ) }) : thumbPath ? /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(
          View,
          {
            component: "img",
            alt: title,
            className: css.image,
            draggable,
            loading,
            onDragEnd,
            onDragStart,
            onError: handleError,
            onMouseMove: fit === "cover" ? handleMouseMove : void 0,
            src: thumbPath
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime89.jsx)(View, { className: css.image }),
        children
      ]
    }
  );
};
var useClasses51 = makeClasses((props) => {
  var _a;
  const radii = __spreadValues(__spreadValues({}, ["all", "top"].includes(props.rounded) && {
    borderTopLeftRadius: "inherit",
    borderTopRightRadius: "inherit"
  }), ["all", "bottom"].includes(props.rounded) && {
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit"
  });
  return {
    image: __spreadProps(__spreadValues({}, radii), {
      height: (_a = props.height) != null ? _a : "inherit",
      width: "100%",
      userSelect: "none",
      transition: "all 100ms ease",
      objectFit: props.fit,
      objectPosition: props.imagePos
    }),
    imageContainer: __spreadProps(__spreadValues({
      position: "relative",
      display: "flex",
      flexDirection: "column",
      borderRadius: "inherit",
      height: "100%"
    }, radii), {
      backgroundColor: "inherit",
      overflow: "hidden"
    })
  };
});

// trabecula/components/wrappers/card-base/tooltip.tsx
var import_jsx_runtime90 = require("react/jsx-runtime");
var Tooltip2 = ({ children, tooltip }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(
    Tooltip,
    {
      enterDelay: 700,
      enterNextDelay: 300,
      minWidth: "15rem",
      title: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(View, { column: true, padding: { all: "0.3rem" }, spacing: "0.5rem", children: tooltip }),
      children: /* @__PURE__ */ (0, import_jsx_runtime90.jsx)(View, { column: true, width: "100%", children })
    }
  );
};

// trabecula/components/wrappers/card-base/index.ts
var CardBase = {
  Chip: Chip3,
  Container: Container2,
  Footer: Footer2,
  FooterText,
  Image,
  Tooltip: Tooltip2
};

// trabecula/components/wrappers/card-grid.tsx
var import_jsx_runtime91 = require("react/jsx-runtime");
var CardGrid = Comp(
  (_a, ref) => {
    var _b = _a, {
      cards,
      cardsProps,
      children,
      className,
      flexFlow = "row wrap",
      maxCards = 6,
      noResultsText = "No results found",
      padding = { all: "0.3rem 0.3rem 7rem" },
      position = "relative"
    } = _b, props = __objRest(_b, [
      "cards",
      "cardsProps",
      "children",
      "className",
      "flexFlow",
      "maxCards",
      "noResultsText",
      "padding",
      "position"
    ]);
    const { css, cx } = useClasses52({ flexFlow, hasCards: cards.length > 0, maxCards, position });
    return /* @__PURE__ */ (0, import_jsx_runtime91.jsxs)(View, __spreadProps(__spreadValues({}, props), { className: cx(css.root, className), children: [
      cards.length ? /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(
        View,
        __spreadProps(__spreadValues({}, cardsProps), {
          padding,
          ref,
          className: cx(css.cards, cardsProps == null ? void 0 : cardsProps.className),
          children: cards
        })
      ) : /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(View, { column: true, flex: 1, children: /* @__PURE__ */ (0, import_jsx_runtime91.jsx)(CenteredText, { text: noResultsText }) }),
      children
    ] }));
  }
);
var useClasses52 = makeClasses((props, theme) => ({
  cards: __spreadProps(__spreadValues({
    display: "flex",
    flexFlow: props.flexFlow,
    flex: "initial",
    overflowY: "auto"
  }, !props.hasCards ? { height: "-webkit-fill-available" } : {}), {
    "& > *": {
      overflow: "hidden",
      flexBasis: `calc(100% / ${props.maxCards})`,
      [theme.breakpoints.down("xl")]: {
        flexBasis: `calc(100% / ${Math.max(1, props.maxCards - 1)})`
      },
      [theme.breakpoints.down("lg")]: {
        flexBasis: `calc(100% / ${Math.max(1, props.maxCards - 2)})`
      },
      [theme.breakpoints.down("md")]: {
        flexBasis: `calc(100% / ${Math.max(1, props.maxCards - 3)})`
      },
      [theme.breakpoints.down("sm")]: {
        flexBasis: `calc(100% / ${Math.max(1, props.maxCards - 4)})`
      }
    }
  }),
  root: {
    position: props.position,
    display: "flex",
    flexDirection: "column",
    flex: 1,
    overflowY: "auto"
  }
}));

// trabecula/components/wrappers/chip.tsx
var import_material33 = require("@mui/material");
var import_color10 = __toESM(require("color"));
var import_jsx_runtime92 = require("react/jsx-runtime");
var FRACTION_SLANT = "0.4em";
var MEDIA_FILL = (0, import_color10.default)(colors.custom.black).fade(0.25).string();
var Chip2 = Comp(
  (_a) => {
    var _b = _a, {
      bgColor = colors.custom.grey,
      className,
      color,
      denominator,
      fontSize,
      fontWeight,
      height,
      icon,
      iconColor,
      iconProps,
      label,
      overMedia = false,
      padding,
      radiuses,
      size = "small",
      width
    } = _b, props = __objRest(_b, [
      "bgColor",
      "className",
      "color",
      "denominator",
      "fontSize",
      "fontWeight",
      "height",
      "icon",
      "iconColor",
      "iconProps",
      "label",
      "overMedia",
      "padding",
      "radiuses",
      "size",
      "width"
    ]);
    const isFraction = denominator != null;
    const { css, cx } = useClasses53({
      bgColor,
      color,
      fontSize,
      fontWeight,
      height,
      overMedia,
      padding,
      radiuses,
      width
    });
    return /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(
      import_material33.Chip,
      __spreadProps(__spreadValues({}, props), {
        size,
        label: isFraction ? /* @__PURE__ */ (0, import_jsx_runtime92.jsxs)(import_jsx_runtime92.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(View, { row: true, align: "center", justify: "center", className: css.numerator, children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(View, { row: true, align: "center", justify: "center", className: css.denominator, children: denominator })
        ] }) : label,
        icon: icon ? /* @__PURE__ */ (0, import_jsx_runtime92.jsx)(
          Icon,
          __spreadValues({
            name: icon,
            color: iconColor,
            size: "inherit",
            margins: { left: "0.5rem !important" }
          }, iconProps)
        ) : void 0,
        className: cx(css.chip, isFraction && css.fraction, className)
      })
    );
  }
);
var useClasses53 = makeClasses((props) => {
  var _a;
  const chipColors = getChipColors(props.bgColor);
  const getFill = (tint) => props.overMedia ? `linear-gradient(${tint}, ${tint}), ${MEDIA_FILL}` : tint;
  return {
    chip: __spreadProps(__spreadValues({}, makeBorderRadiuses(props.radiuses)), {
      height: props.height,
      width: props.width,
      background: getFill(chipColors.background),
      border: chipColors.border,
      color: (_a = props.color) != null ? _a : chipColors.color,
      transition: "all 200ms ease-in-out",
      "&.MuiChip-clickable:hover": {
        background: getFill(getChipColors(props.bgColor, 0.65).background)
      },
      "& > .MuiChip-label": __spreadProps(__spreadValues({}, makePadding(props.padding)), {
        fontSize: props.fontSize,
        fontWeight: props.fontWeight
      })
    }),
    denominator: {
      height: "100%",
      marginLeft: `calc(${FRACTION_SLANT} / -2)`,
      padding: `0 0.6em 0 calc(0.15em + ${FRACTION_SLANT})`,
      backgroundColor: "rgba(0, 0, 0, 0.35)",
      clipPath: `polygon(${FRACTION_SLANT} 0, 100% 0, 100% 100%, 0 100%)`
    },
    fraction: {
      overflow: "hidden",
      "& > .MuiChip-label": {
        display: "grid",
        flex: 1,
        gridTemplateColumns: "1fr 1fr",
        height: "100%",
        padding: 0
      }
    },
    numerator: {
      height: "100%",
      padding: `0 calc(0.15em + ${FRACTION_SLANT} / 2) 0 0.6em`
    }
  };
});

// trabecula/components/wrappers/conditional.tsx
var import_jsx_runtime93 = require("react/jsx-runtime");
var ConditionalWrap = ({
  children,
  condition,
  wrap
}) => condition ? wrap(children) : /* @__PURE__ */ (0, import_jsx_runtime93.jsx)(import_jsx_runtime93.Fragment, { children });

// trabecula/components/wrappers/context-menu/context-menu.tsx
var import_react38 = require("react");
var import_material34 = require("@mui/material");

// trabecula/components/wrappers/context-menu/context-menu-sub-item.tsx
var import_jsx_runtime94 = require("react/jsx-runtime");
var ContextMenuSubItem = ({
  onClose,
  subItem
}) => {
  var _a;
  const color = subItem.color || colors.custom.lightGrey;
  const handleClick = () => {
    subItem.onClick();
    onClose();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime94.jsx)(
    ListItem,
    {
      text: subItem.label,
      icon: subItem.icon,
      iconProps: __spreadValues({ color }, (_a = subItem.iconProps) != null ? _a : {}),
      color,
      onClick: handleClick
    }
  );
};

// trabecula/components/wrappers/context-menu/context-menu-item.tsx
var import_jsx_runtime95 = require("react/jsx-runtime");
var ContextMenuItem = ({
  item,
  onClose
}) => {
  var _a, _b, _c;
  const { css } = useClasses54(null);
  const color = item.color || colors.custom.lightGrey;
  const handleClick = item.onClick ? () => {
    item.onClick();
    onClose();
  } : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime95.jsx)(
    ListItem,
    {
      text: item.label,
      icon: item.icon,
      iconProps: __spreadValues({ color }, (_a = item.iconProps) != null ? _a : {}),
      color,
      iconEnd: ((_b = item.subItems) == null ? void 0 : _b.length) ? "ChevronRight" : null,
      onClick: handleClick,
      className: css.item,
      children: ((_c = item.subItems) == null ? void 0 : _c.length) ? /* @__PURE__ */ (0, import_jsx_runtime95.jsx)(View, { column: true, children: item.subItems.map((subItem) => /* @__PURE__ */ (0, import_jsx_runtime95.jsx)(ContextMenuSubItem, { subItem, onClose }, subItem.label)) }) : null
    }
  );
};
var useClasses54 = makeClasses({
  item: {
    padding: "0.35rem 1rem 0.35rem 0.7rem"
  }
});

// trabecula/components/wrappers/context-menu/context-menu.tsx
var import_jsx_runtime96 = require("react/jsx-runtime");
var ContextMenu = (_a) => {
  var _b = _a, { children, disabled, id, menuItems } = _b, props = __objRest(_b, ["children", "disabled", "id", "menuItems"]);
  const { css } = useClasses55(null);
  const [mouseX, setMouseX] = (0, import_react38.useState)(null);
  const [mouseY, setMouseY] = (0, import_react38.useState)(null);
  const handleContext = (event) => {
    event.preventDefault();
    if (disabled) return;
    setMouseX(event.clientX - 2);
    setMouseY(event.clientY - 4);
  };
  const handleClose = () => {
    setMouseX(null);
    setMouseY(null);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime96.jsxs)(View, __spreadProps(__spreadValues({}, props), { id, onContextMenu: handleContext, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(
      import_material34.Menu,
      {
        open: mouseY !== null,
        onClose: handleClose,
        anchorReference: "anchorPosition",
        anchorPosition: mouseX !== null && mouseY !== null ? { left: mouseX, top: mouseY } : void 0,
        PopoverClasses: { paper: css.contextMenu },
        slotProps: { list: { className: css.contextMenuInner } },
        children: menuItems.filter(Boolean).map((item) => [
          item.divider === "top" ? /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(Divider, {}) : null,
          /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(ContextMenuItem, { item, onClose: handleClose }),
          item.divider === "bottom" ? /* @__PURE__ */ (0, import_jsx_runtime96.jsx)(Divider, {}) : null
        ])
      }
    )
  ] }));
};
var useClasses55 = makeClasses({
  contextMenu: {
    background: colors.overlay
  },
  contextMenuInner: {
    padding: 0
  }
});

// trabecula/components/wrappers/disabled-overlay.tsx
var import_jsx_runtime97 = require("react/jsx-runtime");
var DisabledOverlay = ({
  children,
  isDisabled = false,
  zIndex = 2
}) => {
  const { css } = useClasses56({ isDisabled, zIndex });
  return /* @__PURE__ */ (0, import_jsx_runtime97.jsxs)(import_jsx_runtime97.Fragment, { children: [
    children,
    isDisabled && /* @__PURE__ */ (0, import_jsx_runtime97.jsx)(View, { className: css.disabledOverlay })
  ] });
};
var useClasses56 = makeClasses((props) => ({
  disabledOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
    color: colors.custom.blue,
    backgroundColor: "rgb(255 255 255 / 0.5)",
    zIndex: props == null ? void 0 : props.zIndex,
    opacity: (props == null ? void 0 : props.isDisabled) ? 1 : 0,
    transition: "all 225ms ease-in-out",
    pointerEvents: (props == null ? void 0 : props.isDisabled) ? "auto" : "none"
  }
}));

// trabecula/components/wrappers/divider.tsx
var import_material35 = require("@mui/material");
var import_jsx_runtime98 = require("react/jsx-runtime");
var Divider = Comp(
  (_a, ref) => {
    var _b = _a, {
      alignSelf,
      borderWidth,
      className,
      color,
      flexItem = true,
      height,
      margins = {},
      orientation = "horizontal"
    } = _b, props = __objRest(_b, [
      "alignSelf",
      "borderWidth",
      "className",
      "color",
      "flexItem",
      "height",
      "margins",
      "orientation"
    ]);
    const { css, cx } = useClasses57({ alignSelf, borderWidth, color, height, margins, orientation });
    return /* @__PURE__ */ (0, import_jsx_runtime98.jsx)(
      import_material35.Divider,
      __spreadProps(__spreadValues({}, props), {
        ref,
        flexItem,
        orientation,
        className: cx(css.divider, className)
      })
    );
  }
);
var useClasses57 = makeClasses((props) => ({
  divider: __spreadValues({
    alignSelf: props.alignSelf,
    borderColor: props.color,
    borderBottomWidth: props.orientation === "horizontal" ? props.borderWidth : void 0,
    borderRightWidth: props.orientation === "vertical" ? props.borderWidth : void 0,
    height: props.height
  }, makeMargins(props.margins))
}));

// trabecula/components/wrappers/drop-overlay.tsx
var import_color11 = __toESM(require("color"));
var import_jsx_runtime99 = require("react/jsx-runtime");
var DropOverlay = ({ onDragLeave, onDrop }) => {
  const { css } = useClasses58(null);
  return /* @__PURE__ */ (0, import_jsx_runtime99.jsx)(View, { onDragLeave, onDrop, className: css.overlay });
};
var useClasses58 = makeClasses({
  overlay: {
    backgroundColor: (0, import_color11.default)(colors.custom.blue).fade(0.5).string(),
    border: `15px dashed ${colors.custom.blue}`,
    bottom: 0,
    left: 0,
    opacity: 0.3,
    position: "fixed",
    right: 0,
    top: 0,
    zIndex: 5e3
  }
});

// trabecula/components/wrappers/header.tsx
var import_jsx_runtime100 = require("react/jsx-runtime");
var DEFAULT_HEADER_PROPS = {
  bgColor: colors.foregroundCard,
  borderRadiuses: { top: 6 },
  fontSize: "0.8em",
  justify: "center",
  padding: { all: "0.2rem 0.3rem" },
  row: true
};
var HeaderWrapper = Comp((rawProps, ref) => {
  const _a = rawProps, {
    align,
    bgColor,
    borderRadiuses,
    borders,
    children,
    className,
    column,
    cursor,
    display,
    flex,
    header,
    headerProps = {},
    height = "auto",
    justify,
    margins,
    maxHeight,
    maxWidth,
    minHeight,
    minWidth,
    onScroll,
    opacity,
    overflow,
    padding,
    position = "relative",
    row,
    spacing,
    textProps = {},
    width,
    wrap
  } = _a, viewProps = __objRest(_a, [
    "align",
    "bgColor",
    "borderRadiuses",
    "borders",
    "children",
    "className",
    "column",
    "cursor",
    "display",
    "flex",
    "header",
    "headerProps",
    "height",
    "justify",
    "margins",
    "maxHeight",
    "maxWidth",
    "minHeight",
    "minWidth",
    "onScroll",
    "opacity",
    "overflow",
    "padding",
    "position",
    "row",
    "spacing",
    "textProps",
    "width",
    "wrap"
  ]);
  const boxProps = { borders, className, cursor, opacity };
  const layoutProps = {
    align,
    bgColor,
    borderRadiuses,
    column,
    flex,
    justify,
    maxHeight,
    maxWidth,
    minHeight,
    minWidth,
    padding,
    wrap
  };
  const mergedHeaderProps = deepMerge(DEFAULT_HEADER_PROPS, headerProps);
  const wrapHeader = (content) => /* @__PURE__ */ (0, import_jsx_runtime100.jsxs)(
    View,
    __spreadProps(__spreadValues(__spreadProps(__spreadValues(__spreadValues({}, boxProps), layoutProps), {
      "aria-label": "header-wrapper"
    }), viewProps), {
      ref,
      column: true,
      height,
      margins,
      onScroll,
      overflow,
      width,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime100.jsx)(View, __spreadProps(__spreadValues({}, mergedHeaderProps), { "aria-label": "header", children: typeof header === "string" ? /* @__PURE__ */ (0, import_jsx_runtime100.jsx)(Text, __spreadProps(__spreadValues({ flex: 1, fontSize: mergedHeaderProps.fontSize, textAlign: "center" }, textProps), { children: header })) : header })),
        content
      ]
    })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime100.jsx)(ConditionalWrap, { condition: !!header, wrap: wrapHeader, children: /* @__PURE__ */ (0, import_jsx_runtime100.jsx)(
    View,
    __spreadProps(__spreadValues(__spreadProps(__spreadValues(__spreadValues({}, layoutProps), header ? {} : boxProps), {
      "aria-label": "header-wrapper-content"
    }), header ? {} : viewProps), {
      ref: header ? void 0 : ref,
      display,
      height,
      margins: header ? void 0 : margins,
      onScroll,
      overflow: "overflow" in rawProps ? overflow : "auto",
      position,
      row,
      spacing,
      width: header ? "100%" : width,
      children
    })
  ) });
});

// trabecula/components/wrappers/header-content.tsx
var import_jsx_runtime101 = require("react/jsx-runtime");
var HeaderContent = ({ children, leftNode, rightNode }) => /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(
  ConditionalWrap,
  {
    condition: leftNode !== void 0 || rightNode !== void 0,
    wrap: (wrappedChildren) => /* @__PURE__ */ (0, import_jsx_runtime101.jsxs)(View, { row: true, flex: 1, minWidth: 0, align: "center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(View, { row: true, flex: "1 1 0", minWidth: 0, align: "center", justify: "flex-start", children: leftNode }),
      wrappedChildren,
      /* @__PURE__ */ (0, import_jsx_runtime101.jsx)(View, { row: true, flex: "1 1 0", minWidth: 0, align: "center", justify: "flex-end", children: rightNode })
    ] }),
    children
  }
);

// trabecula/components/wrappers/loading-overlay.tsx
var import_material36 = require("@mui/material");
var import_jsx_runtime102 = require("react/jsx-runtime");
var LoadingOverlay = ({ children, isLoading, spinnerSize, sub }) => {
  const { css } = useClasses59({ isLoading });
  return /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(import_jsx_runtime102.Fragment, { children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime102.jsxs)(
      View,
      {
        column: true,
        align: "center",
        justify: "center",
        spacing: "1rem",
        height: "100%",
        width: "100%",
        opacity: isLoading ? 1 : 0,
        className: css.loadingOverlay,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(import_material36.CircularProgress, { color: "inherit", size: spinnerSize }),
          typeof sub === "string" ? /* @__PURE__ */ (0, import_jsx_runtime102.jsx)(Text, { preset: "title", fontSize: "0.9em", children: sub }) : sub
        ]
      }
    )
  ] });
};
var useClasses59 = makeClasses((props) => ({
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 100,
    transition: "all 225ms ease-in-out",
    pointerEvents: props.isLoading ? "auto" : "none"
  }
}));

// trabecula/components/wrappers/pill.tsx
var import_jsx_runtime103 = require("react/jsx-runtime");
var Pill = Comp(
  (_a, ref) => {
    var _b = _a, { children, fontFamily, fontSize, fontWeight } = _b, viewProps = __objRest(_b, ["children", "fontFamily", "fontSize", "fontWeight"]);
    return /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(
      View,
      __spreadProps(__spreadValues({
        row: true,
        align: "center",
        justify: "center",
        bgColor: "rgba(0, 0, 0, 0.25)",
        flex: "none",
        padding: { all: "0 0.4rem" }
      }, viewProps), {
        ref,
        children: typeof children === "object" ? children : /* @__PURE__ */ (0, import_jsx_runtime103.jsx)(Text, { fontFamily, fontSize, fontWeight, children })
      })
    );
  }
);

// trabecula/components/wrappers/server-status-sync.tsx
var import_react39 = require("react");
var import_jsx_runtime104 = require("react/jsx-runtime");
var joinStatusLabels = (statuses) => statuses.map(({ label }) => label).join(" / ");
var ServerStatusSync = ({
  appName,
  children,
  header,
  ipcRenderer,
  onStatusMessage,
  restartInstruction
}) => {
  const [hasStarted, setHasStarted] = (0, import_react39.useState)(false);
  const [serverToaster] = (0, import_react39.useState)(() => new Toaster());
  const [startupMessage, setStartupMessage] = (0, import_react39.useState)(`Starting ${appName} services...`);
  const pollInterval = (0, import_react39.useRef)(null);
  const previousStatusMessage = (0, import_react39.useRef)(null);
  const wasApplyingConfig = (0, import_react39.useRef)(false);
  const wasDisconnected = (0, import_react39.useRef)(false);
  (0, import_react39.useEffect)(() => {
    let disposed = false;
    let ready = false;
    const notifyServerStatus = (message, type, autoClose) => {
      if (message !== previousStatusMessage.current) onStatusMessage == null ? void 0 : onStatusMessage(message, type);
      previousStatusMessage.current = message;
      serverToaster.toast(message, { autoClose, type });
    };
    const handleServerStatuses = (statuses) => {
      if (disposed) return;
      const failed = statuses.filter(({ state }) => state === "failed");
      const unavailable = statuses.filter(({ state }) => state !== "ready");
      if (!ready) {
        if (!statuses.length || unavailable.length) {
          setStartupMessage(
            [
              failed.length ? `${joinStatusLabels(failed)} failed to start. ${restartInstruction}` : `Starting ${joinStatusLabels(unavailable) || `${appName} services`}...`,
              ...unavailable.filter(({ message }) => message).map(({ label, message }) => `${label}: ${message}`)
            ].join("\n\n")
          );
          startPolling();
          return;
        }
        ready = true;
        setHasStarted(true);
      }
      if (failed.length) {
        stopPolling();
        wasDisconnected.current = true;
        notifyServerStatus(
          `${joinStatusLabels(failed)} failed to restart. Restart ${appName}.`,
          "error",
          false
        );
      } else if (unavailable.length) {
        startPolling();
        wasDisconnected.current = true;
        wasApplyingConfig.current = unavailable.every(({ isConfigRestart }) => isConfigRestart);
        notifyServerStatus(
          wasApplyingConfig.current ? "Applying server configuration..." : `${joinStatusLabels(unavailable)} process unavailable. Attempting to reconnect...`,
          wasApplyingConfig.current ? "info" : "error",
          false
        );
      } else {
        stopPolling();
        if (!wasDisconnected.current) return;
        wasDisconnected.current = false;
        notifyServerStatus(
          wasApplyingConfig.current ? "Server configuration applied." : "Server processes reconnected.",
          "success"
        );
        wasApplyingConfig.current = false;
      }
    };
    const handleServerStatusChanged = (_, statuses) => handleServerStatuses(statuses);
    const pollServerStatuses = () => __async(null, null, function* () {
      try {
        handleServerStatuses(
          yield ipcRenderer.invoke(SERVER_STATUS_IPC.get)
        );
      } catch (e) {
        if (disposed) return;
        if (!ready) {
          setStartupMessage(`Unable to read service status. ${restartInstruction}`);
          startPolling();
          return;
        }
        wasDisconnected.current = true;
        startPolling();
        notifyServerStatus(
          `Unable to check server processes. Restart ${appName} if this persists.`,
          "error",
          false
        );
      }
    });
    const startPolling = () => {
      if (!pollInterval.current) pollInterval.current = setInterval(pollServerStatuses, 2e3);
    };
    const stopPolling = () => {
      if (!pollInterval.current) return;
      clearInterval(pollInterval.current);
      pollInterval.current = null;
    };
    ipcRenderer.on(SERVER_STATUS_IPC.changed, handleServerStatusChanged);
    pollServerStatuses();
    return () => {
      disposed = true;
      stopPolling();
      ipcRenderer.off(SERVER_STATUS_IPC.changed, handleServerStatusChanged);
    };
  }, []);
  return hasStarted ? /* @__PURE__ */ (0, import_jsx_runtime104.jsx)(import_jsx_runtime104.Fragment, { children }) : /* @__PURE__ */ (0, import_jsx_runtime104.jsxs)(View, { column: true, height: "100vh", children: [
    header,
    /* @__PURE__ */ (0, import_jsx_runtime104.jsx)(View, { flex: 1, position: "relative", children: /* @__PURE__ */ (0, import_jsx_runtime104.jsx)(
      LoadingOverlay,
      {
        isLoading: true,
        sub: /* @__PURE__ */ (0, import_jsx_runtime104.jsx)(Text, { preset: "title", fontSize: "0.9em", padding: { all: "1rem" }, whiteSpace: "pre-wrap", children: startupMessage })
      }
    ) })
  ] });
};

// trabecula/components/wrappers/side-scroller.tsx
var import_react40 = require("react");
var import_jsx_runtime105 = require("react/jsx-runtime");
var SideScroller = ({ children, className, innerClassName }) => {
  const ref = (0, import_react40.useRef)(null);
  const { width } = useElementResize(ref);
  const [buttonVisibility, setButtonVisibility] = (0, import_react40.useState)({
    isLeftButtonVisible: false,
    isRightButtonVisible: false
  });
  const { css, cx } = useClasses60(buttonVisibility);
  const handleScroll = (direction) => {
    if (!ref.current) return;
    const scrollAmount = (direction === "left" ? -1 : 1) * width / 2;
    ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };
  const updateButtonVisibility = () => {
    const node = ref.current;
    const hasOverflow = node && node.clientWidth < node.scrollWidth;
    const isLeftButtonVisible = !!hasOverflow && node.scrollLeft > 0;
    const isRightButtonVisible = !!hasOverflow && node.clientWidth + node.scrollLeft < node.scrollWidth - 5;
    setButtonVisibility(
      (prev) => prev.isLeftButtonVisible === isLeftButtonVisible && prev.isRightButtonVisible === isRightButtonVisible ? prev : { isLeftButtonVisible, isRightButtonVisible }
    );
  };
  (0, import_react40.useEffect)(() => {
    const node = ref.current;
    const scrollListener = debounce(updateButtonVisibility, 50);
    node.addEventListener("scroll", scrollListener);
    return () => {
      node.removeEventListener("scroll", scrollListener);
      scrollListener.cancel();
    };
  }, []);
  (0, import_react40.useEffect)(() => {
    updateButtonVisibility();
  }, [children, width]);
  return /* @__PURE__ */ (0, import_jsx_runtime105.jsxs)(View, { className: cx(css.root, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(
      IconButton,
      {
        name: "ChevronLeft",
        onClick: () => handleScroll("left"),
        className: cx(css.scrollButton, "left"),
        size: "large"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(View, { ref, className: cx(css.items, innerClassName), children }),
    /* @__PURE__ */ (0, import_jsx_runtime105.jsx)(
      IconButton,
      {
        name: "ChevronRight",
        onClick: () => handleScroll("right"),
        className: cx(css.scrollButton, "right"),
        size: "large"
      }
    )
  ] });
};
var useClasses60 = makeClasses((props) => ({
  items: {
    display: "flex",
    flexFlow: "row nowrap",
    flex: 1,
    overflowX: "auto",
    overflowY: "hidden",
    "& > *:last-child": {
      marginRight: "1rem"
    },
    "&::-webkit-scrollbar": {
      display: "none"
    }
  },
  root: {
    display: "flex",
    flexFlow: "row nowrap",
    alignItems: "center",
    minWidth: 0,
    overflowX: "auto",
    scrollBehavior: "smooth",
    "&::-webkit-scrollbar": {
      display: "none"
    }
  },
  scrollButton: {
    margin: "0 0.2rem",
    width: "1rem",
    height: "1rem",
    backgroundColor: colors.custom.blue,
    "&:hover": {
      backgroundColor: colors.custom.blue
    },
    "& svg": {
      width: "0.6em",
      height: "0.6em"
    },
    "&.left": {
      display: props.isLeftButtonVisible ? "flex" : "none"
    },
    "&.right": {
      display: props.isRightButtonVisible ? "flex" : "none"
    }
  }
}));

// trabecula/components/wrappers/tab-container.tsx
var import_react41 = require("react");
var import_material37 = require("@mui/material");
var import_color12 = __toESM(require("color"));
var import_jsx_runtime106 = require("react/jsx-runtime");
var TabContainer = ({
  activeTab,
  borderRadius = "0.5rem",
  color = colors.custom.blue,
  contentClassName,
  headerRightNode,
  maxWidth,
  minHeight,
  onTabChange,
  pillPosition = "right",
  tabHeight = "1.5rem",
  tabs,
  viewProps = {},
  withBorder = false
}) => {
  const { css, cx } = useClasses61({
    borderRadius,
    color,
    maxWidth,
    minHeight,
    tabHeight,
    withBorder
  });
  const [selectedTab, setSelectedTab] = (0, import_react41.useState)("0");
  const currentTab = activeTab != null ? activeTab : selectedTab;
  const pillBgColor = (0, import_color12.default)(color).isDark() ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.25)";
  const handleChange = (_event, tabIndex) => {
    if (activeTab === void 0) setSelectedTab(tabIndex);
    onTabChange == null ? void 0 : onTabChange(tabIndex);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime106.jsxs)(View, __spreadProps(__spreadValues({ column: true, height: "100%", minHeight: 0 }, viewProps), { children: [
    /* @__PURE__ */ (0, import_jsx_runtime106.jsxs)(View, { row: true, height: tabHeight, className: css.header, children: [
      /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
        import_material37.Tabs,
        {
          "aria-label": "tabs",
          className: css.tabList,
          onChange: handleChange,
          value: currentTab,
          variant: "scrollable",
          children: tabs.map((tab, index) => /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
            import_material37.Tab,
            {
              className: css.tab,
              label: tab.pill !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
                PillLabel,
                {
                  pill: tab.pill,
                  pillPosition,
                  pillProps: { bgColor: pillBgColor },
                  spacing: "0.4rem",
                  children: /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(Text, { children: tab.label })
                }
              ) : tab.label,
              value: index.toString(),
              wrapped: true
            },
            index
          ))
        }
      ),
      headerRightNode && /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(View, { flex: "none", height: "100%", children: headerRightNode })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(View, { className: cx(css.content, contentClassName), "aria-label": "tab-content", children: tabs.map((tab, index) => {
      const isActive = currentTab === index.toString();
      return tab.keepMounted || isActive ? /* @__PURE__ */ (0, import_jsx_runtime106.jsx)(
        View,
        {
          "aria-label": tab.label,
          className: cx(css.tabPanel, !isActive && css.hidden),
          role: "tabpanel",
          children: tab.content
        },
        index
      ) : null;
    }) })
  ] }));
};
var useClasses61 = makeClasses((props) => {
  var _a;
  return {
    content: {
      border: props.withBorder ? `1px solid ${colors.border}` : void 0,
      borderRadius: props.withBorder ? `0 0 ${props.borderRadius} ${props.borderRadius}` : void 0,
      borderTop: "none",
      flex: 1,
      maxWidth: props.maxWidth,
      minHeight: (_a = props.minHeight) != null ? _a : 0,
      padding: "0.4rem"
    },
    header: {
      backgroundColor: props.color,
      border: props.withBorder ? `1px solid ${colors.border}` : void 0,
      borderBottom: "none",
      borderRadius: props.withBorder ? `${props.borderRadius} ${props.borderRadius} 0 0` : void 0,
      flexShrink: 0
    },
    hidden: {
      display: "none"
    },
    tab: {
      "&.Mui-selected": {
        backgroundColor: props.color,
        borderBottom: "none",
        color: colors.custom.white
      },
      "&:hover": {
        backgroundColor: (0, import_color12.default)(props.color).lighten(0.3).string(),
        transition: "all 200ms ease-in-out"
      },
      "&:not(:last-child)": {
        borderRight: `1px solid ${colors.border}`
      },
      backgroundColor: props.color,
      color: colors.custom.lightGrey,
      height: props.tabHeight,
      minHeight: 0,
      minWidth: "7em",
      padding: "0.3rem 0.5rem",
      textTransform: "none",
      transition: "all 200ms ease-in-out",
      whiteSpace: "break-spaces"
    },
    tabList: {
      "& .MuiTabs-indicator": { backgroundColor: colors.custom.blue },
      backgroundColor: props.color,
      borderRadius: props.withBorder ? `${props.borderRadius} ${props.borderRadius} 0 0` : void 0,
      flex: 1,
      height: props.tabHeight,
      minHeight: 0,
      minWidth: 0
    },
    tabPanel: {
      height: "100%",
      padding: 0
    }
  };
});

// trabecula/components/wrappers/uniform-list.tsx
var import_jsx_runtime107 = require("react/jsx-runtime");
var UniformList = (_a) => {
  var _b = _a, { children, uniformWidth } = _b, props = __objRest(_b, ["children", "uniformWidth"]);
  const { css, cx } = useClasses62({ uniformWidth });
  return /* @__PURE__ */ (0, import_jsx_runtime107.jsx)(View, __spreadProps(__spreadValues({}, props), { className: cx(css.uniform, props == null ? void 0 : props.className), children }));
};
var useClasses62 = makeClasses((props) => ({
  uniform: {
    "& > *": {
      flexBasis: "100%",
      maxWidth: props.uniformWidth
    }
  }
}));

// trabecula/components/wrappers/view.tsx
var import_react42 = require("react");
var View = Comp(
  (_a, ref) => {
    var _b = _a, {
      align,
      bgColor,
      borderRadiuses,
      borders,
      children,
      className,
      column,
      component = "div",
      cursor,
      display,
      flex,
      height,
      justify,
      margins,
      maxHeight,
      maxWidth,
      minHeight,
      minWidth,
      opacity,
      overflow,
      padding,
      position,
      row,
      spacing,
      width,
      wrap
    } = _b, props = __objRest(_b, [
      "align",
      "bgColor",
      "borderRadiuses",
      "borders",
      "children",
      "className",
      "column",
      "component",
      "cursor",
      "display",
      "flex",
      "height",
      "justify",
      "margins",
      "maxHeight",
      "maxWidth",
      "minHeight",
      "minWidth",
      "opacity",
      "overflow",
      "padding",
      "position",
      "row",
      "spacing",
      "width",
      "wrap"
    ]);
    if (row) column = false;
    const { css, cx } = useClasses63({
      align,
      bgColor,
      borderRadiuses,
      borders,
      column,
      cursor,
      display,
      flex,
      height,
      justify,
      margins,
      maxHeight,
      maxWidth,
      minHeight,
      minWidth,
      opacity,
      overflow,
      padding,
      position,
      row,
      spacing,
      width,
      wrap
    });
    return (0, import_react42.createElement)(
      component,
      __spreadProps(__spreadValues({}, props), { className: cx(className, css.view), ref }),
      children
    );
  }
);
var useClasses63 = makeClasses((props) => {
  var _a;
  return {
    view: __spreadValues(__spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
      position: props.position,
      display: (_a = props.display) != null ? _a : props.column || props.row ? "flex" : void 0,
      flexDirection: props.column ? "column" : props.row ? "row" : void 0,
      flex: props.flex,
      flexWrap: props.wrap,
      alignItems: props.align,
      justifyContent: props.justify
    }, makeBorders(props.borders)), makeBorderRadiuses(props.borderRadiuses)), makeMargins(props.margins)), makePadding(props.padding)), {
      maxHeight: props.maxHeight,
      maxWidth: props.maxWidth,
      minHeight: props.minHeight,
      minWidth: props.minWidth,
      height: props.height,
      width: props.width,
      backgroundColor: props.bgColor,
      opacity: props.opacity,
      overflow: props.overflow,
      cursor: props.cursor
    }), props.spacing ? {
      "& > *:not(:last-child)": {
        [props.column ? "marginBottom" : "marginRight"]: props.spacing
      }
    } : {})
  };
});

// trabecula/views/mui-provider.tsx
var import_react43 = require("react");
var import_cache = __toESM(require("@emotion/cache"));
var import_react44 = require("@emotion/react");
var import_material38 = require("@mui/material");
var import_tss_react2 = require("tss-react");
var import_jsx_runtime108 = require("react/jsx-runtime");
var PortalContainerContext = (0, import_react43.createContext)(void 0);
var usePortalContainer = () => (0, import_react43.useContext)(PortalContainerContext);
var makeTheme = ({ portalContainer, titleBarHeight } = {}) => (0, import_material38.createTheme)({
  components: {
    MuiDialog: { styleOverrides: { root: { top: titleBarHeight } } },
    MuiModal: { defaultProps: { container: portalContainer } },
    MuiPopover: { defaultProps: { container: portalContainer } },
    MuiPopper: { defaultProps: { container: portalContainer } }
  },
  palette: { divider: colors.border, mode: "dark", primary: { main: colors.custom.blue } },
  typography: { fontFamily: "Karla" }
});
var MuiProvider = ({
  children,
  portalContainer,
  styleContainer,
  titleBarHeight
}) => {
  const [theme] = (0, import_react43.useState)(() => makeTheme({ portalContainer, titleBarHeight }));
  const [muiCache] = (0, import_react43.useState)(
    () => (0, import_cache.default)({ container: styleContainer, key: "mui", prepend: true, stylisPlugins: [] })
  );
  const [tssCache] = (0, import_react43.useState)(
    () => (0, import_cache.default)({ container: styleContainer, key: "tss", stylisPlugins: [] })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_react43.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_react44.CacheProvider, { value: muiCache, children: /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_tss_react2.TssCacheProvider, { value: tssCache, children: /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(import_material38.ThemeProvider, { theme, children: /* @__PURE__ */ (0, import_jsx_runtime108.jsx)(PortalContainerContext.Provider, { value: portalContainer, children }) }) }) }) });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  AccordionGroup,
  ActivityModal,
  ActivityOperationCard,
  AreaChart,
  AutoComplete,
  Button,
  ButtonWithInset,
  Card,
  CardBase,
  CardGrid,
  CenteredText,
  Checkbox,
  Chip,
  ChipInput,
  ColorPicker,
  Comp,
  ConditionalWrap,
  ConfirmModal,
  ContextMenu,
  ContextMenuItem,
  ContextMenuSubItem,
  DASHBOARD_DRAG_HANDLE_CLASS,
  DASHBOARD_HOVER_ONLY_CLASS,
  DEFAULT_INPUT_HEADER_PROPS,
  DENSE_INPUT_PADDING,
  DashboardCard,
  DashboardEditingContext,
  DashboardGrid,
  DataGrid,
  DataGridHeader,
  DataGridRow,
  DateDetail,
  DateInput,
  DateRange,
  DeselectAllButton,
  Detail,
  DetailRows,
  DisabledOverlay,
  Divider,
  DropOverlay,
  Dropdown,
  Field,
  FilterHeader,
  FilterMenu,
  HeaderContent,
  HeaderWrapper,
  Icon,
  IconButton,
  IconPicker,
  InfoTooltip,
  Input,
  KANBAN_PRIORITY_META,
  Kanban,
  KanbanCard,
  KanbanCardEditor,
  KanbanColumn,
  LabelColumns,
  LabelColumnsContext,
  Link,
  List,
  ListItem,
  LoadingOverlay,
  LogOpsInput,
  MULTI_INPUT_ROW_HEIGHT,
  MenuButton,
  Modal,
  ModalGroupContext,
  MuiProvider,
  MultiActionButton,
  MultiInput,
  MultiInputList,
  MultiInputListRow,
  MultiInputRow,
  NumInput,
  NumRange,
  Pagination,
  PickerField,
  Pill,
  ProgressBar,
  ProgressCircle,
  Radio,
  RangeWrapper,
  SelectAllButton,
  SelectAllInQueryButton,
  SelectionButtons,
  ServerStatusSync,
  SideScroller,
  Slider,
  SortMenu,
  SortRow,
  SortableHandle,
  SortableList,
  TEXT_PRESETS,
  TabContainer,
  Table,
  TaskQueue,
  TaskQueueRow,
  Text,
  TimeInput,
  Tooltip,
  TooltipWrapper,
  TruncatedText,
  UNCHECKED_TOGGLE_COLOR,
  UniformList,
  View,
  clampDataGridColumnWidth,
  compareDataGridValues,
  createAutoCompleteOptions,
  dataGridCellClasses,
  deselectAll,
  getDataGridCellLayout,
  getDataGridColumnValue,
  getDataGridValueText,
  getTextTruncation,
  makeTheme,
  selectAllInQuery,
  selectAllInView,
  useAccordionGroup,
  useAccordionGroupSection,
  usePortalContainer
});
//# sourceMappingURL=index.js.map