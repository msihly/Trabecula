import { ReactNode, useEffect, useState } from "react";
import { Comp, KanbanColumn, SortableList, SortableListMove } from "trabecula/components";
import { CssColor } from "trabecula/utils/client";
import { KanbanPriority } from "trabecula/utils/common";

const COLUMN_DRAG_TYPE = "trabecula/kanban-column";

const MIN_COLUMN_WIDTH = 192;

export interface KanbanBoardCard {
  /** More of the card's content below its notes, such as the items it links. */
  extra?: ReactNode;
  id: string;
  labelIds: string[];
  notes?: string;
  priority?: KanbanPriority;
  title: string;
}

export interface KanbanBoardColumn {
  cards: KanbanBoardCard[];
  color?: CssColor | null;
  id: string;
  title: string;
  width?: number;
}

export interface KanbanLabel {
  color: CssColor | null;
  id: string;
  label: string;
}

export interface KanbanProps {
  columns: KanbanBoardColumn[];
  labels: KanbanLabel[];
  onAddCard: (columnId: string) => void;
  onChangeColumnColor?: (columnId: string, color: CssColor | null) => void;
  /** Called when a card moves within or between columns, with their IDs as the lists it left and joined. */
  onMoveCard: (move: SortableListMove) => void;
  onMoveColumn: (move: SortableListMove) => void;
  onOpenCard: (cardId: string) => void;
  onRemoveColumn: (columnId: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
  onResizeColumn?: (columnId: string, width: number | null) => void;
  onSortColumnByPriority?: (columnId: string) => void;
}

interface ColumnResize {
  id: string;
  startClientX: number;
  startWidth: number;
}

export const Kanban = Comp(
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
    onSortColumnByPriority,
  }: KanbanProps) => {
    const [columnResize, setColumnResize] = useState<ColumnResize>(null);
    const [resizeWidth, setResizeWidth] = useState<number>(null);

    const labelsById = new Map(labels.map((label) => [label.id, label]));

    useEffect(() => {
      if (!columnResize) return;

      const bodyCursor = document.body.style.cursor;
      const bodyUserSelect = document.body.style.userSelect;
      let width: number = null;

      const handlePointerMove = (event: PointerEvent) => {
        width = Math.max(
          MIN_COLUMN_WIDTH,
          Math.round(columnResize.startWidth + event.clientX - columnResize.startClientX),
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

    const handleResizeReset = (columnId: string) => onResizeColumn(columnId, null);

    const handleResizeStart = (id: string, startWidth: number, startClientX: number) => {
      if (startWidth) setColumnResize({ id, startClientX, startWidth });
    };

    return (
      <SortableList
        row
        hasHandles
        dragType={COLUMN_DRAG_TYPE}
        items={columns.map((column) => {
          const width =
            column.id === columnResize?.id && resizeWidth !== null ? resizeWidth : column.width;

          return {
            flex: width ? "none" : "1 1 0",
            id: column.id,
            node: (
              <KanbanColumn
                column={column}
                labelsById={labelsById}
                width={width}
                onAddCard={onAddCard}
                onChangeColor={onChangeColumnColor}
                onMoveCard={onMoveCard}
                onOpenCard={onOpenCard}
                onRemove={onRemoveColumn}
                onRename={onRenameColumn}
                onResizeReset={onResizeColumn ? handleResizeReset : undefined}
                onResizeStart={onResizeColumn ? handleResizeStart : undefined}
                onSortByPriority={onSortColumnByPriority}
              />
            ),
          };
        })}
        noItemsText="No columns"
        onMove={onMoveColumn}
        flex={1}
        minHeight={0}
        overflow="auto hidden"
        padding={{ all: "0.5rem" }}
        spacing="0.5rem"
      />
    );
  },
);
