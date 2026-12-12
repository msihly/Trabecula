import { FocusEvent, KeyboardEvent, useState } from "react";
import {
  Card,
  Chip,
  Comp,
  ConfirmModal,
  Icon,
  IconButton,
  Input,
  KanbanBoardColumn,
  KanbanCard,
  KanbanLabel,
  SortableHandle,
  SortableList,
  SortableListMove,
  Text,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { Fmt, getCountLabel } from "trabecula/utils/common";

const CARD_DRAG_TYPE = "trabecula/kanban-card";

export interface KanbanColumnProps {
  column: KanbanBoardColumn;
  labelsById: Map<string, KanbanLabel>;
  onAddCard: (columnId: string) => void;
  onMoveCard: (move: SortableListMove) => void;
  onOpenCard: (cardId: string) => void;
  onRemove: (columnId: string) => void;
  onRename: (columnId: string, title: string) => void;
}

/** A column's cards under its title, which drags the column, with its card count, Add Card, Rename, and Remove. */
export const KanbanColumn = Comp(
  ({
    column,
    labelsById,
    onAddCard,
    onMoveCard,
    onOpenCard,
    onRemove,
    onRename,
  }: KanbanColumnProps) => {
    const [draftTitle, setDraftTitle] = useState<string>(null);
    const [isConfirmRemoveOpen, setIsConfirmRemoveOpen] = useState(false);

    const cardCount = column.cards.length;

    const confirmRemove = async () => {
      onRemove(column.id);
      return true;
    };

    const handleAddCard = () => onAddCard(column.id);

    const handleRemove = () => {
      if (cardCount > 0) setIsConfirmRemoveOpen(true);
      else onRemove(column.id);
    };

    /** Renaming ends when the title loses focus, which Enter also does, keeping the trimmed title unless it's blank. */
    const handleRenameBlur = (event: FocusEvent<HTMLInputElement>) => {
      const title = event.target.value.trim();

      if (title && title !== column.title) onRename(column.id, title);

      setDraftTitle(null);
    };

    /** Key presses reach the input's wrapper, so Enter blurs the input itself. */
    const handleRenameKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") (event.target as HTMLInputElement).blur();
    };

    const handleStartRename = () => setDraftTitle(column.title);

    return (
      <Card
        flex={1}
        minHeight={0}
        width="18rem"
        overflow="hidden"
        padding={{ all: 0 }}
        headerProps={{ flex: "none", minHeight: 40, padding: { all: "0 0.3rem" } }}
        header={
          draftTitle !== null ? (
            <Input
              value={draftTitle}
              setValue={setDraftTitle}
              onBlur={handleRenameBlur}
              onKeyDown={handleRenameKeyDown}
              autoFocus
              dense
            />
          ) : (
            <View row flex={1} align="center" minWidth={0}>
              <SortableHandle row flex={1} align="center" minWidth={0} spacing="0.3rem">
                <Icon name="DragIndicator" color={colors.custom.lightGrey} />

                <Text flex={1} minWidth={0}>
                  {column.title}
                </Text>

                <Chip label={Fmt.commas(cardCount)} width="3rem" />
              </SortableHandle>

              <IconButton name="Add" tooltip="Add Card" onClick={handleAddCard} />

              <IconButton name="Edit" tooltip="Rename" onClick={handleStartRename} />

              <IconButton name="Delete" tooltip="Remove" onClick={handleRemove} />
            </View>
          )
        }
      >
        <SortableList
          dragType={CARD_DRAG_TYPE}
          listId={column.id}
          items={column.cards.map((card) => ({
            id: card.id,
            node: <KanbanCard card={card} labelsById={labelsById} onOpen={onOpenCard} />,
          }))}
          onMove={onMoveCard}
          flex={1}
          minHeight={0}
          overflow="hidden auto"
          // The list pads itself, so the line marking a drop before its first card isn't clipped by its scrolling.
          padding={{ all: "0.3rem" }}
          spacing="0.3rem"
        />

        {isConfirmRemoveOpen && (
          <ConfirmModal
            headerText="Remove Column"
            subText={`Remove ${column.title} and its ${getCountLabel(cardCount, "card")}?`}
            confirmText="Remove"
            onConfirm={confirmRemove}
            setVisible={setIsConfirmRemoveOpen}
          />
        )}
      </Card>
    );
  },
);
