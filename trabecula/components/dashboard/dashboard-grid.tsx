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

/** The class of a dashboard card's header, which the grid drags the card by while editing. */
export const DASHBOARD_DRAG_HANDLE_CLASS = "dashboard-drag-handle";

/** Whether the dashboard's cards are being arranged, which shows their drag handles and Remove buttons. */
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

/**
 * Cards in a grid with a saved layout for each width breakpoint, where the cards below a gap move up to fill it.
 * While editing, cards drag by their headers and resize by their corners.
 */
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

    // A hidden dashboard measures 0 wide, which would switch it to the narrowest breakpoint's layout, so the grid keeps the width it was last shown at.
    if (mounted && width > 0 && width !== shownWidth) setShownWidth(width);

    const handleLayoutChange = (_: Layout, allLayouts: DashboardLayouts) =>
      onLayoutsChange(allLayouts);

    return (
      // A block rather than a flex column, as the grid's height comes from its style alone, its cards being absolutely placed, which a flex column could shrink.
      <View ref={containerRef} flex={1} minHeight={0} overflow="hidden auto">
        {shownWidth > 0 && (
          <DashboardEditingContext.Provider value={isEditing}>
            <Responsive
              breakpoints={breakpoints}
              cols={cols}
              // A header's buttons never start a drag, so a click that moves slightly still clicks.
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

/** The saved layout without cards no longer shown, with each missing card below the rest at its default size. */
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

/** Cards placed left to right in rows of the columns, each row starting below the tallest card of the row above. */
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

/** A card's minimum size narrowed to the columns, or nothing for a card without one. */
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

/**
 * Every saved layout with a place for each card, and a layout for the widest breakpoint, flowing the cards in order when it has none saved.
 * The grid generates a missing breakpoint's layout only from that breakpoint or a wider one, so the widest always having one keeps cards at their sizes at any width.
 */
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

// The grid library's item classes, in its stylesheet's order, with its placeholder and resize handle colored for the dark theme.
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
