import { createContext, ReactNode, useState } from "react";
import {
  bottom,
  DEFAULT_BREAKPOINTS,
  DEFAULT_COLS,
  Layout,
  LayoutItem,
  Responsive,
  ResponsiveLayouts,
  useContainerWidth,
} from "react-grid-layout";
import { Comp, View } from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

export const DASHBOARD_DRAG_HANDLE_CLASS = "dashboard-drag-handle";

export const DashboardEditingContext = createContext(false);

export type DashboardLayouts = ResponsiveLayouts;

export interface DashboardGridSize {
  h: number;
  w: number;
}

export interface DashboardGridItem {
  /** The card's size in grid units wherever a breakpoint's layout lacks it, such as a card just added, narrowed to the breakpoint's columns. */
  defaultSize: DashboardGridSize;
  id: string;
  minSize?: DashboardGridSize;
  node: ReactNode;
}

export interface DashboardGridProps {
  /** Each breakpoint's minimum width in pixels. Each breakpoint has a layout of its own. */
  breakpoints?: Record<string, number>;
  /** Each breakpoint's column count. */
  cols?: Record<string, number>;
  /** Turns on dragging cards by their headers and resizing them by their corners. */
  isEditing: boolean;
  items: DashboardGridItem[];
  /** Each breakpoint's saved layout. A breakpoint without one is generated from the nearest wider one when first shown. */
  layouts: DashboardLayouts;
  /** Called with every breakpoint's layout once cards move or resize, or the grid switches to a breakpoint whose layout it generates. */
  onLayoutsChange: (layouts: DashboardLayouts) => void;
  /** A grid row's height in pixels. */
  rowHeight?: number;
}

export const DashboardGrid = Comp(
  ({
    breakpoints = DEFAULT_BREAKPOINTS,
    cols = DEFAULT_COLS,
    isEditing,
    items,
    layouts,
    onLayoutsChange,
    rowHeight = 40,
  }: DashboardGridProps) => {
    const { containerRef, mounted, width } = useContainerWidth({ measureBeforeMount: true });

    const { css } = useClasses({ isEditing });

    const [shownWidth, setShownWidth] = useState(0);

    if (mounted && width > 0 && width !== shownWidth) setShownWidth(width);

    const handleLayoutChange = (_: Layout, allLayouts: DashboardLayouts) =>
      onLayoutsChange(allLayouts);

    return (
      <View ref={containerRef} flex={1} minHeight={0} overflow="hidden auto">
        {shownWidth > 0 && (
          <DashboardEditingContext.Provider value={isEditing}>
            <Responsive
              breakpoints={breakpoints}
              cols={cols}
              dragConfig={{
                cancel: "button",
                enabled: isEditing,
                enableUserSelectHack: false,
                handle: `.${DASHBOARD_DRAG_HANDLE_CLASS}`,
              }}
              layouts={placeItems(layouts, items, breakpoints, cols)}
              onLayoutChange={handleLayoutChange}
              resizeConfig={{ enabled: isEditing, enableUserSelectHack: false }}
              rowHeight={rowHeight}
              width={shownWidth}
              className={css.grid}
            >
              {items.map((item) => (
                <View key={item.id} column overflow="hidden">
                  {item.node}
                </View>
              ))}
            </Responsive>
          </DashboardEditingContext.Provider>
        )}
      </View>
    );
  },
);

const fillLayout = (layout: Layout, items: DashboardGridItem[], colCount: number) => {
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const filled: LayoutItem[] = layout
    .filter((layoutItem) => itemsById.has(layoutItem.i))
    .map((layoutItem) => ({
      ...layoutItem,
      ...getMinSize(itemsById.get(layoutItem.i), colCount),
    }));
  const placedIds = new Set(filled.map((layoutItem) => layoutItem.i));

  for (const item of items) {
    if (!placedIds.has(item.id)) filled.push(makeLayoutItem(item, colCount, 0, bottom(filled)));
  }

  return filled;
};

const flowLayout = (items: DashboardGridItem[], colCount: number) => {
  const layout: LayoutItem[] = [];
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

const getMinSize = (item: DashboardGridItem, colCount: number) =>
  item.minSize ? { minH: item.minSize.h, minW: Math.min(item.minSize.w, colCount) } : {};

const makeLayoutItem = (
  item: DashboardGridItem,
  colCount: number,
  x: number,
  y: number,
): LayoutItem => ({
  ...getMinSize(item, colCount),
  h: item.defaultSize.h,
  i: item.id,
  w: Math.min(item.defaultSize.w, colCount),
  x,
  y,
});

const placeItems = (
  layouts: DashboardLayouts,
  items: DashboardGridItem[],
  breakpoints: Record<string, number>,
  cols: Record<string, number>,
): DashboardLayouts => {
  const placed: DashboardLayouts = Object.fromEntries(
    Object.keys(layouts)
      .filter((breakpoint) => breakpoint in cols && layouts[breakpoint])
      .map((breakpoint) => [breakpoint, fillLayout(layouts[breakpoint], items, cols[breakpoint])]),
  );
  const widest = Object.keys(breakpoints).reduce((widestSoFar, breakpoint) =>
    breakpoints[breakpoint] > breakpoints[widestSoFar] ? breakpoint : widestSoFar,
  );

  if (!placed[widest]) placed[widest] = flowLayout(items, cols[widest]);

  return placed;
};

interface ClassesProps extends Pick<DashboardGridProps, "isEditing"> {}

const useClasses = makeClasses((props: ClassesProps) => ({
  grid: {
    position: "relative",
    transition: "height 200ms ease",
    userSelect: props.isEditing ? "none" : undefined,
    "& .react-grid-item": {
      transition: "all 200ms ease",
      transitionProperty: "left, top, width, height",
    },
    "& .react-grid-item.cssTransforms": {
      transitionProperty: "transform, width, height",
    },
    "& .react-grid-item.resizing": {
      transition: "none",
      zIndex: 1,
      willChange: "width, height",
    },
    "& .react-grid-item.react-draggable-dragging": {
      transition: "none",
      zIndex: 3,
      willChange: "transform",
    },
    "& .react-grid-item.react-grid-placeholder": {
      background: colors.custom.blue,
      borderRadius: "0.5rem",
      opacity: 0.2,
      transitionDuration: "100ms",
      zIndex: 2,
      userSelect: "none",
    },
    "& .react-grid-item.react-grid-placeholder.placeholder-resizing": {
      transition: "none",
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
        borderBottom: `2px solid ${colors.custom.lightGrey}`,
      },
    },
    "& .react-resizable-hide > .react-resizable-handle": {
      display: "none",
    },
  },
}));
