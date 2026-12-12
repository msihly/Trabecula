import { DragEvent, ReactNode, useRef, useState } from "react";
import { CenteredText, Comp, View, ViewProps } from "trabecula/components";
import { colors, CSS, makeClasses } from "trabecula/utils/client";

/** Matches the element an item drags from in a list with handles. */
const HANDLE_SELECTOR = "[data-sortable-handle]";

interface DragData {
  id: string;
  listId: string;
}

export interface SortableListItem {
  id: string;
  node: ReactNode;
}

export interface SortableListMove {
  fromListId: string;
  id: string;
  toIndex: number;
  toListId: string;
}

export interface SortableListProps extends Omit<
  ViewProps,
  "children" | "onDragLeave" | "onDragOver" | "onDrop"
> {
  /** The drag data type, shared by lists that exchange items. Browsers lowercase drag types, so it's lowercase. */
  dragType: string;
  /** Items drag only from a `SortableHandle` inside them, leaving the rest of each item to its inputs and text. */
  hasHandles?: boolean;
  isDisabled?: boolean;
  items: SortableListItem[];
  /** Where moves say an item came from or went, distinct among lists sharing a drag type. */
  listId?: string;
  noItemsText?: string;
  onMove: (move: SortableListMove) => void;
}

/**
 * Items reordered by dragging, and moved between lists sharing a drag type, with a line marking where a dragged item lands. A row places drops by horizontal position.
 * Lists nest, as a board's columns hold lists of cards, since each list takes only its own drag type and an item's drag stays in its innermost list.
 */
export const SortableList = Comp(
  ({
    className,
    dragType,
    hasHandles = false,
    isDisabled = false,
    items,
    listId = "",
    noItemsText,
    onMove,
    row = false,
    ...viewProps
  }: SortableListProps) => {
    const { css, cx } = useClasses({ row });

    const [dropIndex, setDropIndex] = useState<number>(null);

    const listRef = useRef<HTMLDivElement>(null);

    const isEmptyTarget = dropIndex !== null && items.length === 0;

    /** Where a drop lands: before the first item whose middle is past the pointer, or after the last. */
    const getDropIndex = (event: DragEvent) => {
      const elements = [...listRef.current.querySelectorAll(":scope > [data-sortable-id]")];
      const index = elements.findIndex((element) => {
        const rect = element.getBoundingClientRect();
        return row
          ? event.clientX < rect.left + rect.width / 2
          : event.clientY < rect.top + rect.height / 2;
      });

      return index < 0 ? elements.length : index;
    };

    const getIsListDrag = (event: DragEvent) =>
      !isDisabled && event.dataTransfer.types.includes(dragType);

    const handleDragLeave = (event: DragEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropIndex(null);
    };

    const handleDragOver = (event: DragEvent) => {
      if (!getIsListDrag(event)) return;

      event.preventDefault();
      event.stopPropagation();
      event.dataTransfer.dropEffect = "move";

      setDropIndex(getDropIndex(event));
    };

    const handleDragStart = (event: DragEvent<HTMLElement>, id: string) => {
      // Lists with handles leave drags from elsewhere in an item, such as selected text, to the browser.
      if (hasHandles && !(event.target as Element).closest(HANDLE_SELECTOR)) return;

      event.stopPropagation();

      if (isDisabled) event.preventDefault();
      else {
        const rect = event.currentTarget.getBoundingClientRect();
        const data: DragData = { id, listId };

        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData(dragType, JSON.stringify(data));
        // A handle drags its whole item.
        event.dataTransfer.setDragImage(
          event.currentTarget,
          event.clientX - rect.left,
          event.clientY - rect.top,
        );
      }
    };

    const handleDrop = (event: DragEvent) => {
      if (!getIsListDrag(event)) return;

      event.preventDefault();
      event.stopPropagation();

      const { id, listId: fromListId }: DragData = JSON.parse(event.dataTransfer.getData(dragType));
      const index = getDropIndex(event);
      const fromIndex = fromListId === listId ? items.findIndex((item) => item.id === id) : -1;
      // An item moving later in its own list leaves its place first, so the places after it shift back by one.
      const toIndex = fromIndex >= 0 && fromIndex < index ? index - 1 : index;

      setDropIndex(null);

      if (toIndex !== fromIndex) onMove({ fromListId, id, toIndex, toListId: listId });
    };

    return (
      <View
        {...viewProps}
        ref={listRef}
        row={row}
        column={!row}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cx(isEmptyTarget && css.emptyTarget, className)}
      >
        {items.length === 0 && noItemsText ? (
          <CenteredText text={noItemsText} />
        ) : (
          items.map((item, index) => (
            <View
              key={item.id}
              draggable={!hasHandles && !isDisabled}
              onDragStart={(event) => handleDragStart(event, item.id)}
              className={cx(
                css.item,
                dropIndex === index && css.dropBefore,
                dropIndex === items.length && index === items.length - 1 && css.dropAfter,
              )}
              data-sortable-id={item.id}
            >
              {item.node}
            </View>
          ))
        )}
      </View>
    );
  },
);

export interface SortableHandleProps extends ViewProps {}

/** The part of an item that drags it, in a list with handles. */
export const SortableHandle = Comp(({ className, ...props }: SortableHandleProps, ref) => {
  const { css, cx } = useHandleClasses(null);

  return (
    <View
      {...props}
      ref={ref}
      draggable
      className={cx(css.handle, className)}
      data-sortable-handle
    />
  );
});

interface ClassesProps extends Pick<SortableListProps, "row"> {}

const useClasses = makeClasses((props: ClassesProps) => {
  const line: CSS = {
    content: '""',
    position: "absolute",
    ...(props.row ? { bottom: 0, top: 0, width: 2 } : { height: 2, left: 0, right: 0 }),
    backgroundColor: colors.custom.blue,
    borderRadius: 1,
    pointerEvents: "none",
  };

  return {
    // The line sits in the gap after the last item, or before an item, so the items never shift while dragging.
    dropAfter: {
      "&::after": { ...line, [props.row ? "right" : "bottom"]: -3 },
    },
    dropBefore: {
      "&::before": { ...line, [props.row ? "left" : "top"]: -3 },
    },
    emptyTarget: {
      outline: `2px dashed ${colors.custom.blue}`,
      outlineOffset: -2,
    },
    // Items fill the list's cross axis, so a row's items, such as a board's columns, take its full height.
    item: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      flex: "none",
    },
  };
});

const useHandleClasses = makeClasses({
  handle: {
    cursor: "grab",
  },
});
