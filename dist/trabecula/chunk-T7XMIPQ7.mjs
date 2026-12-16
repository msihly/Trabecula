import {
  COUNTRY_FLAG_LIGATURES,
  ICON_LIGATURES,
  ICON_NAMES
} from "./chunk-G36S4QKQ.mjs";
import {
  CONTROL_RADIUS,
  DENSE_FORM_ROW_HEIGHT,
  FORM_ROW_HEIGHT,
  Fmt,
  KANBAN_PRIORITIES,
  LOGICAL_OPS,
  PALETTE,
  PALETTE_SWATCHES,
  SERVER_STATUS_IPC,
  _CONSTANTS,
  chunkArray,
  dayjs,
  debounce,
  deepClone,
  deepMerge,
  getCountLabel,
  getPaletteColorName,
  handleErrors,
  isDeepEqual
} from "./chunk-ERRIWTBG.mjs";
import {
  __async,
  __objRest,
  __publicField,
  __spreadProps,
  __spreadValues,
  __yieldStar
} from "./chunk-5Q6I7MMU.mjs";

// trabecula/utils/client/css.ts
import { colors as muiColors } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Color from "color";
import { createMakeAndWithStyles } from "tss-react";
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
var { makeStyles } = createMakeAndWithStyles({ useTheme });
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
  mui: muiColors,
  overlay: "#303035",
  palette: PALETTE,
  swatches: PALETTE_SWATCHES
};
var getChipColors = (color, opacity = 0.5) => {
  const tint = Color(color).lighten(0.2);
  return {
    background: tint.fade(1 - opacity).toString(),
    border: `2px solid ${color}`,
    color: getContrastText(tint.mix(Color(colors.foreground), 0.5).hex())
  };
};
var getContrastText = (background) => {
  const color = Color(background);
  return color.contrast(Color(customColors.white)) >= color.contrast(Color(customColors.black)) ? customColors.white : customColors.black;
};

// trabecula/utils/client/hooks.ts
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { isObservable, toJS } from "mobx";
import { getSnapshot, isTreeNode } from "mobx-keystone";
var getComparisonValue = (value) => isTreeNode(value) ? getSnapshot(value) : isObservable(value) ? toJS(value) : value;
var useDeepEffect = (cb, deps) => {
  const dependencies = useDeepMemo(deps.map(getComparisonValue));
  useEffect(cb, [dependencies]);
};
var useDeepMemo = (value) => {
  const comparisonValue = getComparisonValue(value);
  const comparisonRef = useRef(void 0);
  const depRef = useRef(0);
  const valueRef = useRef(value);
  if (!isDeepEqual(comparisonValue, comparisonRef.current)) {
    comparisonRef.current = deepClone(comparisonValue);
    depRef.current += 1;
    valueRef.current = value;
  }
  return useMemo(() => valueRef.current, [depRef.current]);
};
var useElementResize = (ref, condition) => {
  const [dimensions, setDimensions] = useState({ height: 0, left: 0, top: 0, width: 0 });
  useEffect(() => {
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
var useForceUpdate = () => {
  const [, setTick] = useState(0);
  return useCallback(() => setTick((tick) => tick + 1), []);
};
var useLazyLoad = (containerRef, options) => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);
  useEffect(() => {
    var _a, _b;
    if (!containerRef.current) return;
    observerRef.current = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting);
      },
      {
        rootMargin: (_a = options == null ? void 0 : options.rootMargin) != null ? _a : "200px 0px",
        threshold: (_b = options == null ? void 0 : options.threshold) != null ? _b : 0
      }
    );
    observerRef.current.observe(containerRef.current);
    return () => {
      var _a2;
      return (_a2 = observerRef.current) == null ? void 0 : _a2.disconnect();
    };
  }, [options == null ? void 0 : options.rootMargin, options == null ? void 0 : options.threshold]);
  return isVisible;
};

// trabecula/utils/client/miscellaneous.ts
var copyToClipboard = (value, message) => __async(null, null, function* () {
  try {
    yield navigator.clipboard.writeText(value);
    if (message) toast.info(message);
  } catch (e) {
    toast.error("Failed to copy to clipboard");
  }
});

// trabecula/utils/client/mobx.ts
var mobxKeystoneBindings = null;
var initMobx = (bindings) => mobxKeystoneBindings = bindings;
var getMobx = () => {
  if (!mobxKeystoneBindings) throw new Error("Call initMobx() at app startup");
  return mobxKeystoneBindings;
};

// trabecula/utils/client/pagination.ts
import { useEffect as useEffect2, useState as useState2 } from "react";
var usePaginatedList = (loadPage, { pollIntervalMs = 0 } = {}) => {
  const [error, setError] = useState2("");
  const [isLoading, setIsLoading] = useState2(true);
  const [items, setItems] = useState2([]);
  const [page, setPage] = useState2(1);
  const [pageCount, setPageCount] = useState2(1);
  const [revision, setRevision] = useState2(0);
  useEffect2(() => {
    const controller = new AbortController();
    let timer;
    setIsLoading(true);
    setError("");
    const load = () => __async(null, null, function* () {
      var _a;
      try {
        const result = yield loadPage(page, controller.signal);
        if (!controller.signal.aborted) {
          const count = Math.max(1, result.pageCount);
          setError("");
          setPageCount(count);
          if (page > count) setPage(count);
          else setItems(result.items);
        }
      } catch (error2) {
        if (!controller.signal.aborted) setError((_a = error2 == null ? void 0 : error2.message) != null ? _a : String(error2));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          if (pollIntervalMs > 0) timer = setTimeout(load, pollIntervalMs);
        }
      }
    });
    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [loadPage, page, pollIntervalMs, revision]);
  const refresh = () => setRevision((value) => value + 1);
  return { error, isLoading, items, page, pageCount, refresh, setError, setPage };
};

// trabecula/utils/client/queue.ts
var makeQueue = ({
  action,
  items,
  logPrefix = "Refreshed",
  logSuffix,
  onComplete,
  queue,
  withTabTitle
}) => {
  return new Promise((resolve, reject) => {
    const totalCount = items.length;
    let completedCount = 0;
    let completion;
    let hasError = false;
    let isComplete = false;
    const getToastText = () => `${logPrefix} ${completedCount} / ${totalCount} ${logSuffix}${isComplete ? "." : "..."}`;
    const toaster = new Toaster();
    const complete = () => {
      if (!completion) {
        isComplete = true;
        updateProgress();
        completion = Promise.resolve().then(() => onComplete == null ? void 0 : onComplete(hasError)).then(() => resolve(), reject);
      }
      return completion;
    };
    const onEscape = () => {
      queue.cancel();
      return complete();
    };
    const updateProgress = () => {
      toaster.toast(getToastText(), {
        autoClose: isComplete ? 3e3 : false,
        type: isComplete ? hasError ? "error" : "success" : "info"
      });
      if (withTabTitle)
        document.title = isComplete ? hasError ? "\u274C Error!" : "\u2705 Done!" : `[${completedCount}/${totalCount}] Downloading`;
    };
    updateProgress();
    if (!totalCount) complete();
    else {
      for (const item of items) {
        queue.add(() => action(item, onEscape)).catch((error) => {
          var _a;
          if (!isComplete) {
            hasError = true;
            console.error(error);
            toast.error((_a = error == null ? void 0 : error.message) != null ? _a : String(error));
          }
        }).finally(() => {
          if (!isComplete) {
            completedCount++;
            if (completedCount >= totalCount) complete();
            else updateProgress();
          }
        });
      }
    }
  });
};

// trabecula/utils/client/scrolling.ts
import { useEffect as useEffect3, useRef as useRef2, useState as useState3 } from "react";
var useDragScroll = ({ listRef, momentum = 0.8 }) => {
  const dragDirection = useRef2(null);
  const dragResetTimeout = useRef2(null);
  const initialMouseX = useRef2(null);
  const momentumId = useRef2(null);
  const removeDragListeners = useRef2(null);
  const scrollFinal = useRef2(0);
  const scrollStart = useRef2(0);
  const velocity = useRef2(0);
  const [isDragging, setIsDragging] = useState3(false);
  useEffect3(() => {
    return () => {
      var _a;
      clearTimeout(dragResetTimeout.current);
      cancelAnimationFrame(momentumId.current);
      (_a = removeDragListeners.current) == null ? void 0 : _a.call(removeDragListeners);
    };
  }, []);
  const handleMouseDown = (event) => {
    var _a, _b;
    const element = (_a = listRef.current) == null ? void 0 : _a.element;
    if (!element || event.button !== 0) return;
    clearTimeout(dragResetTimeout.current);
    (_b = removeDragListeners.current) == null ? void 0 : _b.call(removeDragListeners);
    setIsDragging(false);
    initialMouseX.current = event.clientX;
    scrollStart.current = element.scrollLeft;
    velocity.current = 0;
    cancelMomentumTracking();
    document.addEventListener("mousemove", mouseMoveHandler);
    document.addEventListener("mouseup", mouseUpHandler);
    removeDragListeners.current = () => {
      document.removeEventListener("mousemove", mouseMoveHandler);
      document.removeEventListener("mouseup", mouseUpHandler);
    };
  };
  const mouseMoveHandler = (event) => {
    var _a;
    const element = (_a = listRef.current) == null ? void 0 : _a.element;
    if (!element) return;
    const walk = (event.clientX - initialMouseX.current) * 3;
    const newScrollLeft = scrollStart.current - walk;
    const isScrollValid = validateScrollLeft(element, newScrollLeft);
    if (!isScrollValid) return;
    element.scrollLeft = newScrollLeft;
    velocity.current = newScrollLeft - scrollStart.current;
    dragDirection.current = velocity.current > 0 ? "left" : "right";
    if (Math.abs(velocity.current) > 5) setIsDragging(true);
  };
  const mouseUpHandler = () => {
    var _a, _b, _c, _d;
    scrollFinal.current = (_c = (_b = (_a = listRef.current) == null ? void 0 : _a.element) == null ? void 0 : _b.scrollLeft) != null ? _c : scrollStart.current;
    if (Math.abs(scrollFinal.current - scrollStart.current) > 5) {
      velocity.current = Math.max(Math.abs(velocity.current), 30) * (dragDirection.current === "right" ? -1 : 1);
      beginMomentumTracking();
    }
    dragResetTimeout.current = setTimeout(() => setIsDragging(false), 0);
    (_d = removeDragListeners.current) == null ? void 0 : _d.call(removeDragListeners);
    removeDragListeners.current = null;
  };
  const validateScrollLeft = (element, newScrollLeft) => newScrollLeft >= 0 && newScrollLeft <= element.scrollWidth - element.clientWidth * 0.8;
  const beginMomentumTracking = () => {
    cancelMomentumTracking();
    momentumId.current = requestAnimationFrame(momentumLoop);
  };
  const cancelMomentumTracking = () => cancelAnimationFrame(momentumId.current);
  const momentumLoop = () => {
    var _a;
    const element = (_a = listRef.current) == null ? void 0 : _a.element;
    if (!element) return;
    const newScrollLeft = element.scrollLeft + velocity.current;
    const isScrollValid = validateScrollLeft(element, newScrollLeft);
    if (!isScrollValid) return;
    element.scrollLeft = newScrollLeft;
    velocity.current *= momentum;
    if (Math.abs(velocity.current) > 0.5) momentumId.current = requestAnimationFrame(momentumLoop);
  };
  return { handleMouseDown, isDragging };
};

// trabecula/utils/client/store.ts
import { prop } from "mobx-keystone";
var asyncAction = (fn) => {
  const { _async, _await } = getMobx();
  return _async(function* (input) {
    if (typeof fn !== "function") throw new Error("Provided function is not a function");
    const boundFn = fn.bind(this);
    return yield* __yieldStar(_await(handleErrors(() => boundFn(input))));
  });
};
var attachTouchedTracker = (model) => {
  const { onPatches } = getMobx();
  onPatches(model, (patches) => {
    const touched = model._touched;
    for (const p of patches) {
      if (p.path.length !== 1) continue;
      const key = p.path[0];
      if (key === "_touched" || touched[key]) continue;
      touched[key] = true;
    }
  });
};
var clearTouched = (model, keys) => {
  for (const k of keys) model._touched[k] = false;
};
var derefMobx = (value) => {
  const { getSnapshot: getSnapshot2, isTreeNode: isTreeNode2 } = getMobx();
  if (value === null || typeof value !== "object") return value;
  else if (isTreeNode2(value)) return getSnapshot2(value);
  else if (Array.isArray(value)) {
    const len = value.length;
    let changed = false;
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
      const v = derefMobx(value[i]);
      if (v !== value[i]) changed = true;
      out[i] = v;
    }
    return changed ? out : value;
  } else {
    let changed = false;
    const out = {};
    for (const k in value) {
      const v = derefMobx(value[k]);
      if (v !== value[k]) changed = true;
      out[k] = v;
    }
    return changed ? out : value;
  }
};
var makeTouchedProp = () => ({
  _touched: prop(() => ({}))
});
var triggerAllTouched = (model) => {
  const touched = model._touched;
  for (const k in touched) touched[k] = true;
};
var validateProp = (store, field, validator) => {
  var _a;
  if (!((_a = store._touched) == null ? void 0 : _a[field])) return "";
  return validator() || "";
};

// trabecula/utils/client/toast.tsx
import {
  toast as _toast,
  ToastContainer as ToastContainerBase
} from "react-toastify/unstyled";

// trabecula/components/comp.tsx
import { forwardRef } from "react";
import { observer } from "mobx-react-lite";
function Comp(component) {
  const Wrapped = forwardRef((props, ref) => component(props, ref));
  return observer(Wrapped);
}

// trabecula/components/activity/activity-modal.tsx
import { jsx, jsxs } from "react/jsx-runtime";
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
  }) => /* @__PURE__ */ jsxs(Modal.Container, { onClose, height: "90%", width: "90%", children: [
    /* @__PURE__ */ jsx(Modal.Header, { children: /* @__PURE__ */ jsx(Text, { preset: "title", children: title }) }),
    /* @__PURE__ */ jsxs(Modal.Content, { flex: 1, minHeight: 0, minWidth: 0, overflow: "hidden auto", spacing: "0.5rem", children: [
      error && /* @__PURE__ */ jsx(Text, { color: colors.custom.red, overflowWrap: "anywhere", whiteSpace: "pre-wrap", children: error }),
      isLoading && /* @__PURE__ */ jsx(Text, { children: "Loading background operations..." }),
      !isLoading && !error && isEmpty && /* @__PURE__ */ jsx(Text, { children: "No background operations." }),
      children
    ] }),
    /* @__PURE__ */ jsx(Pagination, { inline: true, count: pageCount, page, onChange: onPageChange, siblingCount: 2 }),
    /* @__PURE__ */ jsxs(Modal.Footer, { children: [
      /* @__PURE__ */ jsx(Button, { text: "Refresh", icon: "Refresh", onClick: onRefresh, disabled: isLoading }),
      /* @__PURE__ */ jsx(Button, { text: "Close", icon: "Close", onClick: onClose })
    ] })
  ] })
);

