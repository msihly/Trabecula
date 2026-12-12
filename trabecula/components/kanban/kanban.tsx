import { ReactNode } from "react";
import { Comp, KanbanColumn, SortableList, SortableListMove } from "trabecula/components";
import { CssColor } from "trabecula/utils/client";

const COLUMN_DRAG_TYPE = "trabecula/kanban-column";

export interface KanbanBoardCard {
  /** More of the card's content below its notes, such as the items it links. */
  extra?: ReactNode;
  id: string;
  labelIds: string[];
  notes?: string;
  title: string;
}

export interface KanbanBoardColumn {
  cards: KanbanBoardCard[];
  id: string;
  title: string;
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
  /** Called when a card moves within or between columns, with their IDs as the lists it left and joined. */
  onMoveCard: (move: SortableListMove) => void;
  onMoveColumn: (move: SortableListMove) => void;
  onOpenCard: (cardId: string) => void;
  onRemoveColumn: (columnId: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
}

/** Columns of cards side by side, scrolling sideways when they don't fit. Cards drag within and between columns, and columns reorder by dragging their titles. */
export const Kanban = Comp(
  ({
    columns,
    labels,
    onAddCard,
    onMoveCard,
    onMoveColumn,
    onOpenCard,
    onRemoveColumn,
    onRenameColumn,
  }: KanbanProps) => {
    const labelsById = new Map(labels.map((label) => [label.id, label]));

    return (
      <SortableList
        row
        hasHandles
        dragType={COLUMN_DRAG_TYPE}
        items={columns.map((column) => ({
          id: column.id,
          node: (
            <KanbanColumn
              column={column}
              labelsById={labelsById}
              onAddCard={onAddCard}
              onMoveCard={onMoveCard}
              onOpenCard={onOpenCard}
              onRemove={onRemoveColumn}
              onRename={onRenameColumn}
            />
          ),
        }))}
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