// trabecula/components/activity/operation-card.tsx
import { LinearProgress } from "@mui/material";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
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
    const { css } = useClasses(null);
    return /* @__PURE__ */ jsxs2(Card, { flex: "none", minWidth: 0, padding: { all: "0.6rem" }, spacing: "0.4rem", width: "100%", children: [
      /* @__PURE__ */ jsxs2(View, { row: true, align: "center", justify: "space-between", spacing: "1rem", wrap: "wrap", children: [
        /* @__PURE__ */ jsxs2(View, { row: true, flex: 1, align: "center", minWidth: 0, spacing: "0.5rem", children: [
          /* @__PURE__ */ jsx2(Icon, { color: statusColor, name: icon }),
          /* @__PURE__ */ jsx2(Text, { minWidth: 0, overflowWrap: "anywhere", whiteSpace: "normal", children: label })
        ] }),
        /* @__PURE__ */ jsxs2(View, { row: true, align: "center", spacing: "0.75rem", wrap: "wrap", children: [
          /* @__PURE__ */ jsx2(Text, { color: statusColor, fontSize: "0.8em", whiteSpace: "nowrap", children: statusText }),
          controls
        ] })
      ] }),
      isActive && /* @__PURE__ */ jsx2(
        LinearProgress,
        {
          value: totalCount > 0 ? Math.min(100, Math.max(0, processedCount / totalCount * 100)) : 0,
          variant: totalCount > 0 ? "determinate" : "indeterminate"
        }
      ),
      (error || message) && /* @__PURE__ */ jsx2(View, { maxHeight: "12rem", minWidth: 0, overflow: "hidden auto", children: /* @__PURE__ */ jsx2(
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
      dateText && /* @__PURE__ */ jsx2(Text, { color: colors.custom.lightGrey, flex: "none", fontSize: "0.8em", whiteSpace: "normal", children: dateText }),
      children
    ] });
  }
);
var useClasses = makeClasses({
  message: { userSelect: "text" }
});

// trabecula/components/buttons/button.tsx
import {
  Button as MuiButton
} from "@mui/material";
import Color2 from "color";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses2({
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
  const pillNode = hasPill && /* @__PURE__ */ jsx3(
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
  return /* @__PURE__ */ jsx3(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ jsxs3(
    MuiButton,
    __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, props), {
      size,
      variant
    }), href ? { component: "a", href } : {}), {
      className: cx(css.root, className),
      children: [
        /* @__PURE__ */ jsx3(LoadingOverlay, { isLoading: loading, spinnerSize: iconSize }),
        pillPosition === "left" && pillNode,
        /* @__PURE__ */ jsxs3(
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
              icon && /* @__PURE__ */ jsx3(Icon, __spreadValues({ name: icon, size: iconSize }, iconProps)),
              typeof text === "string" ? /* @__PURE__ */ jsx3(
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
              iconRight && /* @__PURE__ */ jsx3(Icon, __spreadValues({ name: iconRight, size: iconSize }, iconProps)),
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
  const fill = Color2(color);
  const alpha = fill.alpha();
  if (alpha > 0 && alpha < 1) return fill.alpha(Math.min(alpha + 0.05, 1)).string();
  else return fill.lighten(0.1).string();
};
var useClasses2 = makeClasses((props) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const bgColor = props.outlined ? props.outlineFill : props.isLinkDisplay ? "transparent" : props.color;
  const bgColorOnHover = props.isLinkDisplay ? "transparent" : props.outlined ? (_a = props.outlineFillOnHover) != null ? _a : Color2(props.outlineFill).lighten(0.1).string() : (_b = props.colorOnHover) != null ? _b : getHoverColor(props.color);
  const borderColor = props.outlined ? props.color : props.isLinkDisplay || Color2(props.color).alpha() === 0 ? "transparent" : colors.border;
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
import { jsx as jsx4 } from "react/jsx-runtime";
var ButtonWithInset = Comp(
  (_a) => {
    var _b = _a, { insetText, insetWidth = "2.5rem" } = _b, props = __objRest(_b, ["insetText", "insetWidth"]);
    const { css } = useClasses3({ insetWidth });
    return /* @__PURE__ */ jsx4(
      Button,
      __spreadValues({
        startNode: /* @__PURE__ */ jsx4(View, { column: true, className: css.insetContainer, children: /* @__PURE__ */ jsx4(Text, { fontSize: "0.7em", children: insetText }) }),
        justify: "flex-start",
        width: "100%",
        padding: { all: 0 }
      }, props)
    );
  }
);
var useClasses3 = makeClasses((props) => ({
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
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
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
    const { css } = useClasses4(null);
    const handleNoColor = () => setValue(null);
    const renderSwatch = (c) => {
      var _a3;
      return /* @__PURE__ */ jsx5(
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
    const renderButton = (onOpen) => /* @__PURE__ */ jsx5(
      Button,
      __spreadProps(__spreadValues({}, buttonProps), {
        onClick: onOpen,
        justify: "center",
        padding: { left: "0.5em", right: "0.5em" },
        width,
        text: /* @__PURE__ */ jsxs4(View, { row: true, spacing: "0.5rem", align: "center", children: [
          !noIcon && /* @__PURE__ */ jsx5(Icon, { name: "Palette", size: "1.15em" }),
          /* @__PURE__ */ jsx5(Text, { lineHeight: 1, children: label }),
          value !== null && /* @__PURE__ */ jsx5(Icon, { name: "Circle", color: value, size: "1.15em" })
        ] })
      })
    );
    return /* @__PURE__ */ jsx5(MenuButton, __spreadProps(__spreadValues({ button: renderButton, keepMounted: false }, menuProps), { children: /* @__PURE__ */ jsxs4(
      View,
      __spreadProps(__spreadValues({
        column: true,
        maxHeight: "30rem",
        padding: { all: "0.5rem" },
        spacing: "0.5rem",
        overflow: "hidden"
      }, viewProps), {
        children: [
          /* @__PURE__ */ jsx5(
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
          usedColors.length > 0 && /* @__PURE__ */ jsx5(HeaderWrapper, { header: "In Use", column: true, flex: "none", bgColor: colors.foreground, children: chunkArray([...new Set(usedColors)], ((_a2 = swatches[0]) == null ? void 0 : _a2.length) || 7).map((row, i) => /* @__PURE__ */ jsx5(View, { row: true, children: row.map(renderSwatch) }, i)) }),
          /* @__PURE__ */ jsx5(
            HeaderWrapper,
            {
              header: "Palette",
              column: true,
              flex: "0 1 auto",
              minHeight: 0,
              overflow: "hidden",
              bgColor: colors.foreground,
              children: /* @__PURE__ */ jsx5(
                View,
                {
                  column: true,
                  flex: "0 1 auto",
                  minHeight: 0,
                  overflow: "hidden auto",
                  className: css.palette,
                  children: swatches.map((swatch, i) => /* @__PURE__ */ jsx5(View, { row: true, children: swatch.map(renderSwatch) }, i))
                }
              )
            }
          )
        ]
      })
    ) }));
  }
);
var useClasses4 = makeClasses({
  palette: {
    scrollbarGutter: "stable"
  }
});

// trabecula/components/buttons/icon.tsx
import { IconButton as MuiIconButton } from "@mui/material";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses5({ disabled, margins, padding });
  return /* @__PURE__ */ jsx6(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ jsxs5(MuiIconButton, __spreadProps(__spreadValues({}, props), { disabled, className: cx(css.root, className), children: [
    name && /* @__PURE__ */ jsx6(Icon, __spreadProps(__spreadValues({}, iconProps), { color: color != null ? color : iconProps.color, name })),
    children
  ] })) });
};
var useClasses5 = makeClasses((props) => ({
  root: __spreadProps(__spreadValues(__spreadValues({}, makeMargins(props.margins)), makePadding(props.padding)), {
    borderRadius: CONTROL_RADIUS,
    opacity: props.disabled ? 0.5 : 1,
    transition: "all 100ms ease-in-out"
  })
}));

// trabecula/components/buttons/icon-picker.tsx
import { useEffect as useEffect4, useState as useState4 } from "react";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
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
    const [page, setPage] = useState4(1);
    const [searchStyle, setSearchStyle] = useState4("Filled");
    const [searchVal, setSearchVal] = useState4("");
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
    useEffect4(() => {
      if (page > pageCount) setPage(1);
    }, [pageCount, page]);
    const handleNoIcon = () => setValue(null);
    const handleSearchStyleChange = (event) => setSearchStyle(event.target.value);
    const renderButton = (onOpen) => /* @__PURE__ */ jsx7(
      Button,
      __spreadProps(__spreadValues({}, buttonProps), {
        onClick: onOpen,
        justify: "center",
        padding: { left: "0.5em", right: "0.5em" },
        width,
        text: /* @__PURE__ */ jsxs6(View, { row: true, spacing: "0.5rem", align: "center", children: [
          /* @__PURE__ */ jsx7(Text, { lineHeight: 1, children: label }),
          value && /* @__PURE__ */ jsx7(Icon, { name: value, size: "1.15em" })
        ] })
      })
    );
    return /* @__PURE__ */ jsx7(MenuButton, __spreadProps(__spreadValues({ button: renderButton, keepMounted: false }, menuProps), { children: /* @__PURE__ */ jsxs6(View, __spreadProps(__spreadValues({ column: true, padding: { all: "0.5rem" }, spacing: "0.5rem", overflow: "auto" }, viewProps), { children: [
      /* @__PURE__ */ jsx7(Input, { header: "Search", value: searchVal, setValue: setSearchVal }),
      /* @__PURE__ */ jsx7(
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
      /* @__PURE__ */ jsxs6(View, { row: true, position: "relative", spacing: "0.5rem", children: [
        !withStylePicker ? null : /* @__PURE__ */ jsx7(Card, { column: true, header: "Style", children: /* @__PURE__ */ jsxs6(RadioGroup, { value: searchStyle, onChange: handleSearchStyleChange, children: [
          /* @__PURE__ */ jsx7(FormControlLabel, { label: "Filled", value: "Filled", control: /* @__PURE__ */ jsx7(Radio, {}) }),
          /* @__PURE__ */ jsx7(FormControlLabel, { label: "Outlined", value: "Outlined", control: /* @__PURE__ */ jsx7(Radio, {}) }),
          /* @__PURE__ */ jsx7(FormControlLabel, { label: "Rounded", value: "Rounded", control: /* @__PURE__ */ jsx7(Radio, {}) }),
          /* @__PURE__ */ jsx7(FormControlLabel, { label: "Two Tone", value: "TwoTone", control: /* @__PURE__ */ jsx7(Radio, {}) }),
          /* @__PURE__ */ jsx7(FormControlLabel, { label: "Sharp", value: "Sharp", control: /* @__PURE__ */ jsx7(Radio, {}) })
        ] }) }),
        /* @__PURE__ */ jsx7(View, { column: true, width: "16rem", height: "19rem", children: chunkArray(pageIcons, 5).map((swatch, i) => /* @__PURE__ */ jsx7(View, { row: true, children: swatch.map((icon) => /* @__PURE__ */ jsx7(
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
        /* @__PURE__ */ jsx7(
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
import { useRef as useRef3, useState as useState5 } from "react";
import { Menu } from "@mui/material";
import { Fragment, jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses6({ bgColor, menuWidth });
    const [anchorEl, setAnchorEl] = useState5(null);
    const anchorRef = useRef3(null);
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
    return /* @__PURE__ */ jsxs7(Fragment, { children: [
      button ? button(handleOpen, setAnchorRef) : /* @__PURE__ */ jsx8(
        IconButton,
        __spreadValues({
          ref: setButtonRef,
          name: icon,
          onClick: handleOpen,
          iconProps: { color }
        }, props)
      ),
      /* @__PURE__ */ jsx8(
        Menu,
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
var useClasses6 = makeClasses((props) => {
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
import { jsx as jsx9 } from "react/jsx-runtime";
var MultiActionButton = (_a) => {
  var _b = _a, { tooltipProps = {} } = _b, props = __objRest(_b, ["tooltipProps"]);
  return /* @__PURE__ */ jsx9(IconButton, __spreadProps(__spreadValues({}, props), { size: "medium", tooltipProps: __spreadValues({ placement: "bottom" }, tooltipProps) }));
};

// trabecula/components/buttons/selection-buttons/deselect-all-button.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx10(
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
import { jsx as jsx11 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx11(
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
import { jsx as jsx12 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx12(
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
import { Fragment as Fragment2, jsx as jsx13, jsxs as jsxs8 } from "react/jsx-runtime";
var SelectionButtons = (props) => /* @__PURE__ */ jsxs8(Fragment2, { children: [
  /* @__PURE__ */ jsx13(DeselectAllButton, __spreadValues({}, props)),
  /* @__PURE__ */ jsx13(SelectAllButton, __spreadValues({}, props)),
  /* @__PURE__ */ jsx13(SelectAllInQueryButton, __spreadValues({}, props))
] });

// trabecula/components/buttons/sort-menu.tsx
import { jsx as jsx14, jsxs as jsxs9 } from "react/jsx-runtime";
import { createElement } from "react";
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
  const { css, cx } = useClasses7({ hasHeader });
  const activeRow = rows.find(({ attribute }) => attribute === (value == null ? void 0 : value.key));
  const renderButton = (onOpen) => /* @__PURE__ */ jsx14(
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
      text: /* @__PURE__ */ jsxs9(View, { column: true, align: "flex-start", justify: "center", width: "100%", children: [
        /* @__PURE__ */ jsx14(Text, { className: css.topText, children: "Sort By" }),
        /* @__PURE__ */ jsx14(Text, { className: css.label, children: activeRow == null ? void 0 : activeRow.label })
      ] })
    })
  );
  return /* @__PURE__ */ jsx14(MenuButton, { button: renderButton, children: /* @__PURE__ */ jsx14(View, { column: true, children: rows.map((rowProps) => /* @__PURE__ */ createElement(SortRow, __spreadProps(__spreadValues({}, rowProps), { setValue, value, key: rowProps.attribute }))) }) });
};
var useClasses7 = makeClasses({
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
import { jsx as jsx15 } from "react/jsx-runtime";
var SortButton = ({ attribute, isDesc = false, setValue, value }) => {
  const isActive = attribute === (value == null ? void 0 : value.key) && isDesc === (value == null ? void 0 : value.isDesc);
  const color = isActive ? colors.custom.blue : colors.custom.lightGrey;
  const updateSort = () => setValue({ isDesc, key: attribute });
  return /* @__PURE__ */ jsx15(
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
import { jsx as jsx16, jsxs as jsxs10 } from "react/jsx-runtime";
var SortRow = ({
  attribute,
  icon,
  iconProps = {},
  label,
  setValue,
  value
}) => {
  const { css } = useClasses8(null);
  return /* @__PURE__ */ jsxs10(View, { className: css.row, children: [
    /* @__PURE__ */ jsx16(Icon, __spreadValues({ name: icon }, iconProps)),
    /* @__PURE__ */ jsx16(Text, { className: css.label, children: label }),
    /* @__PURE__ */ jsx16(SortButton, { attribute, setValue, value, isDesc: true }),
    /* @__PURE__ */ jsx16(SortButton, { attribute, setValue, value })
  ] });
};
var useClasses8 = makeClasses({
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
import { LineChart } from "@mui/x-charts/LineChart";
import { jsx as jsx17 } from "react/jsx-runtime";
var AreaChart = Comp(
  ({ height = 250, series, valueFormatter, xValueFormatter, xValues }) => {
    const { css } = useClasses9(null);
    const formatValue = (value) => {
      var _a;
      return value === null ? "--" : (_a = valueFormatter == null ? void 0 : valueFormatter(value)) != null ? _a : String(value);
    };
    return /* @__PURE__ */ jsx17(View, { width: "100%", height, className: css.chart, children: /* @__PURE__ */ jsx17(
      LineChart,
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
var useClasses9 = makeClasses({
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
import { useContext } from "react";
import { jsx as jsx18, jsxs as jsxs11 } from "react/jsx-runtime";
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
    const isEditing = useContext(DashboardEditingContext);
    const { css, cx } = useClasses10(null);
    return /* @__PURE__ */ jsx18(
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
        header: /* @__PURE__ */ jsxs11(View, { className: css.header, children: [
          /* @__PURE__ */ jsxs11(View, { row: true, align: "center", children: [
            isEditing && /* @__PURE__ */ jsx18(Icon, { name: "DragIndicator", color: colors.custom.lightGrey }),
            headerLeftNode
          ] }),
          /* @__PURE__ */ jsx18(Text, { preset: "title", minWidth: 0, children: title }),
          /* @__PURE__ */ jsxs11(View, { row: true, align: "center", justify: "flex-end", children: [
            headerRightNode,
            isEditing && onRemove && /* @__PURE__ */ jsx18(IconButton, { name: "Close", tooltip: "Remove", onClick: onRemove })
          ] })
        ] }),
        children
      })
    );
  }
);
var useClasses10 = makeClasses({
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
import { createContext, useState as useState6 } from "react";
import {
  bottom,
  DEFAULT_BREAKPOINTS,
  DEFAULT_COLS,
  Responsive,
  useContainerWidth
} from "react-grid-layout";
import { jsx as jsx19 } from "react/jsx-runtime";
var DASHBOARD_DRAG_HANDLE_CLASS = "dashboard-drag-handle";
var DashboardEditingContext = createContext(false);
var DashboardGrid = Comp(
  ({
    breakpoints = DEFAULT_BREAKPOINTS,
    cols = DEFAULT_COLS,
    isEditing,
    items,
    layouts,
    onLayoutsChange,
    rowHeight = 40
  }) => {
    const { containerRef, mounted, width } = useContainerWidth({ measureBeforeMount: true });
    const { css } = useClasses11({ isEditing });
    const [shownWidth, setShownWidth] = useState6(0);
    if (mounted && width > 0 && width !== shownWidth) setShownWidth(width);
    const handleLayoutChange = (_, allLayouts) => onLayoutsChange(allLayouts);
    return /* @__PURE__ */ jsx19(View, { ref: containerRef, flex: 1, minHeight: 0, overflow: "hidden auto", children: shownWidth > 0 && /* @__PURE__ */ jsx19(DashboardEditingContext.Provider, { value: isEditing, children: /* @__PURE__ */ jsx19(
      Responsive,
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
        children: items.map((item) => /* @__PURE__ */ jsx19(View, { column: true, overflow: "hidden", children: item.node }, item.id))
      }
    ) }) });
  }
);
var fillLayout = (layout, items, colCount) => {
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const filled = layout.filter((layoutItem) => itemsById.has(layoutItem.i)).map((layoutItem) => __spreadValues(__spreadValues({}, layoutItem), getMinSize(itemsById.get(layoutItem.i), colCount)));
  const placedIds = new Set(filled.map((layoutItem) => layoutItem.i));
  for (const item of items) {
    if (!placedIds.has(item.id)) filled.push(makeLayoutItem(item, colCount, 0, bottom(filled)));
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
var useClasses11 = makeClasses((props) => ({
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
import { jsx as jsx20, jsxs as jsxs12 } from "react/jsx-runtime";
var TaskQueueRow = Comp(({ task }) => /* @__PURE__ */ jsxs12(
  View,
  {
    column: true,
    padding: { all: "0.3rem 0.5rem" },
    spacing: "0.2rem",
    bgColor: colors.foregroundCard,
    borderRadiuses: { all: CONTROL_RADIUS },
    children: [
      /* @__PURE__ */ jsxs12(View, { row: true, align: "center", spacing: "0.5rem", children: [
        /* @__PURE__ */ jsx20(Icon, { name: task.icon, color: task.iconColor }),
        /* @__PURE__ */ jsx20(Text, { flex: 1, minWidth: 0, children: task.title }),
        task.status,
        task.controls
      ] }),
      task.error && /* @__PURE__ */ jsx20(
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
import { jsx as jsx21 } from "react/jsx-runtime";
var DRAG_TYPE = "trabecula/task-queue-task";
var TaskQueue = Comp(
  ({ isDisabled, noTasksText = "No tasks", onMove, tasks }) => /* @__PURE__ */ jsx21(
    SortableList,
    {
      dragType: DRAG_TYPE,
      isDisabled,
      items: tasks.map((task) => ({ id: task.id, node: /* @__PURE__ */ jsx21(TaskQueueRow, { task }) })),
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
import { Autocomplete } from "@mui/material";
import { jsx as jsx22 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses12(null);
    return /* @__PURE__ */ jsx22(
      Autocomplete,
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
          return /* @__PURE__ */ jsx22(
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
var useClasses12 = makeClasses({
  listbox: {
    padding: 0
  },
  paper: {
    backgroundColor: colors.overlay,
    backgroundImage: "none"
  }
});

// trabecula/components/inputs/chip-input.tsx
import { useState as useState7 } from "react";
import { Autocomplete as Autocomplete2, Chip, createFilterOptions } from "@mui/material";
import { jsx as jsx23 } from "react/jsx-runtime";
import { createElement as createElement2 } from "react";
var filterOptions = createFilterOptions({ limit: 100, matchFrom: "start" });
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
    const { css, cx } = useClasses13({ opaque });
    const [inputValue, setInputValue] = useState7("");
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
    return /* @__PURE__ */ jsx23(
      Autocomplete2,
      __spreadValues({
        options,
        value,
        getOptionLabel: (option) => option.label,
        renderInput: (params) => /* @__PURE__ */ jsx23(
          Input,
          __spreadProps(__spreadValues({}, params), {
            value: inputValue,
            setValue: setInputValue,
            className: cx(css.input, className),
            stopKeyPropagation: false
          })
        ),
        renderValue: (val, getItemProps) => val.map((option, index) => /* @__PURE__ */ createElement2(Chip, __spreadProps(__spreadValues({}, getItemProps({ index })), { key: index, label: option.label }))),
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
var useClasses13 = makeClasses((props) => ({
  input: {
    backgroundColor: props.opaque ? colors.mui.grey["800"] : "transparent"
  }
}));

// trabecula/components/inputs/date-input.tsx
import { useEffect as useEffect5, useState as useState8 } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { jsx as jsx24 } from "react/jsx-runtime";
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
    const [dateValue, setDateValue] = useState8((value == null ? void 0 : value.length) ? dayjs(value) : null);
    useEffect5(() => {
      if (value == null ? void 0 : value.length) setDateValue(dayjs(value));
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
    return /* @__PURE__ */ jsx24(LocalizationProvider, { dateAdapter: AdapterDayjs, children: /* @__PURE__ */ jsx24(View, __spreadProps(__spreadValues({}, viewProps), { width, children: /* @__PURE__ */ jsx24(
      DatePicker,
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
import { useState as useState9 } from "react";
import { jsx as jsx25, jsxs as jsxs13 } from "react/jsx-runtime";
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
    const [isLastDaysPicked, setIsLastDaysPicked] = useState9(false);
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
    const startInput = isLastDays ? /* @__PURE__ */ jsx25(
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
    ) : /* @__PURE__ */ jsx25(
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
    return /* @__PURE__ */ jsx25(
      RangeWrapper,
      {
        header,
        headerProps,
        startInput: !hasLastDays ? startInput : /* @__PURE__ */ jsxs13(View, { row: true, flex: 1, minWidth: 0, overflow: "hidden", children: [
          /* @__PURE__ */ jsx25(
            View,
            {
              column: true,
              justify: "center",
              bgColor: colors.input,
              padding: { all: "0 0.2rem" },
              borders: { all: `1px dotted ${colors.custom.grey}`, right: 0 },
              borderRadiuses: { bottomLeft: CONTROL_RADIUS },
              children: /* @__PURE__ */ jsx25(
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
        endInput: /* @__PURE__ */ jsx25(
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
import { useEffect as useEffect6, useRef as useRef4, useState as useState10 } from "react";
import { Autocomplete as Autocomplete3 } from "@mui/material";
import Color4 from "color";

// trabecula/components/wrappers/pill-label.tsx
import { jsx as jsx26, jsxs as jsxs14 } from "react/jsx-runtime";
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
  const pillNode = pill !== void 0 && /* @__PURE__ */ jsx26(
    Pill,
    __spreadProps(__spreadValues({
      borderRadiuses: { all: "0.6rem" },
      fontSize: "0.85em",
      padding: { all: "0.1rem 0.4rem" }
    }, pillProps), {
      children: pill
    })
  );
  return /* @__PURE__ */ jsxs14(View, __spreadProps(__spreadValues({ row: true, align: "center" }, viewProps), { children: [
    pillPosition === "left" && pillNode,
    children,
    pillPosition === "right" && pillNode
  ] }));
};

// trabecula/components/inputs/input.tsx
import { InputAdornment, TextField } from "@mui/material";
import Color3 from "color";
import { jsx as jsx27 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses14({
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
  return /* @__PURE__ */ jsx27(
    HeaderWrapper,
    {
      flex,
      header: resolvedLabel,
      headerProps: resolvedLabelProps,
      margins: hasLabel ? margins : void 0,
      overflow: "initial",
      textProps: labelTextProps,
      width,
      children: /* @__PURE__ */ jsx27(
        TextField,
        __spreadProps(__spreadValues({}, props), {
          ref,
          name: inputName,
          onChange: handleChange,
          onClick,
          onKeyDown: handleKeyDown,
          value,
          variant,
          helperText: !helperText ? void 0 : typeof helperText === "string" ? /* @__PURE__ */ jsx27(Text, __spreadProps(__spreadValues({ color: (_c = helperTextProps.color) != null ? _c : color }, helperTextProps), { children: helperText })) : helperText,
          slotProps: __spreadProps(__spreadValues({}, slotProps), {
            formHelperText: { component: "div" },
            htmlInput: __spreadProps(__spreadValues({
              title: typeof value === "string" ? value : void 0
            }, slotProps == null ? void 0 : slotProps.htmlInput), {
              maxLength,
              value: value != null ? value : ""
            }),
            input: __spreadValues({
              endAdornment: adornmentPosition === "end" && adornment ? /* @__PURE__ */ jsx27(InputAdornment, { position: "end", children: typeof adornment === "string" ? /* @__PURE__ */ jsx27(Text, { fontSize: "0.9em", color: adornmentColor, children: adornment }) : adornment }) : null,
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
var useClasses14 = makeClasses((props) => {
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
          borderColor: props.color ? Color3(props.color).lighten(0.3).toString() : void 0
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
import { jsx as jsx28 } from "react/jsx-runtime";
import { createElement as createElement3 } from "react";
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
  const [inputValue, setInputValue] = useState10(
    () => getValueLabel(findValueOption(options, value), value, freeSolo)
  );
  const [valueOption, setValueOption] = useState10(null);
  const containerRef = useRef4(null);
  const isChangedRef = useRef4(false);
  const isTypingRef = useRef4(false);
  const { width: inputWidth } = useElementResize(containerRef);
  const { css, cx } = useClasses15({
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
  useEffect6(() => {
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
  const renderInput = (params) => /* @__PURE__ */ jsx28(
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
  const renderOption = (itemProps, option) => /* @__PURE__ */ createElement3(
    View,
    __spreadProps(__spreadValues({}, itemProps), {
      key: String(option.value),
      component: "li",
      className: cx(itemProps.className, css.menuItem),
      title: option.label
    }),
    /* @__PURE__ */ jsx28(
      PillLabel,
      {
        flex: 1,
        minWidth: 0,
        pill: option.pill,
        pillPosition,
        spacing: "0.5rem",
        children: /* @__PURE__ */ jsx28(Text, __spreadProps(__spreadValues({ flex: 1, minWidth: 0 }, optionTextProps), { children: option.label }))
      }
    )
  );
  return /* @__PURE__ */ jsx28(
    HeaderWrapper,
    {
      ref: containerRef,
      header: resolvedHeader,
      headerProps: deepMerge(DEFAULT_INPUT_HEADER_PROPS, (_a2 = labelProps != null ? labelProps : headerProps) != null ? _a2 : {}),
      overflow: "initial",
      textProps: labelTextProps,
      width: (_b2 = props.width) != null ? _b2 : "100%",
      children: /* @__PURE__ */ jsx28(
        Autocomplete3,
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
          popupIcon: /* @__PURE__ */ jsx28(Icon, { name: "ArrowDropDown", color: caretColor, size: caretSize }),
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
var useClasses15 = makeClasses((props) => {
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
        backgroundColor: props.itemBgColor ? Color4(props.itemBgColor).lighten(0.05).hex() : void 0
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
import { useContext as useContext2, useId, useLayoutEffect, useRef as useRef5 } from "react";

// trabecula/components/inputs/label-columns.tsx
import { createContext as createContext2, useCallback as useCallback2, useState as useState11 } from "react";
import { jsx as jsx29 } from "react/jsx-runtime";
var LabelColumnsContext = createContext2(null);
var LabelColumns = ({ children }) => {
  var _a;
  const [labels, setLabels] = useState11({});
  const columnWidths = {};
  for (const { left, width } of Object.values(labels))
    columnWidths[left] = Math.max((_a = columnWidths[left]) != null ? _a : 0, width);
  const getWidth = (id) => {
    var _a2;
    return columnWidths[(_a2 = labels[id]) == null ? void 0 : _a2.left];
  };
  const removeLabel = useCallback2(
    (id) => setLabels((prev) => {
      const next = __spreadValues({}, prev);
      delete next[id];
      return next;
    }),
    []
  );
  const setLabel = useCallback2(
    (id, label) => setLabels(
      (prev) => {
        var _a2, _b;
        return ((_a2 = prev[id]) == null ? void 0 : _a2.left) === label.left && ((_b = prev[id]) == null ? void 0 : _b.width) === label.width ? prev : __spreadProps(__spreadValues({}, prev), { [id]: label });
      }
    ),
    []
  );
  return /* @__PURE__ */ jsx29(LabelColumnsContext.Provider, { value: { getWidth, removeLabel, setLabel }, children });
};

// trabecula/components/inputs/field.tsx
import { jsx as jsx30, jsxs as jsxs15 } from "react/jsx-runtime";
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
  const columns = useContext2(LabelColumnsContext);
  const { css, cx } = useClasses16(null);
  const id = useId();
  const labelRef = useRef5(null);
  const rowRef = useRef5(null);
  useLayoutEffect(() => {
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
  return /* @__PURE__ */ jsxs15(View, { ref: rowRef, row: true, align: "center", minWidth: 0, spacing, children: [
    /* @__PURE__ */ jsx30(View, { row: true, flex: "none", minWidth: columns.getWidth(id), className: cx(alignTop && css.top), children: /* @__PURE__ */ jsxs15(View, { ref: labelRef, row: true, align: "center", spacing: "0.3rem", children: [
      typeof label === "string" ? /* @__PURE__ */ jsx30(Text, __spreadProps(__spreadValues({}, labelProps), { color: labelColor, children: label })) : label,
      description && /* @__PURE__ */ jsx30(InfoTooltip, { text: description })
    ] }) }),
    /* @__PURE__ */ jsx30(View, { row: true, flex: wide ? 1 : void 0, align: "center", minWidth: 0, spacing: "0.5rem", children })
  ] });
};
var useClasses16 = makeClasses({
  top: {
    alignSelf: "flex-start",
    paddingTop: "0.5rem"
  }
});

// trabecula/components/inputs/filter-header.tsx
import { jsx as jsx31 } from "react/jsx-runtime";
var FilterHeader = Comp(({ label, mode, setMode }) => {
  const toggleMode = () => setMode(mode === "required" ? "optional" : "required");
  return /* @__PURE__ */ jsx31(
    HeaderContent,
    {
      rightNode: /* @__PURE__ */ jsx31(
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
      children: /* @__PURE__ */ jsx31(Text, { fontSize: "0.8em", textAlign: "center", children: label })
    }
  );
});

// trabecula/components/inputs/filter-menu/saved-search-menu.tsx
import { useEffect as useEffect7, useState as useState12 } from "react";

// trabecula/components/inputs/filter-menu/saved-search-modal.tsx
import { jsx as jsx32, jsxs as jsxs16 } from "react/jsx-runtime";
var SavedSearchModal = Comp(
  ({ label, onClose, onSave, setLabel }) => /* @__PURE__ */ jsxs16(Modal.Container, { onClose, width: "24rem", children: [
    /* @__PURE__ */ jsx32(Modal.Header, { children: /* @__PURE__ */ jsx32(Text, { preset: "title", children: "Save Search" }) }),
    /* @__PURE__ */ jsx32(Modal.Content, { spacing: "0.5rem", dividers: false, children: /* @__PURE__ */ jsx32(Input, { header: "Label", value: label, setValue: setLabel, autoFocus: true }) }),
    /* @__PURE__ */ jsxs16(Modal.Footer, { children: [
      /* @__PURE__ */ jsx32(Button, { text: "Cancel", icon: "Close", onClick: onClose }),
      /* @__PURE__ */ jsx32(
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
import { Fragment as Fragment3, jsx as jsx33, jsxs as jsxs17 } from "react/jsx-runtime";
var SavedSearchMenu = Comp(({ searchFn, store }) => {
  var _a;
  const [inputValue, setInputValue] = useState12("");
  const [label, setLabel] = useState12("");
  const activeSearch = store.savedSearches.find((s) => s.id === store.selectedSavedSearchId);
  const options = store.savedSearches.map((savedSearch) => ({
    label: savedSearch.label,
    value: savedSearch.id
  }));
  useEffect7(() => {
    store.loadSavedSearches();
  }, [store]);
  useEffect7(() => {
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
  return /* @__PURE__ */ jsxs17(Fragment3, { children: [
    /* @__PURE__ */ jsx33(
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
    /* @__PURE__ */ jsx33(
      Button,
      {
        icon: "Save",
        onClick: handleEdit,
        disabled: store.isLoading,
        colorOnHover: colors.custom.blue
      }
    ),
    /* @__PURE__ */ jsx33(
      Button,
      {
        icon: "Delete",
        onClick: () => store.setIsDeleteModalOpen(true),
        disabled: store.isLoading || !store.selectedSavedSearchId,
        colorOnHover: colors.custom.red
      }
    ),
    store.isDeleteModalOpen && /* @__PURE__ */ jsx33(
      ConfirmModal,
      {
        subText: `Delete saved search "${(_a = activeSearch == null ? void 0 : activeSearch.label) != null ? _a : "Selected Search"}"?`,
        setVisible: store.setIsDeleteModalOpen,
        onConfirm: handleDelete
      }
    ),
    store.isSaveModalOpen && /* @__PURE__ */ jsx33(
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
import { Fragment as Fragment4, jsx as jsx34, jsxs as jsxs18 } from "react/jsx-runtime";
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
    const { css } = useClasses17(null);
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
    const renderButton = (onOpen, setAnchorRef) => /* @__PURE__ */ jsxs18(View, { ref: setAnchorRef, display: "inline-flex", position: "relative", flex: "none", children: [
      /* @__PURE__ */ jsx34(
        Button,
        __spreadProps(__spreadValues({}, buttonProps), {
          onClick: onOpen,
          color,
          justify: "space-between",
          padding: { left: "0.5em", right: "0.7em" },
          text: /* @__PURE__ */ jsxs18(View, { row: true, align: "center", spacing: "0.5rem", children: [
            /* @__PURE__ */ jsx34(Icon, { name: "FilterAlt", size: "1.15em" }),
            /* @__PURE__ */ jsx34(Text, { children: "Filter" })
          ] })
        })
      ),
      store.hasChanges && /* @__PURE__ */ jsx34(View, { className: css.badge })
    ] });
    return /* @__PURE__ */ jsx34(MenuButton, __spreadProps(__spreadValues({ button: renderButton }, menuProps), { children: (onClose) => /* @__PURE__ */ jsxs18(View, __spreadProps(__spreadValues({ column: true, padding: { all: "0.5rem" }, spacing: "0.5rem", overflow: "auto" }, viewProps), { children: [
      /* @__PURE__ */ jsxs18(View, { row: true, spacing: "0.5rem", width: "100%", children: [
        /* @__PURE__ */ jsx34(
          Button,
          {
            icon: "Search",
            onClick: () => handleSearchClick(onClose),
            disabled: store.isLoading,
            color: store.hasChanges ? colors.custom.purple : colors.custom.blue
          }
        ),
        /* @__PURE__ */ jsx34(
          Button,
          {
            icon: "Refresh",
            onClick: handleReset,
            disabled: store.isLoading,
            colorOnHover: colors.custom.red
          }
        ),
        /* @__PURE__ */ jsx34(
          SortMenu,
          {
            rows: sortOptions,
            value: store.sortValue,
            setValue: store.setSortValue,
            width: "9rem"
          }
        ),
        hasSavedSearchApi && /* @__PURE__ */ jsxs18(Fragment4, { children: [
          /* @__PURE__ */ jsx34(Divider, { orientation: "vertical" }),
          /* @__PURE__ */ jsx34(SavedSearchMenu, { store, searchFn })
        ] })
      ] }),
      children
    ] })) }));
  }
);
var useClasses17 = makeClasses({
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
import { jsx as jsx35, jsxs as jsxs19 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsxs19(HeaderWrapper, __spreadProps(__spreadValues({ row: true, overflow: "hidden", header, headerProps }, props), { children: [
      /* @__PURE__ */ jsx35(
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
      /* @__PURE__ */ jsx35(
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
import { useState as useState13 } from "react";

// trabecula/components/inputs/multi-input-list/multi-input-list.tsx
import { List } from "react-window";

// trabecula/components/inputs/multi-input-row.tsx
import { jsx as jsx36, jsxs as jsxs20 } from "react/jsx-runtime";
var MULTI_INPUT_ROW_HEIGHT = 35;
var MultiInputRow = (_a) => {
  var _b = _a, { bgColor } = _b, props = __objRest(_b, ["bgColor"]);
  var _a2, _b2;
  const hasClick = !!props.onClick;
  const { css } = useClasses18({ bgColor: bgColor || colors.foreground, hasClick });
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
  return /* @__PURE__ */ jsxs20(View, { row: true, className: css.root, style: props.style, children: [
    props.leftNode,
    /* @__PURE__ */ jsx36(
      View,
      {
        onClick: hasClick ? handleClick : null,
        row: true,
        flex: 1,
        overflow: "hidden",
        padding: { all: "0 0.3rem" },
        children: /* @__PURE__ */ jsx36(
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
    props.hasDelete && /* @__PURE__ */ jsx36(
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
var useClasses18 = makeClasses((props) => ({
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
import { jsx as jsx37 } from "react/jsx-runtime";
var MultiInputListRow = ({
  hasDelete,
  index,
  renderRow,
  search,
  style
}) => renderRow ? renderRow(index, style) : /* @__PURE__ */ jsx37(
  MultiInputRow,
  {
    hasDelete,
    value: search.value[index],
    search,
    style
  }
);

// trabecula/components/inputs/multi-input-list/multi-input-list.tsx
import { jsx as jsx38, jsxs as jsxs21 } from "react/jsx-runtime";
var MultiInputList = ({
  hasDelete,
  hasDeleteAll = false,
  hasInput,
  renderRow,
  search,
  viewProps = {}
}) => {
  const { css } = useClasses19({ hasDeleteAll, hasInput });
  const handleDeleteAll = () => search.onChange([]);
  return /* @__PURE__ */ jsxs21(View, { column: true, flex: 1, minHeight: 0, children: [
    /* @__PURE__ */ jsx38(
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
        children: !search.value.length ? /* @__PURE__ */ jsx38(CenteredText, { text: "No items", color: colors.custom.lightGrey }) : /* @__PURE__ */ jsx38(
          List,
          {
            rowComponent: MultiInputListRow,
            rowCount: search.value.length,
            rowHeight: MULTI_INPUT_ROW_HEIGHT,
            rowProps: { hasDelete, renderRow, search }
          }
        )
      })
    ),
    hasDeleteAll && /* @__PURE__ */ jsx38(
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
var useClasses19 = makeClasses((props) => ({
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
import { Fragment as Fragment5, jsx as jsx39, jsxs as jsxs22 } from "react/jsx-runtime";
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
    const [inputValue, setInputValue] = useState13("");
    const onKeyDown = (e) => {
      if (e.key === "Enter" && !isMax) {
        e.preventDefault();
        const trimmedValue = inputValue.trim();
        if (trimmedValue && !value.includes(trimmedValue)) onChange([...value, trimmedValue]);
        setInputValue("");
      }
    };
    const renderList = () => /* @__PURE__ */ jsx39(
      MultiInputList,
      {
        hasDelete,
        hasDeleteAll,
        search: { onChange, value },
        hasInput: true
      }
    );
    return /* @__PURE__ */ jsx39(View, { column: true, height: "100%", width: "100%", children: single && value.length > 0 ? /* @__PURE__ */ jsx39(HeaderWrapper, { header, headerProps, children: renderList() }) : /* @__PURE__ */ jsxs22(Fragment5, { children: [
      /* @__PURE__ */ jsx39(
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
import { useState as useState14 } from "react";
import { jsx as jsx40 } from "react/jsx-runtime";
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
    const [draft, setDraft] = useState14(null);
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
    return /* @__PURE__ */ jsx40(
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
import { jsx as jsx41 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx41(
      RangeWrapper,
      {
        header,
        headerProps,
        startInput: /* @__PURE__ */ jsx41(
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
        endInput: /* @__PURE__ */ jsx41(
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
import { PickersTextField } from "@mui/x-date-pickers/PickersTextField";
import { jsx as jsx42 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses20({ borderRadiuses, hasHeader: !!header });
  const handleKeyDown = (event) => {
    event.stopPropagation();
    onKeyDown == null ? void 0 : onKeyDown(event);
  };
  return /* @__PURE__ */ jsx42(
    HeaderWrapper,
    {
      header,
      headerProps: deepMerge(DEFAULT_INPUT_HEADER_PROPS, headerProps),
      overflow: "initial",
      width,
      children: /* @__PURE__ */ jsx42(
        PickersTextField,
        __spreadProps(__spreadValues({}, props), {
          onKeyDown: handleKeyDown,
          size: "small",
          className: cx(css.field, className)
        })
      )
    }
  );
};
var useClasses20 = makeClasses((props) => {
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
import { jsx as jsx43, jsxs as jsxs23 } from "react/jsx-runtime";
var RangeWrapper = Comp((props) => {
  return /* @__PURE__ */ jsxs23(HeaderWrapper, { row: true, header: props.header, headerProps: props.headerProps, children: [
    props.startInput,
    /* @__PURE__ */ jsx43(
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
        children: /* @__PURE__ */ jsx43(Text, { flexShrink: 0, fontSize: "0.8em", fontWeight: 600, children: "\u2014" })
      }
    ),
    props.endInput
  ] });
});

// trabecula/components/inputs/slider.tsx
import { Slider as MuiSlider } from "@mui/material";
import { jsx as jsx44 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses21({ color, flex, height, margins, orientation, padding, width });
    const handleChange = (_, value2) => setValue == null ? void 0 : setValue(value2);
    const handleCommit = (_, value2) => onCommit == null ? void 0 : onCommit(value2);
    return /* @__PURE__ */ jsx44(
      MuiSlider,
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
var useClasses21 = makeClasses((props) => ({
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
import { useEffect as useEffect8, useState as useState15 } from "react";
import { LocalizationProvider as LocalizationProvider2 } from "@mui/x-date-pickers";
import { AdapterDayjs as AdapterDayjs2 } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { jsx as jsx45 } from "react/jsx-runtime";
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
  const [timeValue, setTimeValue] = useState15(
    (value == null ? void 0 : value.length) ? dayjs(value, TIME_FORMAT) : null
  );
  useEffect8(() => {
    if (value == null ? void 0 : value.length) setTimeValue(dayjs(value, TIME_FORMAT));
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
  return /* @__PURE__ */ jsx45(LocalizationProvider2, { dateAdapter: AdapterDayjs2, children: /* @__PURE__ */ jsx45(View, __spreadProps(__spreadValues({}, viewProps), { width, children: /* @__PURE__ */ jsx45(
    TimePicker,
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
import { useEffect as useEffect9, useState as useState16 } from "react";
import { jsx as jsx46 } from "react/jsx-runtime";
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
    const [columnResize, setColumnResize] = useState16(null);
    const [resizeWidth, setResizeWidth] = useState16(null);
    const labelsById = new Map(labels.map((label) => [label.id, label]));
    useEffect9(() => {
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
    return /* @__PURE__ */ jsx46(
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
            node: /* @__PURE__ */ jsx46(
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
import { jsx as jsx47, jsxs as jsxs24 } from "react/jsx-runtime";
var KanbanCard = Comp(({ card, labelsById, onOpen }) => {
  const { css } = useClasses22(null);
  const labels = card.labelIds.map((id) => labelsById.get(id)).filter(Boolean);
  const priority = card.priority ? KANBAN_PRIORITY_META[card.priority] : null;
  const handleClick = () => onOpen(card.id);
  const handleExtraClick = (event) => event.stopPropagation();
  return /* @__PURE__ */ jsxs24(
    Card,
    {
      onClick: handleClick,
      cursor: "pointer",
      padding: { all: "0.4rem" },
      spacing: "0.3rem",
      bgColor: colors.foregroundCard,
      children: [
        labels.length > 0 && /* @__PURE__ */ jsx47(View, { row: true, wrap: "wrap", className: css.labels, children: labels.map((label) => {
          var _a;
          return /* @__PURE__ */ jsx47(Chip2, { label: label.label, bgColor: (_a = label.color) != null ? _a : void 0 }, label.id);
        }) }),
        /* @__PURE__ */ jsxs24(View, { row: true, align: "center", spacing: "0.3rem", children: [
          priority && /* @__PURE__ */ jsx47(TooltipWrapper, { tooltip: priority.label, children: /* @__PURE__ */ jsx47(Icon, { name: priority.icon, color: priority.color, size: "1.2em" }) }),
          /* @__PURE__ */ jsx47(Text, { minWidth: 0, overflowWrap: "anywhere", whiteSpace: "normal", children: card.title })
        ] }),
        card.notes && /* @__PURE__ */ jsx47(Text, { preset: "sub-text", whiteSpace: "pre-wrap", className: css.notes, children: card.notes }),
        card.extra && /* @__PURE__ */ jsx47(View, { onClick: handleExtraClick, children: card.extra })
      ]
    }
  );
});
var useClasses22 = makeClasses({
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
import { useState as useState17 } from "react";

// trabecula/components/kanban/kanban-priorities.ts
var KANBAN_PRIORITY_META = {
  high: { color: colors.custom.orange, icon: "KeyboardArrowUp", label: "High" },
  highest: { color: colors.custom.red, icon: "KeyboardDoubleArrowUp", label: "Highest" },
  low: { color: colors.custom.blue, icon: "KeyboardArrowDown", label: "Low" },
  lowest: { color: colors.palette.sky[300], icon: "KeyboardDoubleArrowDown", label: "Lowest" },
  medium: { color: colors.custom.yellow, icon: "DragHandle", label: "Medium" }
};

// trabecula/components/kanban/kanban-card-editor.tsx
import { jsx as jsx48, jsxs as jsxs25 } from "react/jsx-runtime";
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
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState17(false);
    const [isConfirmRemoveLabelOpen, setIsConfirmRemoveLabelOpen] = useState17(false);
    const [labelToRemove, setLabelToRemove] = useState17(null);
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
    return /* @__PURE__ */ jsxs25(Modal.Container, { isLoading, onClose: onCancel, height: "auto", width: "64rem", children: [
      /* @__PURE__ */ jsx48(Modal.Header, { children: /* @__PURE__ */ jsx48(Text, { preset: "title", children: isNew ? "Add Card" : "Edit Card" }) }),
      /* @__PURE__ */ jsx48(Modal.Content, { children: /* @__PURE__ */ jsxs25(View, { row: true, align: "flex-start", spacing: "0.5rem", children: [
        /* @__PURE__ */ jsxs25(View, { column: true, flex: 2, minWidth: 0, children: [
          /* @__PURE__ */ jsx48(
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
          /* @__PURE__ */ jsx48(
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
        /* @__PURE__ */ jsxs25(View, { column: true, flex: 1, minWidth: 0, spacing: "0.5rem", children: [
          setPriority && /* @__PURE__ */ jsx48(Card, { header: "Priority", children: /* @__PURE__ */ jsx48(
            Dropdown,
            {
              options: PRIORITY_OPTIONS,
              value: priority,
              setValue: setPriority,
              dense: true
            }
          ) }),
          /* @__PURE__ */ jsxs25(Card, { header: "Labels", spacing: "0.3rem", children: [
            labels.map((label) => /* @__PURE__ */ jsxs25(View, { row: true, align: "center", spacing: "0.5rem", children: [
              /* @__PURE__ */ jsx48(
                Checkbox,
                {
                  checked: labelIds.includes(label.id),
                  setChecked: (isChecked) => toggleLabel(label.id, isChecked),
                  flex: "none",
                  width: "auto"
                }
              ),
              /* @__PURE__ */ jsx48(
                Input,
                {
                  value: label.label,
                  setValue: (value) => onChangeLabel(label.id, { label: value }),
                  dense: true
                }
              ),
              /* @__PURE__ */ jsx48(
                ColorPicker,
                {
                  value: label.color,
                  setValue: (color) => onChangeLabel(label.id, { color }),
                  swatches: colors.swatches,
                  dense: true
                }
              ),
              /* @__PURE__ */ jsx48(
                IconButton,
                {
                  name: "Delete",
                  tooltip: "Remove Label",
                  onClick: () => handleRemoveLabel(label)
                }
              )
            ] }, label.id)),
            /* @__PURE__ */ jsx48(Button, { text: "Add Label", icon: "Add", onClick: onAddLabel })
          ] }),
          children
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs25(Modal.Footer, { children: [
        !isNew && /* @__PURE__ */ jsx48(Button, { text: "Delete", icon: "Delete", onClick: handleDelete, color: colors.custom.red }),
        /* @__PURE__ */ jsx48(Button, { text: "Cancel", icon: "Close", onClick: onCancel }),
        /* @__PURE__ */ jsx48(Button, { text: "Save", icon: "Save", onClick: onSave, disabled: !title.trim() })
      ] }),
      isConfirmDeleteOpen && /* @__PURE__ */ jsx48(
        ConfirmModal,
        {
          headerText: "Delete Card",
          subText: "Delete this card?",
          onConfirm: onDelete,
          setVisible: setIsConfirmDeleteOpen
        }
      ),
      isConfirmRemoveLabelOpen && /* @__PURE__ */ jsx48(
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
import { useState as useState18 } from "react";
import { Fragment as Fragment6, jsx as jsx49, jsxs as jsxs26 } from "react/jsx-runtime";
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
    const { css } = useClasses23(null);
    const [draftTitle, setDraftTitle] = useState18(null);
    const [isColorOpen, setIsColorOpen] = useState18(false);
    const [isConfirmRemoveOpen, setIsConfirmRemoveOpen] = useState18(false);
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
    const renderColorAnchor = (_onOpen, setAnchorRef) => /* @__PURE__ */ jsx49(View, { ref: setAnchorRef });
    return /* @__PURE__ */ jsxs26(Fragment6, { children: [
      /* @__PURE__ */ jsxs26(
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
          header: draftTitle !== null ? /* @__PURE__ */ jsx49(
            Input,
            {
              value: draftTitle,
              setValue: setDraftTitle,
              onBlur: handleRenameBlur,
              onKeyDown: handleRenameKeyDown,
              autoFocus: true,
              dense: true
            }
          ) : /* @__PURE__ */ jsxs26(View, { row: true, flex: 1, align: "center", minWidth: 0, children: [
            /* @__PURE__ */ jsxs26(
              SortableHandle,
              {
                row: true,
                flex: 1,
                align: "center",
                minWidth: 0,
                spacing: "0.3rem",
                padding: { left: "0.3rem" },
                children: [
                  /* @__PURE__ */ jsx49(Text, { color: textColor, flex: 1, minWidth: 0, children: column.title }),
                  /* @__PURE__ */ jsx49(Chip2, { label: Fmt.commas(cardCount), width: "3rem" })
                ]
              }
            ),
            /* @__PURE__ */ jsx49(
              IconButton,
              {
                name: "Add",
                tooltip: "Add Card",
                color: textColor,
                onClick: handleAddCard
              }
            ),
            /* @__PURE__ */ jsx49(MenuButton, { tooltip: "More Actions", color: textColor, keepMounted: false, children: (onClose) => [
              /* @__PURE__ */ jsx49(
                ListItem,
                {
                  text: "Rename",
                  icon: "Edit",
                  onClick: () => handleStartRename(onClose)
                },
                "rename"
              ),
              onChangeColor && /* @__PURE__ */ jsx49(
                ListItem,
                {
                  text: "Color",
                  icon: "Palette",
                  onClick: () => handleOpenColor(onClose)
                },
                "color"
              ),
              onSortByPriority && /* @__PURE__ */ jsx49(
                ListItem,
                {
                  text: "Sort by Priority",
                  icon: "Sort",
                  onClick: () => handleSortByPriority(onClose)
                },
                "sort"
              ),
              /* @__PURE__ */ jsx49(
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
            onChangeColor && /* @__PURE__ */ jsx49(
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
            /* @__PURE__ */ jsx49(
              SortableList,
              {
                dragType: CARD_DRAG_TYPE,
                listId: column.id,
                items: column.cards.map((card) => ({
                  id: card.id,
                  node: /* @__PURE__ */ jsx49(KanbanCard, { card, labelsById, onOpen: onOpenCard })
                })),
                onMove: onMoveCard,
                flex: 1,
                minHeight: 0,
                overflow: "hidden auto",
                padding: { all: "0.3rem" },
                spacing: "0.3rem"
              }
            ),
            isConfirmRemoveOpen && /* @__PURE__ */ jsx49(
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
      onResizeStart && /* @__PURE__ */ jsx49(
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
var useClasses23 = makeClasses({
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
import { jsx as jsx50, jsxs as jsxs27 } from "react/jsx-runtime";
var DetailRows = ({ labelWidth = "8rem", rows }) => {
  const { css } = useClasses24({ labelWidth });
  return /* @__PURE__ */ jsx50(View, { className: css.table, children: rows.map(({ label, value }, i) => /* @__PURE__ */ jsxs27(View, { className: css.row, children: [
    typeof label === "string" ? /* @__PURE__ */ jsx50(Text, { className: css.label, children: label }) : label,
    typeof value === "string" ? /* @__PURE__ */ jsx50(Text, { noWrap: true, tooltip: value, children: value }) : value
  ] }, `${i}-${label}`)) });
};
var useClasses24 = makeClasses((props) => ({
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
import { List as MuiList } from "@mui/material";
import { jsx as jsx51 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses25({ dividerColor, noDividers });
  return /* @__PURE__ */ jsx51(MuiList, __spreadProps(__spreadValues({ className: cx(css.list, className) }, props), { children }));
};
var useClasses25 = makeClasses((props) => ({
  list: {
    padding: 0,
    "& > *:not(:last-child)": {
      borderBottom: props.noDividers ? void 0 : `1px solid ${props.dividerColor}`
    }
  }
}));

// trabecula/components/list/list-item.tsx
import {
  ListItem as MuiListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";
import { Fragment as Fragment7, jsx as jsx52, jsxs as jsxs28 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses26({ color });
  const content = /* @__PURE__ */ jsxs28(Fragment7, { children: [
    icon && /* @__PURE__ */ jsx52(ListItemIcon, { className: css.icon, children: /* @__PURE__ */ jsx52(Icon, __spreadProps(__spreadValues({}, iconProps), { name: icon, margins: iconMargins })) }),
    /* @__PURE__ */ jsx52(ListItemText, { className: css.text, children: text }),
    iconEnd && /* @__PURE__ */ jsx52(ListItemIcon, { className: css.icon, children: /* @__PURE__ */ jsx52(Icon, { name: iconEnd, margins: iconEndMargins }) })
  ] });
  return /* @__PURE__ */ jsx52(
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
      children: onClick ? /* @__PURE__ */ jsx52(
        ListItemButton,
        __spreadProps(__spreadValues({
          component: "li",
          onClick
        }, props), {
          className: cx(css.root, className),
          children: content
        })
      ) : /* @__PURE__ */ jsx52(MuiListItem, __spreadProps(__spreadValues({}, props), { className: cx(css.root, className), children: content }))
    }
  );
};
var useClasses26 = makeClasses((props) => ({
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
import { jsx as jsx53 } from "react/jsx-runtime";
var SortableHandle = Comp((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  const { css, cx } = useHandleClasses(null);
  return /* @__PURE__ */ jsx53(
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
import { useRef as useRef6, useState as useState19 } from "react";
import { jsx as jsx54 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses27({ row });
    const [dropIndex, setDropIndex] = useState19(null);
    const listRef = useRef6(null);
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
    return /* @__PURE__ */ jsx54(
      View,
      __spreadProps(__spreadValues({}, viewProps), {
        ref: listRef,
        row,
        column: !row,
        onDragLeave: handleDragLeave,
        onDragOver: handleDragOver,
        onDrop: handleDrop,
        className: cx(isEmptyTarget && css.emptyTarget, className),
        children: items.length === 0 && noItemsText ? /* @__PURE__ */ jsx54(CenteredText, { text: noItemsText }) : items.map((item, index) => /* @__PURE__ */ jsx54(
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
var useClasses27 = makeClasses((props) => {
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
import { Icon as MuiIcon } from "@mui/material";
import { jsx as jsx55 } from "react/jsx-runtime";
import { createElement as createElement4 } from "react";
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
  const { css, cx } = useClasses28({
    color,
    hasLayers: !!(layers == null ? void 0 : layers.length),
    layers,
    layerSize: size != null ? size : (_a2 = layers == null ? void 0 : layers[0]) == null ? void 0 : _a2.size,
    rotation,
    size
  });
  return /* @__PURE__ */ jsx55(View, __spreadProps(__spreadValues({ column: true, margins, className: cx(css.root, className) }, viewProps), { children: (layers == null ? void 0 : layers.length) ? layers.map((layer, i) => /* @__PURE__ */ createElement4(
    MuiIcon,
    __spreadProps(__spreadValues({}, props), {
      baseClassName: getIconClassName(layer.name),
      key: `${layer.name}-${i}`,
      className: css.layer,
      "data-icon-layer": i
    }),
    ICON_LIGATURES[layer.name]
  )) : name ? /* @__PURE__ */ jsx55(
    MuiIcon,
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
var useClasses28 = makeClasses((props) => {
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
import { useState as useState20 } from "react";
import { jsx as jsx56, jsxs as jsxs29 } from "react/jsx-runtime";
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
  const [isLoading, setIsLoading] = useState20(false);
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
  return /* @__PURE__ */ jsxs29(Modal.Container, { isLoading, onClose: handleCancel, height, width, children: [
    /* @__PURE__ */ jsx56(Modal.Header, { children: /* @__PURE__ */ jsx56(Text, { preset: "title", children: headerText }) }),
    /* @__PURE__ */ jsxs29(Modal.Content, { align: "center", justify: "center", children: [
      /* @__PURE__ */ jsx56(Icon, { name: confirmIcon, color: confirmColor, size: "5rem" }),
      (subText == null ? void 0 : subText.length) > 0 ? /* @__PURE__ */ jsx56(Text, { fontSize: "1.3em", textAlign: "center", whiteSpace: "normal", children: subText }) : null,
      children
    ] }),
    /* @__PURE__ */ jsxs29(Modal.Footer, { children: [
      /* @__PURE__ */ jsx56(
        Button,
        {
          text: cancelText,
          icon: cancelIcon,
          color: cancelColor,
          onClick: handleCancel,
          disabled: isLoading
        }
      ),
      /* @__PURE__ */ jsx56(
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
import { createContext as createContext3, useContext as useContext3, useState as useState21 } from "react";
import { Dialog } from "@mui/material";

// trabecula/components/modals/modal/container/draggable-paper.tsx
import { useRef as useRef7 } from "react";
import Draggable from "react-draggable";
import { Paper } from "@mui/material";
import { jsx as jsx57 } from "react/jsx-runtime";
var DraggablePaper = (props) => {
  const { css, cx } = useDraggableClasses(null);
  const ref = useRef7(null);
  return /* @__PURE__ */ jsx57(Draggable, { nodeRef: ref, cancel: '[class*="MuiDialogContent-root"]', children: /* @__PURE__ */ jsx57(Paper, __spreadProps(__spreadValues({}, props), { ref, className: cx(props.className, css.draggable) })) });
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
import { jsx as jsx58, jsxs as jsxs30 } from "react/jsx-runtime";
var ModalGroupContext = createContext3(void 0);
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
  const group = useContext3(ModalGroupContext);
  const { css, cx } = useClasses29({ height, margin, maxHeight, maxWidth, width });
  const [ownerGroup, setOwnerGroup] = useState21(group);
  if (!visible && ownerGroup !== group) setOwnerGroup(group);
  const isGroupActive = ownerGroup === group;
  const handleClose = (_, reason) => {
    if (reason !== "backdropClick" || closeOnBackdrop) onClose == null ? void 0 : onClose();
  };
  return /* @__PURE__ */ jsxs30(
    Dialog,
    __spreadProps(__spreadValues({}, props), {
      keepMounted: keepMounted || !isGroupActive,
      scroll,
      PaperComponent: draggable ? DraggablePaper : void 0,
      open: visible && isGroupActive,
      onClose: handleClose,
      className: cx(css.modal, className),
      children: [
        /* @__PURE__ */ jsx58(LoadingOverlay, { isLoading }),
        children
      ]
    })
  );
};
var useClasses29 = makeClasses((props) => {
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
import { DialogContent } from "@mui/material";
import { jsx as jsx59 } from "react/jsx-runtime";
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
  const { css } = useClasses30(null);
  padding = __spreadValues({ all: `${dividers ? "0.5rem" : "0.2rem"} 1rem` }, padding);
  return /* @__PURE__ */ jsx59(DialogContent, { dividers, className: css.content, children: /* @__PURE__ */ jsx59(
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
var useClasses30 = makeClasses({
  content: {
    display: "flex",
    padding: 0
  }
});

// trabecula/components/modals/modal/footer.tsx
import { DialogActions } from "@mui/material";
import { jsx as jsx60 } from "react/jsx-runtime";
var Footer = (_a) => {
  var _b = _a, { children, uniformWidth = "10rem" } = _b, props = __objRest(_b, ["children", "uniformWidth"]);
  return /* @__PURE__ */ jsx60(DialogActions, { children: /* @__PURE__ */ jsx60(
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
import { DialogTitle } from "@mui/material";
import { jsx as jsx61 } from "react/jsx-runtime";
var Header = ({
  children,
  className,
  justify = "center",
  leftNode,
  rightNode
}) => {
  const { css, cx } = useClasses31({ justify });
  return /* @__PURE__ */ jsx61(DialogTitle, { className: cx(css.root, className), children: /* @__PURE__ */ jsx61(HeaderContent, { leftNode, rightNode, children }) });
};
var useClasses31 = makeClasses((props) => ({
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
import { LinearProgress as LinearProgress2 } from "@mui/material";
import { jsx as jsx62, jsxs as jsxs31 } from "react/jsx-runtime";
var ProgressBar = Comp((props) => {
  var _a, _b, _c, _d, _e;
  const minWidth = (props == null ? void 0 : props.minWidth) || "2em";
  const { css } = useClasses32(null);
  return /* @__PURE__ */ jsxs31(View, __spreadProps(__spreadValues({ row: true, flex: 1, align: "center", spacing: "1rem" }, props.viewProps), { children: [
    props.withText ? /* @__PURE__ */ jsx62(
      Chip2,
      {
        label: /* @__PURE__ */ jsx62(Text, { minWidth, textAlign: "center", children: props.numerator > -1 ? (_b = (_a = props.numeratorFormatter) == null ? void 0 : _a.call(props, props.numerator)) != null ? _b : props.numerator : "--" }),
        denominator: /* @__PURE__ */ jsx62(Text, { minWidth, textAlign: "center", children: props.denominator > -1 ? (_d = (_c = props.denominatorFormatter) == null ? void 0 : _c.call(props, props.denominator)) != null ? _d : props.denominator : "--" })
      }
    ) : null,
    /* @__PURE__ */ jsx62(
      LinearProgress2,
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
var useClasses32 = makeClasses({
  progressBar: {
    flex: 1,
    backgroundColor: colors.control,
    "& .MuiLinearProgress-bar": {
      backgroundColor: colors.custom.blue
    }
  }
});

// trabecula/components/progress/circle.tsx
import { CircularProgress } from "@mui/material";
import Color5 from "color";
import { jsx as jsx63, jsxs as jsxs32 } from "react/jsx-runtime";
var ProgressCircle = Comp((props) => {
  var _a;
  const color = props.color || colors.custom.white;
  const { css } = useClasses33({
    bgColor: props.variant === "indeterminate" ? void 0 : props.bgColor || Color5(color).fade(0.5).string(),
    color
  });
  return /* @__PURE__ */ jsxs32(View, { column: true, position: "relative", justify: "center", align: "center", children: [
    /* @__PURE__ */ jsx63(View, { column: true, position: "absolute", children: props.children }),
    /* @__PURE__ */ jsx63(
      CircularProgress,
      {
        color: "inherit",
        value: props.percent || 0,
        variant: (_a = props.variant) != null ? _a : "determinate",
        size: props.size,
        className: css.circle
      }
    ),
    props.variant !== "indeterminate" && /* @__PURE__ */ jsx63(View, { column: true, position: "absolute", children: /* @__PURE__ */ jsx63(
      CircularProgress,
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
var useClasses33 = makeClasses((props) => ({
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
import { useEffect as useEffect10, useMemo as useMemo2, useState as useState22 } from "react";
import { jsx as jsx64, jsxs as jsxs33 } from "react/jsx-runtime";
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
  const [columnResize, setColumnResize] = useState22(null);
  const [columnWidths, setColumnWidths] = useState22(
    {}
  );
  const [expandedRows, setExpandedRows] = useState22(/* @__PURE__ */ new Set());
  const [page, setPage] = useState22(1);
  const [search, setSearch] = useState22("");
  const [sort, setSort] = useState22(initialSort != null ? initialSort : null);
  useEffect10(() => {
    if (isExpanded === false) setExpandedRows(/* @__PURE__ */ new Set());
  }, [isExpanded]);
  useEffect10(() => {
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
  useEffect10(() => {
    setPage(1);
  }, [data, search, sort]);
  const resizedColumns = useMemo2(
    () => columns.map((column) => {
      const width = columnWidths[column.key];
      return width === void 0 ? column : __spreadProps(__spreadValues({}, column), { width: `${width}px` });
    }),
    [columns, columnWidths]
  );
  const filteredData = useMemo2(() => {
    const indexedData = data.map((row, index) => ({ index, row }));
    const searchTerms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!searchTerms.length) return indexedData;
    const searchColumns = columns.filter((column) => column.searchable !== false);
    return indexedData.filter(({ row }) => {
      const searchText = searchColumns.map((column) => getDataGridValueText(getDataGridColumnValue(row, column, "search"))).join(" ").toLowerCase();
      return searchTerms.every((term) => searchText.includes(term));
    });
  }, [columns, data, search]);
  const sortedData = useMemo2(() => {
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
  useEffect10(() => {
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
  const renderEmptyState = () => /* @__PURE__ */ jsx64(View, { display: "flex", justify: emptyJustify, children: /* @__PURE__ */ jsx64(Text, { preset: textPreset, color: emptyColor, children: emptyMessage }) });
  return !data.length ? renderEmptyState() : /* @__PURE__ */ jsxs33(View, { column: true, spacing, width: "100%", children: [
    !hasSearch ? null : /* @__PURE__ */ jsxs33(View, { row: true, justify: "flex-end", align: "center", spacing: "0.5rem", width: "100%", children: [
      /* @__PURE__ */ jsx64(Text, { preset: textPreset, whiteSpace: "nowrap", children: "Search all columns:" }),
      /* @__PURE__ */ jsx64(Input, { dense: true, value: search, setValue: setSearch, height: "1.5rem", width: "16rem" })
    ] }),
    /* @__PURE__ */ jsx64(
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
    !displayedData.length ? renderEmptyState() : /* @__PURE__ */ jsx64(View, { column: true, width: "100%", children: displayedData.map(({ index, row }, pageIndex) => /* @__PURE__ */ jsx64(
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
    !hasPagination ? null : /* @__PURE__ */ jsx64(Pagination, { inline: true, count: pageCount, onChange: setPage, page: currentPage })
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
import {
  useRef as useRef8,
  useState as useState23
} from "react";
import { jsx as jsx65, jsxs as jsxs34 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses34(null);
  const [hoveredColumnKey, setHoveredColumnKey] = useState23(null);
  const suppressSortClickRef = useRef8(false);
  return /* @__PURE__ */ jsxs34(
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
          return /* @__PURE__ */ jsxs34(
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
                /* @__PURE__ */ jsx65(
                  Text,
                  {
                    preset: (_a = column.textPreset) != null ? _a : textPreset,
                    textAlign: column.align || "left",
                    overflow: "hidden",
                    children: column.header
                  }
                ),
                !isSortable ? null : /* @__PURE__ */ jsx65(
                  Icon,
                  {
                    name: isSorted && (sort == null ? void 0 : sort.direction) === "asc" ? "ArrowDropUp" : "ArrowDropDown",
                    color: colors.custom.darkGrey,
                    size: "1rem",
                    viewProps: { opacity: isSorted ? 1 : isHovered ? 0.35 : 0 }
                  }
                ),
                !isResizable ? null : /* @__PURE__ */ jsx65(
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
        expandableContent ? /* @__PURE__ */ jsx65(View, __spreadProps(__spreadValues({ minWidth: 0, overflow: "hidden" }, getDataGridCellLayout(expandColumnWidth)), { children: /* @__PURE__ */ jsx65(Text, { preset: textPreset }) })) : null
      ]
    }
  );
};
var useClasses34 = makeClasses({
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
import React from "react";
import { Collapse } from "@mui/material";
import { jsx as jsx66, jsxs as jsxs35 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses35(null);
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
  return /* @__PURE__ */ jsxs35(React.Fragment, { children: [
    /* @__PURE__ */ jsxs35(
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
            return /* @__PURE__ */ jsx66(
              View,
              __spreadProps(__spreadValues({
                className: cx(css.cell, column.wrapText === false && css.noWrapCell),
                minHeight: "fit-content",
                minWidth: 0,
                overflow: "hidden",
                title
              }, getDataGridCellLayout(column.width, column.minWidth, column.maxWidth)), {
                children: typeof value !== "string" ? value : /* @__PURE__ */ jsx66(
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
          expandableContent ? /* @__PURE__ */ jsx66(
            View,
            __spreadProps(__spreadValues({
              display: "flex",
              justify: "center",
              align: "flex-start",
              height: "100%"
            }, getDataGridCellLayout(expandColumnWidth)), {
              children: /* @__PURE__ */ jsx66(
                Button,
                {
                  type: "link",
                  text: /* @__PURE__ */ jsx66(Text, { preset: textPreset, color: isSelected ? selectedTextColor : void 0, children: isExpanded ? "Close" : "Open" }),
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
    expandableContent ? /* @__PURE__ */ jsx66(Collapse, { in: isExpanded, className: css.expansion, timeout: 300, children: /* @__PURE__ */ jsx66(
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
var useClasses35 = makeClasses({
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
import { useState as useState24 } from "react";
import {
  Pagination as PaginationBase,
  PaginationItem
} from "@mui/material";
import { jsx as jsx67, jsxs as jsxs36 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses36({ inline });
    const [isJumpModalOpen, setIsJumpModalOpen] = useState24(false);
    const [jumpPage, setJumpPage] = useState24(null);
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
    return /* @__PURE__ */ jsxs36(
      View,
      __spreadProps(__spreadValues({}, viewProps), {
        className: cx(css.root, viewProps == null ? void 0 : viewProps.className),
        flex: inline ? "0 0 auto" : viewProps.flex,
        position: inline ? "relative" : viewProps.position,
        children: [
          /* @__PURE__ */ jsxs36(View, { position: "relative", overflow: "hidden", children: [
            /* @__PURE__ */ jsx67(LoadingOverlay, { isLoading }),
            /* @__PURE__ */ jsx67(
              PaginationBase,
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
                  return /* @__PURE__ */ jsx67(
                    PaginationItem,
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
          isJumpModalOpen && /* @__PURE__ */ jsxs36(Modal.Container, { onClose: () => setIsJumpModalOpen(false), width: "24rem", children: [
            /* @__PURE__ */ jsx67(Modal.Header, { children: /* @__PURE__ */ jsx67(Text, { preset: "title", children: "Jump to Page" }) }),
            /* @__PURE__ */ jsx67(Modal.Content, { row: true, dividers: false, justify: "center", children: /* @__PURE__ */ jsx67(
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
            /* @__PURE__ */ jsxs36(Modal.Footer, { uniformWidth: "7rem", children: [
              /* @__PURE__ */ jsx67(Button, { text: "Cancel", icon: "Close", onClick: () => setIsJumpModalOpen(false) }),
              /* @__PURE__ */ jsx67(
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
var useClasses36 = makeClasses((props) => ({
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
import { useMemo as useMemo3, useState as useState25 } from "react";
import {
  Paper as Paper2,
  Table as MuiTable,
  TableBody,
  TableCell as TableCell2,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from "@mui/material";

// trabecula/components/table/table/table-cell-trunc.tsx
import { TableCell } from "@mui/material";
import { jsx as jsx68 } from "react/jsx-runtime";
var TableCellTrunc = ({ className, value, wrap = false }) => {
  const { css, cx } = useClasses37(null);
  return /* @__PURE__ */ jsx68(TableCell, { className: cx(css.tableCell, className), title: String(value), children: wrap ? /* @__PURE__ */ jsx68(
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
var useClasses37 = makeClasses({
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
import { Fragment as Fragment8, jsx as jsx69, jsxs as jsxs37 } from "react/jsx-runtime";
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
  const [page, setPage] = useState25(0);
  const [rowsPerPage, setRowsPerPage] = useState25(rowCountOptions[0]);
  const displayedRows = useMemo3(
    () => rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, rows]
  );
  const emptyRows = rowsPerPage - displayedRows.length;
  const { css, cx } = useClasses38({ emptyRows });
  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  return /* @__PURE__ */ jsxs37(Fragment8, { children: [
    /* @__PURE__ */ jsx69(TableContainer, { component: Paper2, className, children: /* @__PURE__ */ jsxs37(MuiTable, { size: "small", children: [
      /* @__PURE__ */ jsx69(TableHead, { children: /* @__PURE__ */ jsx69(TableRow, { className: css.tableHeader, children: columns.map((column, i) => /* @__PURE__ */ jsx69(TableCell2, { className: css.tableHeaderCell, children: column.header }, `${i}-${column.header}`)) }) }),
      /* @__PURE__ */ jsxs37(TableBody, { children: [
        displayedRows.map((row, rowKey) => /* @__PURE__ */ jsx69(TableRow, { className: css.tableRowAlt, children: columns.map((column, cellKey) => /* @__PURE__ */ jsx69(
          TableCellTrunc,
          {
            value: column.valueFunc(row),
            wrap: column.wrap,
            className: column.className
          },
          `${rowKey}-${cellKey}`
        )) }, `displayed-${rowKey}`)),
        hasEmptyRows && emptyRows > 0 && /* @__PURE__ */ jsx69(TableRow, { className: cx(css.emptyRow, css.tableRowAlt), children: /* @__PURE__ */ jsx69(TableCell2, { colSpan: columns.length }) })
      ] })
    ] }) }),
    hasPagination && /* @__PURE__ */ jsx69(
      TablePagination,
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
var useClasses38 = makeClasses((props) => {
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
import { jsx as jsx70 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx70(View, __spreadProps(__spreadValues({ row: true, justify: "center", align: "center", flex: 1 }, viewProps), { children: /* @__PURE__ */ jsx70(Text, __spreadProps(__spreadValues({}, props), { color, children: text })) }));
};

// trabecula/components/text/date-detail.tsx
import { jsx as jsx71 } from "react/jsx-runtime";
var DateDetail = (props) => {
  var _a;
  return /* @__PURE__ */ jsx71(
    Detail,
    __spreadProps(__spreadValues({}, props), {
      value: ((_a = props.value) == null ? void 0 : _a.length) ? dayjs(props.value).format("MMM D, YYYY [@] hh:mm:ss A") : null
    })
  );
};

// trabecula/components/text/detail.tsx
import { jsx as jsx72, jsxs as jsxs38 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs38(View, __spreadProps(__spreadValues({ column: !row, row, spacing: row ? "0.5rem" : null }, props), { children: [
    ["number", "string"].includes(typeof label) ? /* @__PURE__ */ jsx72(Text, __spreadProps(__spreadValues({ preset: "detail-label", fontSize: "0.9em", fontWeight: 600 }, labelProps), { children: label })) : label,
    isEmpty || ["number", "string"].includes(typeof value) ? /* @__PURE__ */ jsx72(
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
import { Link as MuiLink } from "@mui/material";
import { jsx as jsx73 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses39({ bold, color });
  return /* @__PURE__ */ jsx73(
    MuiLink,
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
var useClasses39 = makeClasses((props) => ({
  link: {
    color: props.color,
    fontSize: "1em",
    fontWeight: props.bold ? 500 : 400
  }
}));

// trabecula/components/text/text.tsx
import { Typography } from "@mui/material";
import { jsx as jsx74 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses40({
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
  return /* @__PURE__ */ jsx74(TooltipWrapper, { tooltip, tooltipProps, children: /* @__PURE__ */ jsx74(Typography, __spreadProps(__spreadValues({}, props), { component, className: cx(css.root, className), children })) });
};
Text.Inline = (props) => /* @__PURE__ */ jsx74(Text, __spreadValues({ display: "inline" }, props));
var useClasses40 = makeClasses((props) => {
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
import { jsx as jsx75, jsxs as jsxs39 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses41({ lineClamp });
  const { isTruncated, preview } = getTextTruncation(text, maxLength, wordBoundaryRatio);
  const shouldClamp = lineClamp > 0;
  return /* @__PURE__ */ jsxs39(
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
  else return /* @__PURE__ */ jsx75(Text, __spreadProps(__spreadValues({}, textProps), { children: remainder }));
};
var useClasses41 = makeClasses((props) => ({
  text: {
    WebkitBoxOrient: props.lineClamp > 0 ? "vertical" : void 0,
    WebkitLineClamp: props.lineClamp > 0 ? props.lineClamp : void 0
  }
}));

// trabecula/components/toggles/accordion.tsx
import { useState as useState26 } from "react";
import {
  Accordion as MuiAccordion
} from "@mui/material";
import { jsx as jsx76, jsxs as jsxs40 } from "react/jsx-runtime";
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
  const [internalExpanded, setInternalExpanded] = useState26(expanded != null ? expanded : false);
  const effectiveExpanded = isExpanded != null ? isExpanded : internalExpanded;
  const contentExpanded = showExpandToggle ? effectiveExpanded : true;
  const hasHeaderWrapper = title !== void 0 || headerBgColor !== void 0 || headerBorderColor !== void 0 || headerPadding !== void 0;
  const { css, cx } = useClasses42({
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
  const headerContent = title !== void 0 ? /* @__PURE__ */ jsxs40(View, { row: true, align: "center", justify: "space-between", width: "100%", children: [
    typeof title === "string" ? /* @__PURE__ */ jsx76(Text, __spreadProps(__spreadValues({}, titleProps), { children: title })) : title,
    /* @__PURE__ */ jsxs40(View, { row: true, align: "center", spacing: "0.6rem", children: [
      headerButton,
      showExpandToggle ? /* @__PURE__ */ jsx76(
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
  ] }) : /* @__PURE__ */ jsx76(
    Button,
    __spreadValues({
      text: header,
      endNode: showExpandToggle ? /* @__PURE__ */ jsx76(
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
  return /* @__PURE__ */ jsxs40(
    MuiAccordion,
    __spreadProps(__spreadValues({}, props), {
      expanded: contentExpanded,
      slotProps: __spreadProps(__spreadValues({}, props.slotProps), { transition: { unmountOnExit: true } }),
      disableGutters: true,
      className: cx(css.accordion, className),
      children: [
        hasHeaderWrapper ? /* @__PURE__ */ jsx76(View, { className: css.header, children: headerContent }) : headerContent,
        /* @__PURE__ */ jsxs40(View, { column: true, className: css.content, children: [
          /* @__PURE__ */ jsx76(LoadingOverlay, { isLoading }),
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
var useClasses42 = makeClasses((props) => {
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
import { createContext as createContext4, useContext as useContext4, useEffect as useEffect11, useMemo as useMemo4, useState as useState27 } from "react";
import { jsx as jsx77 } from "react/jsx-runtime";
var AccordionGroupContext = createContext4(null);
var AccordionGroup = ({
  children,
  defaultExpanded = true,
  sectionIds
}) => {
  const [expandedSections, setExpandedSections] = useState27(
    () => getInitialExpandedSections(sectionIds, defaultExpanded)
  );
  useEffect11(() => {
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
  const value = useMemo4(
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
  return /* @__PURE__ */ jsx77(AccordionGroupContext.Provider, { value, children });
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
  const context = useContext4(AccordionGroupContext);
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
import { Checkbox as MuiCheckbox, FormControlLabel as FormControlLabel2 } from "@mui/material";
import Color6 from "color";
import { jsx as jsx78 } from "react/jsx-runtime";
var UNCHECKED_TOGGLE_COLOR = Color6(colors.custom.lightGrey).fade(0.5).string();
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
  const { css, cx } = useClasses43({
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
  const labelNode = typeof label === "string" && labelProps ? /* @__PURE__ */ jsx78(Text, __spreadProps(__spreadValues({}, labelProps), { children: label })) : label;
  return /* @__PURE__ */ jsx78(
    FormControlLabel2,
    {
      disabled,
      label: labelNode,
      control: /* @__PURE__ */ jsx78(
        MuiCheckbox,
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
var useClasses43 = makeClasses((props) => ({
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
    "&:hover": props.noHover ? {} : { backgroundColor: Color6(props.color).fade(0.8).string() },
    "& .MuiFormControlLabel-label": {
      paddingRight: "0.4rem",
      fontFamily: "Karla"
    }
  })
}));

// trabecula/components/toggles/radio.tsx
import { FormControlLabel as FormControlLabel3, Radio as MuiRadio } from "@mui/material";
import Color7 from "color";
import { jsx as jsx79 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses44({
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
  const renderedLabel = typeof label === "string" ? /* @__PURE__ */ jsx79(Text, { bold: boldWhenChecked && checked, fontFamily, children: label }) : label;
  return /* @__PURE__ */ jsx79(
    FormControlLabel3,
    {
      label: renderedLabel,
      disabled,
      className: cx(css.label, className),
      control: /* @__PURE__ */ jsx79(
        MuiRadio,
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
var useClasses44 = makeClasses((props) => ({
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
      border: `1px solid ${Color7(props.color).fade(0.8).string()}`,
      backgroundColor: Color7(props.color).fade(0.9).string()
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
import { jsx as jsx80 } from "react/jsx-runtime";
var InfoTooltip = ({ text }) => /* @__PURE__ */ jsx80(TooltipWrapper, { tooltip: text, children: /* @__PURE__ */ jsx80(Icon, { name: "InfoOutline", size: "1em", color: colors.custom.lightGrey }) });

// trabecula/components/tooltip/tooltip.tsx
import { Tooltip as MuiTooltip } from "@mui/material";
import Color8 from "color";
import { jsx as jsx81 } from "react/jsx-runtime";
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
  const { css } = useClasses45({
    bgColor,
    borderColor,
    color,
    flexShrink,
    fontSize,
    maxWidth,
    minWidth,
    padding
  });
  return /* @__PURE__ */ jsx81(
    MuiTooltip,
    __spreadProps(__spreadValues({}, props), {
      arrow,
      placement,
      title,
      classes: { arrow: css.arrow, popper: css.popper, tooltip: css.tooltip },
      children: /* @__PURE__ */ jsx81(View, __spreadProps(__spreadValues({}, viewProps), { className: css.container, children }))
    })
  );
};
var useClasses45 = makeClasses((props) => {
  const bgColor = Color8(props.bgColor).fade(0.03).string();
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
import { jsx as jsx82 } from "react/jsx-runtime";
var TooltipWrapper = ({ children, tooltip, tooltipProps = {} }) => {
  const wrap = (c) => /* @__PURE__ */ jsx82(Tooltip, __spreadProps(__spreadValues({ title: tooltip }, tooltipProps), { children: c }));
  return /* @__PURE__ */ jsx82(
    ConditionalWrap,
    {
      wrap,
      condition: tooltip !== void 0 && !(typeof tooltip === "string" && !(tooltip == null ? void 0 : tooltip.length)),
      children
    }
  );
};

// trabecula/components/wrappers/card.tsx
import { jsx as jsx83 } from "react/jsx-runtime";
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
    const { css } = useClasses46({ boxShadow, elevated, hasHeader });
    return /* @__PURE__ */ jsx83(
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
        children: /* @__PURE__ */ jsx83(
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
var useClasses46 = makeClasses((props) => {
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
import { jsx as jsx84 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses47({ flush, hasFooter, opacity, position });
  return /* @__PURE__ */ jsx84(Chip2, __spreadProps(__spreadValues({ overMedia: true }, props), { className: cx(css.chip, className) }));
};
var useClasses47 = makeClasses((props) => ({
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
import { Paper as Paper3 } from "@mui/material";
import { jsx as jsx85 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses48({ disabled, display, height, selected, selectedColor, width });
  return /* @__PURE__ */ jsx85(View, __spreadProps(__spreadValues({}, viewProps), { className: cx(css.container, className), children: /* @__PURE__ */ jsx85(
    Paper3,
    {
      onClick: !disabled ? onClick : void 0,
      onDoubleClick: !disabled ? onDoubleClick : void 0,
      elevation: 3,
      className: css.paper,
      children
    }
  ) }));
};
var useClasses48 = makeClasses((props, theme) => {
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
import { jsx as jsx86 } from "react/jsx-runtime";
var Footer2 = ({ children }) => {
  const { css } = useClasses49(null);
  return /* @__PURE__ */ jsx86(View, { className: css.footer, children });
};
var useClasses49 = makeClasses({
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
import { jsx as jsx87 } from "react/jsx-runtime";
var FooterText = (props) => {
  var _a;
  return ((_a = props.text) == null ? void 0 : _a.length) > 0 && /* @__PURE__ */ jsx87(Text, { fontSize: "0.9em", width: "100%", textAlign: "center", padding: { all: "0 0.4rem 0.2rem" }, children: props.text });
};

// trabecula/components/wrappers/card-base/image.tsx
import { useEffect as useEffect12, useState as useState28 } from "react";
import { jsx as jsx88, jsxs as jsxs41 } from "react/jsx-runtime";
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
  const [hasError, setHasError] = useState28(false);
  const [imagePos, setImagePos] = useState28(null);
  const [isHovered, setIsHovered] = useState28(false);
  const [thumbIndex, setThumbIndex] = useState28(0);
  const { css, cx } = useClasses50({ fit, height, imagePos, rounded });
  const thumbPath = (_a = thumbPaths == null ? void 0 : thumbPaths[thumbIndex]) != null ? _a : thumbPaths == null ? void 0 : thumbPaths[0];
  useEffect12(() => {
    const interval = !disabled && (autoAnimate || isHovered) && (thumbPaths == null ? void 0 : thumbPaths.length) > 1 ? setInterval(() => setThumbIndex((index) => (index + 1) % thumbPaths.length), 300) : null;
    return () => clearInterval(interval);
  }, [autoAnimate, disabled, isHovered, thumbPaths == null ? void 0 : thumbPaths.length]);
  useEffect12(() => {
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
  return /* @__PURE__ */ jsxs41(
    View,
    {
      className: cx(css.imageContainer, className),
      onMouseEnter: !disabled ? handleMouseEnter : void 0,
      onMouseLeave: handleMouseLeave,
      children: [
        hasError ? /* @__PURE__ */ jsx88(View, { className: css.image, children: /* @__PURE__ */ jsx88(
          Icon,
          {
            color: colors.custom.grey,
            name: "ImageNotSupported",
            size: "4rem",
            viewProps: { align: "center", height: "100%" }
          }
        ) }) : thumbPath ? /* @__PURE__ */ jsx88(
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
        ) : /* @__PURE__ */ jsx88(View, { className: css.image }),
        children
      ]
    }
  );
};
var useClasses50 = makeClasses((props) => {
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
import { jsx as jsx89 } from "react/jsx-runtime";
var Tooltip2 = ({ children, tooltip }) => {
  return /* @__PURE__ */ jsx89(
    Tooltip,
    {
      enterDelay: 700,
      enterNextDelay: 300,
      minWidth: "15rem",
      title: /* @__PURE__ */ jsx89(View, { column: true, padding: { all: "0.3rem" }, spacing: "0.5rem", children: tooltip }),
      children: /* @__PURE__ */ jsx89(View, { column: true, width: "100%", children })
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
import { jsx as jsx90, jsxs as jsxs42 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses51({ flexFlow, hasCards: cards.length > 0, maxCards, position });
    return /* @__PURE__ */ jsxs42(View, __spreadProps(__spreadValues({}, props), { className: cx(css.root, className), children: [
      cards.length ? /* @__PURE__ */ jsx90(
        View,
        __spreadProps(__spreadValues({}, cardsProps), {
          padding,
          ref,
          className: cx(css.cards, cardsProps == null ? void 0 : cardsProps.className),
          children: cards
        })
      ) : /* @__PURE__ */ jsx90(View, { column: true, flex: 1, children: /* @__PURE__ */ jsx90(CenteredText, { text: noResultsText }) }),
      children
    ] }));
  }
);
var useClasses51 = makeClasses((props, theme) => ({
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
import { Chip as MuiChip } from "@mui/material";
import Color9 from "color";
import { Fragment as Fragment9, jsx as jsx91, jsxs as jsxs43 } from "react/jsx-runtime";
var FRACTION_SLANT = "0.4em";
var MEDIA_FILL = Color9(colors.custom.black).fade(0.25).string();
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
    const { css, cx } = useClasses52({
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
    return /* @__PURE__ */ jsx91(
      MuiChip,
      __spreadProps(__spreadValues({}, props), {
        size,
        label: isFraction ? /* @__PURE__ */ jsxs43(Fragment9, { children: [
          /* @__PURE__ */ jsx91(View, { row: true, align: "center", justify: "center", className: css.numerator, children: label }),
          /* @__PURE__ */ jsx91(View, { row: true, align: "center", justify: "center", className: css.denominator, children: denominator })
        ] }) : label,
        icon: icon ? /* @__PURE__ */ jsx91(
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
var useClasses52 = makeClasses((props) => {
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
import { Fragment as Fragment10, jsx as jsx92 } from "react/jsx-runtime";
var ConditionalWrap = ({
  children,
  condition,
  wrap
}) => condition ? wrap(children) : /* @__PURE__ */ jsx92(Fragment10, { children });

// trabecula/components/wrappers/context-menu/context-menu.tsx
import { useState as useState29 } from "react";
import { Menu as Menu2 } from "@mui/material";

// trabecula/components/wrappers/context-menu/context-menu-sub-item.tsx
import { jsx as jsx93 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx93(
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
import { jsx as jsx94 } from "react/jsx-runtime";
var ContextMenuItem = ({
  item,
  onClose
}) => {
  var _a, _b, _c;
  const { css } = useClasses53(null);
  const color = item.color || colors.custom.lightGrey;
  const handleClick = item.onClick ? () => {
    item.onClick();
    onClose();
  } : void 0;
  return /* @__PURE__ */ jsx94(
    ListItem,
    {
      text: item.label,
      icon: item.icon,
      iconProps: __spreadValues({ color }, (_a = item.iconProps) != null ? _a : {}),
      color,
      iconEnd: ((_b = item.subItems) == null ? void 0 : _b.length) ? "ChevronRight" : null,
      onClick: handleClick,
      className: css.item,
      children: ((_c = item.subItems) == null ? void 0 : _c.length) ? /* @__PURE__ */ jsx94(View, { column: true, children: item.subItems.map((subItem) => /* @__PURE__ */ jsx94(ContextMenuSubItem, { subItem, onClose }, subItem.label)) }) : null
    }
  );
};
var useClasses53 = makeClasses({
  item: {
    padding: "0.35rem 1rem 0.35rem 0.7rem"
  }
});

// trabecula/components/wrappers/context-menu/context-menu.tsx
import { jsx as jsx95, jsxs as jsxs44 } from "react/jsx-runtime";
var ContextMenu = (_a) => {
  var _b = _a, { children, disabled, id, menuItems } = _b, props = __objRest(_b, ["children", "disabled", "id", "menuItems"]);
  const { css } = useClasses54(null);
  const [mouseX, setMouseX] = useState29(null);
  const [mouseY, setMouseY] = useState29(null);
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
  return /* @__PURE__ */ jsxs44(View, __spreadProps(__spreadValues({}, props), { id, onContextMenu: handleContext, children: [
    children,
    /* @__PURE__ */ jsx95(
      Menu2,
      {
        open: mouseY !== null,
        onClose: handleClose,
        anchorReference: "anchorPosition",
        anchorPosition: mouseX !== null && mouseY !== null ? { left: mouseX, top: mouseY } : void 0,
        PopoverClasses: { paper: css.contextMenu },
        slotProps: { list: { className: css.contextMenuInner } },
        children: menuItems.filter(Boolean).map((item) => [
          item.divider === "top" ? /* @__PURE__ */ jsx95(Divider, {}) : null,
          /* @__PURE__ */ jsx95(ContextMenuItem, { item, onClose: handleClose }),
          item.divider === "bottom" ? /* @__PURE__ */ jsx95(Divider, {}) : null
        ])
      }
    )
  ] }));
};
var useClasses54 = makeClasses({
  contextMenu: {
    background: colors.overlay
  },
  contextMenuInner: {
    padding: 0
  }
});

// trabecula/components/wrappers/disabled-overlay.tsx
import { Fragment as Fragment11, jsx as jsx96, jsxs as jsxs45 } from "react/jsx-runtime";
var DisabledOverlay = ({
  children,
  isDisabled = false,
  zIndex = 2
}) => {
  const { css } = useClasses55({ isDisabled, zIndex });
  return /* @__PURE__ */ jsxs45(Fragment11, { children: [
    children,
    isDisabled && /* @__PURE__ */ jsx96(View, { className: css.disabledOverlay })
  ] });
};
var useClasses55 = makeClasses((props) => ({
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
import { Divider as MuiDivider } from "@mui/material";
import { jsx as jsx97 } from "react/jsx-runtime";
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
    const { css, cx } = useClasses56({ alignSelf, borderWidth, color, height, margins, orientation });
    return /* @__PURE__ */ jsx97(
      MuiDivider,
      __spreadProps(__spreadValues({}, props), {
        ref,
        flexItem,
        orientation,
        className: cx(css.divider, className)
      })
    );
  }
);
var useClasses56 = makeClasses((props) => ({
  divider: __spreadValues({
    alignSelf: props.alignSelf,
    borderColor: props.color,
    borderBottomWidth: props.orientation === "horizontal" ? props.borderWidth : void 0,
    borderRightWidth: props.orientation === "vertical" ? props.borderWidth : void 0,
    height: props.height
  }, makeMargins(props.margins))
}));

// trabecula/components/wrappers/drop-overlay.tsx
import Color10 from "color";
import { jsx as jsx98 } from "react/jsx-runtime";
var DropOverlay = ({ onDragLeave, onDrop }) => {
  const { css } = useClasses57(null);
  return /* @__PURE__ */ jsx98(View, { onDragLeave, onDrop, className: css.overlay });
};
var useClasses57 = makeClasses({
  overlay: {
    backgroundColor: Color10(colors.custom.blue).fade(0.5).string(),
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
import { jsx as jsx99, jsxs as jsxs46 } from "react/jsx-runtime";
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
  const wrapHeader = (content) => /* @__PURE__ */ jsxs46(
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
        /* @__PURE__ */ jsx99(View, __spreadProps(__spreadValues({}, mergedHeaderProps), { "aria-label": "header", children: typeof header === "string" ? /* @__PURE__ */ jsx99(Text, __spreadProps(__spreadValues({ flex: 1, fontSize: mergedHeaderProps.fontSize, textAlign: "center" }, textProps), { children: header })) : header })),
        content
      ]
    })
  );
  return /* @__PURE__ */ jsx99(ConditionalWrap, { condition: !!header, wrap: wrapHeader, children: /* @__PURE__ */ jsx99(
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
import { jsx as jsx100, jsxs as jsxs47 } from "react/jsx-runtime";
var HeaderContent = ({ children, leftNode, rightNode }) => /* @__PURE__ */ jsx100(
  ConditionalWrap,
  {
    condition: leftNode !== void 0 || rightNode !== void 0,
    wrap: (wrappedChildren) => /* @__PURE__ */ jsxs47(View, { row: true, flex: 1, minWidth: 0, align: "center", children: [
      /* @__PURE__ */ jsx100(View, { row: true, flex: "1 1 0", minWidth: 0, align: "center", justify: "flex-start", children: leftNode }),
      wrappedChildren,
      /* @__PURE__ */ jsx100(View, { row: true, flex: "1 1 0", minWidth: 0, align: "center", justify: "flex-end", children: rightNode })
    ] }),
    children
  }
);

// trabecula/components/wrappers/loading-overlay.tsx
import { CircularProgress as CircularProgress2 } from "@mui/material";
import { Fragment as Fragment12, jsx as jsx101, jsxs as jsxs48 } from "react/jsx-runtime";
var LoadingOverlay = ({ children, isLoading, spinnerSize, sub }) => {
  const { css } = useClasses58({ isLoading });
  return /* @__PURE__ */ jsxs48(Fragment12, { children: [
    children,
    /* @__PURE__ */ jsxs48(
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
          /* @__PURE__ */ jsx101(CircularProgress2, { color: "inherit", size: spinnerSize }),
          typeof sub === "string" ? /* @__PURE__ */ jsx101(Text, { preset: "title", fontSize: "0.9em", children: sub }) : sub
        ]
      }
    )
  ] });
};
var useClasses58 = makeClasses((props) => ({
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
import { jsx as jsx102 } from "react/jsx-runtime";
var Pill = Comp(
  (_a, ref) => {
    var _b = _a, { children, fontFamily, fontSize, fontWeight } = _b, viewProps = __objRest(_b, ["children", "fontFamily", "fontSize", "fontWeight"]);
    return /* @__PURE__ */ jsx102(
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
        children: typeof children === "object" ? children : /* @__PURE__ */ jsx102(Text, { fontFamily, fontSize, fontWeight, children })
      })
    );
  }
);

// trabecula/components/wrappers/server-status-sync.tsx
import { useEffect as useEffect13, useRef as useRef9, useState as useState30 } from "react";
import { Fragment as Fragment13, jsx as jsx103, jsxs as jsxs49 } from "react/jsx-runtime";
var joinStatusLabels = (statuses) => statuses.map(({ label }) => label).join(" / ");
var ServerStatusSync = ({
  appName,
  children,
  header,
  ipcRenderer,
  onStatusMessage,
  restartInstruction
}) => {
  const [hasStarted, setHasStarted] = useState30(false);
  const [serverToaster] = useState30(() => new Toaster());
  const [startupMessage, setStartupMessage] = useState30(`Starting ${appName} services...`);
  const pollInterval = useRef9(null);
  const previousStatusMessage = useRef9(null);
  const wasApplyingConfig = useRef9(false);
  const wasDisconnected = useRef9(false);
  useEffect13(() => {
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
  return hasStarted ? /* @__PURE__ */ jsx103(Fragment13, { children }) : /* @__PURE__ */ jsxs49(View, { column: true, height: "100vh", children: [
    header,
    /* @__PURE__ */ jsx103(View, { flex: 1, position: "relative", children: /* @__PURE__ */ jsx103(
      LoadingOverlay,
      {
        isLoading: true,
        sub: /* @__PURE__ */ jsx103(Text, { preset: "title", fontSize: "0.9em", padding: { all: "1rem" }, whiteSpace: "pre-wrap", children: startupMessage })
      }
    ) })
  ] });
};

// trabecula/components/wrappers/side-scroller.tsx
import { useEffect as useEffect14, useRef as useRef10, useState as useState31 } from "react";
import { jsx as jsx104, jsxs as jsxs50 } from "react/jsx-runtime";
var SideScroller = ({ children, className, innerClassName }) => {
  const ref = useRef10(null);
  const { width } = useElementResize(ref);
  const [buttonVisibility, setButtonVisibility] = useState31({
    isLeftButtonVisible: false,
    isRightButtonVisible: false
  });
  const { css, cx } = useClasses59(buttonVisibility);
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
  useEffect14(() => {
    const node = ref.current;
    const scrollListener = debounce(updateButtonVisibility, 50);
    node.addEventListener("scroll", scrollListener);
    return () => {
      node.removeEventListener("scroll", scrollListener);
      scrollListener.cancel();
    };
  }, []);
  useEffect14(() => {
    updateButtonVisibility();
  }, [children, width]);
  return /* @__PURE__ */ jsxs50(View, { className: cx(css.root, className), children: [
    /* @__PURE__ */ jsx104(
      IconButton,
      {
        name: "ChevronLeft",
        onClick: () => handleScroll("left"),
        className: cx(css.scrollButton, "left"),
        size: "large"
      }
    ),
    /* @__PURE__ */ jsx104(View, { ref, className: cx(css.items, innerClassName), children }),
    /* @__PURE__ */ jsx104(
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
var useClasses59 = makeClasses((props) => ({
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
import { useState as useState32 } from "react";
import { Tab, Tabs } from "@mui/material";
import Color11 from "color";
import { jsx as jsx105, jsxs as jsxs51 } from "react/jsx-runtime";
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
  const { css, cx } = useClasses60({
    borderRadius,
    color,
    maxWidth,
    minHeight,
    tabHeight,
    withBorder
  });
  const [selectedTab, setSelectedTab] = useState32("0");
  const currentTab = activeTab != null ? activeTab : selectedTab;
  const pillBgColor = Color11(color).isDark() ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.25)";
  const handleChange = (_event, tabIndex) => {
    if (activeTab === void 0) setSelectedTab(tabIndex);
    onTabChange == null ? void 0 : onTabChange(tabIndex);
  };
  return /* @__PURE__ */ jsxs51(View, __spreadProps(__spreadValues({ column: true, height: "100%", minHeight: 0 }, viewProps), { children: [
    /* @__PURE__ */ jsxs51(View, { row: true, height: tabHeight, className: css.header, children: [
      /* @__PURE__ */ jsx105(
        Tabs,
        {
          "aria-label": "tabs",
          className: css.tabList,
          onChange: handleChange,
          value: currentTab,
          variant: "scrollable",
          children: tabs.map((tab, index) => /* @__PURE__ */ jsx105(
            Tab,
            {
              className: css.tab,
              label: tab.pill !== void 0 ? /* @__PURE__ */ jsx105(
                PillLabel,
                {
                  pill: tab.pill,
                  pillPosition,
                  pillProps: { bgColor: pillBgColor },
                  spacing: "0.4rem",
                  children: /* @__PURE__ */ jsx105(Text, { children: tab.label })
                }
              ) : tab.label,
              value: index.toString(),
              wrapped: true
            },
            index
          ))
        }
      ),
      headerRightNode && /* @__PURE__ */ jsx105(View, { flex: "none", height: "100%", children: headerRightNode })
    ] }),
    /* @__PURE__ */ jsx105(View, { className: cx(css.content, contentClassName), "aria-label": "tab-content", children: tabs.map((tab, index) => {
      const isActive = currentTab === index.toString();
      return tab.keepMounted || isActive ? /* @__PURE__ */ jsx105(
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
var useClasses60 = makeClasses((props) => {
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
        backgroundColor: Color11(props.color).lighten(0.3).string(),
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
import { jsx as jsx106 } from "react/jsx-runtime";
var UniformList = (_a) => {
  var _b = _a, { children, uniformWidth } = _b, props = __objRest(_b, ["children", "uniformWidth"]);
  const { css, cx } = useClasses61({ uniformWidth });
  return /* @__PURE__ */ jsx106(View, __spreadProps(__spreadValues({}, props), { className: cx(css.uniform, props == null ? void 0 : props.className), children }));
};
var useClasses61 = makeClasses((props) => ({
  uniform: {
    "& > *": {
      flexBasis: "100%",
      maxWidth: props.uniformWidth
    }
  }
}));

// trabecula/components/wrappers/view.tsx
import { createElement as createElement5 } from "react";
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
    const { css, cx } = useClasses62({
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
    return createElement5(
      component,
      __spreadProps(__spreadValues({}, props), { className: cx(className, css.view), ref }),
      children
    );
  }
);
var useClasses62 = makeClasses((props) => {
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
import { createContext as createContext5, StrictMode, useContext as useContext5, useState as useState33 } from "react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { createTheme, ThemeProvider } from "@mui/material";
import { TssCacheProvider } from "tss-react";
import { jsx as jsx107 } from "react/jsx-runtime";
var PortalContainerContext = createContext5(void 0);
var usePortalContainer = () => useContext5(PortalContainerContext);
var makeTheme = ({ portalContainer, titleBarHeight } = {}) => createTheme({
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
  const [theme] = useState33(() => makeTheme({ portalContainer, titleBarHeight }));
  const [muiCache] = useState33(
    () => createCache({ container: styleContainer, key: "mui", prepend: true, stylisPlugins: [] })
  );
  const [tssCache] = useState33(
    () => createCache({ container: styleContainer, key: "tss", stylisPlugins: [] })
  );
  return /* @__PURE__ */ jsx107(StrictMode, { children: /* @__PURE__ */ jsx107(CacheProvider, { value: muiCache, children: /* @__PURE__ */ jsx107(TssCacheProvider, { value: tssCache, children: /* @__PURE__ */ jsx107(ThemeProvider, { theme, children: /* @__PURE__ */ jsx107(PortalContainerContext.Provider, { value: portalContainer, children }) }) }) }) });
};

// trabecula/utils/client/toast.tsx
import { jsx as jsx108 } from "react/jsx-runtime";
var toast = {
  error: _toast.error,
  info: _toast.info,
  success: _toast.success,
  warn: _toast.warn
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
      _toast.update(this.toastRef, { autoClose, render: text, type: (options == null ? void 0 : options.type) || "info" });
    else this.toastRef = _toast(() => text, { autoClose, type: (options == null ? void 0 : options.type) || "info" });
  }
};
var ToastContainer = (props) => {
  const { css } = useClasses63(null);
  return /* @__PURE__ */ jsx108(
    ToastContainerBase,
    __spreadValues({
      autoClose: 2e3,
      className: css.toast,
      closeOnClick: true,
      draggable: true,
      hideProgressBar: true,
      icon: ({ type }) => {
        var _a, _b;
        return /* @__PURE__ */ jsx108(Icon, { color: colors.custom.white, name: (_b = (_a = STATUSES[type]) == null ? void 0 : _a.icon) != null ? _b : "Error" });
      },
      limit: 3,
      pauseOnFocusLoss: false,
      position: "bottom-left",
      newestOnTop: true
    }, props)
  );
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
var useClasses63 = makeClasses({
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

export {
  Comp,
  makeBorders,
  makeBorderRadiuses,
  makeMargins,
  makePadding,
  makeClasses,
  colors,
  getChipColors,
  getContrastText,
  useDeepEffect,
  useDeepMemo,
  useElementResize,
  useForceUpdate,
  useLazyLoad,
  copyToClipboard,
  initMobx,
  getMobx,
  usePaginatedList,
  makeQueue,
  useDragScroll,
  asyncAction,
  attachTouchedTracker,
  clearTouched,
  derefMobx,
  makeTouchedProp,
  triggerAllTouched,
  validateProp,
  toast,
  Toaster,
  ToastContainer,
  ActivityModal,
  ActivityOperationCard,
  Button,
  ButtonWithInset,
  ColorPicker,
  IconButton,
  IconPicker,
  MenuButton,
  MultiActionButton,
  deselectAll,
  DeselectAllButton,
  selectAllInView,
  SelectAllButton,
  selectAllInQuery,
  SelectAllInQueryButton,
  SelectionButtons,
  SortMenu,
  SortRow,
  AreaChart,
  DASHBOARD_HOVER_ONLY_CLASS,
  DashboardCard,
  DASHBOARD_DRAG_HANDLE_CLASS,
  DashboardEditingContext,
  DashboardGrid,
  TaskQueueRow,
  TaskQueue,
  createAutoCompleteOptions,
  AutoComplete,
  ChipInput,
  DateInput,
  DateRange,
  DENSE_INPUT_PADDING,
  DEFAULT_INPUT_HEADER_PROPS,
  Input,
  Dropdown,
  LabelColumnsContext,
  LabelColumns,
  Field,
  FilterHeader,
  FilterMenu,
  LogOpsInput,
  MULTI_INPUT_ROW_HEIGHT,
  MultiInputRow,
  MultiInputListRow,
  MultiInputList,
  MultiInput,
  NumInput,
  NumRange,
  PickerField,
  RangeWrapper,
  Slider,
  TimeInput,
  Kanban,
  KanbanCard,
  KANBAN_PRIORITY_META,
  KanbanCardEditor,
  KanbanColumn,
  DetailRows,
  List2 as List,
  ListItem,
  SortableHandle,
  SortableList,
  Icon,
  ConfirmModal,
  ModalGroupContext,
  Modal,
  ProgressBar,
  ProgressCircle,
  DataGrid,
  dataGridCellClasses,
  getDataGridCellLayout,
  clampDataGridColumnWidth,
  compareDataGridValues,
  getDataGridColumnValue,
  getDataGridValueText,
  DataGridHeader,
  DataGridRow,
  Pagination,
  Table,
  CenteredText,
  DateDetail,
  Detail,
  Link,
  PRESETS,
  Text,
  getTextTruncation,
  TruncatedText,
  Accordion,
  AccordionGroup,
  useAccordionGroup,
  useAccordionGroupSection,
  UNCHECKED_TOGGLE_COLOR,
  Checkbox,
  Radio2 as Radio,
  InfoTooltip,
  Tooltip,
  TooltipWrapper,
  Card,
  CardBase,
  CardGrid,
  Chip2 as Chip,
  ConditionalWrap,
  ContextMenuSubItem,
  ContextMenuItem,
  ContextMenu,
  DisabledOverlay,
  Divider,
  DropOverlay,
  HeaderWrapper,
  HeaderContent,
  LoadingOverlay,
  Pill,
  ServerStatusSync,
  SideScroller,
  TabContainer,
  UniformList,
  View,
  usePortalContainer,
  makeTheme,
  MuiProvider
};
//# sourceMappingURL=chunk-T7XMIPQ7.mjs.map