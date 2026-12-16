import { FocusEvent, KeyboardEvent, PointerEvent, useState } from "react";
import {
  Card,
  Chip,
  ColorPicker,
  Comp,
  ConfirmModal,
  IconButton,
  Input,
  KanbanBoardColumn,
  KanbanCard,
  KanbanLabel,
  ListItem,
  MenuButton,
  MenuButtonProps,
  SortableHandle,
  SortableList,
  SortableListMove,
  Text,
  View,
} from "trabecula/components";
import { colors, CssColor, getContrastText, makeClasses } from "trabecula/utils/client";
import { Fmt, getCountLabel } from "trabecula/utils/common";

const CARD_DRAG_TYPE = "trabecula/kanban-card";

export interface KanbanColumnProps {
  column: KanbanBoardColumn;
  labelsById: Map<string, KanbanLabel>;
  onAddCard: (columnId: string) => void;
  onChangeColor?: (columnId: string, color: CssColor | null) => void;
  onMoveCard: (move: SortableListMove) => void;
  onOpenCard: (cardId: string) => void;
  onRemove: (columnId: string) => void;
  onRename: (columnId: string, title: string) => void;
  onResizeReset?: (columnId: string) => void;
  onResizeStart?: (columnId: string, startWidth: number, startClientX: number) => void;
  onSortByPriority?: (columnId: string) => void;
  width?: number;
}

export const KanbanColumn = Comp(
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
    width,
  }: KanbanColumnProps) => {
    const { css } = useClasses(null);

    const [draftTitle, setDraftTitle] = useState<string>(null);
    const [isColorOpen, setIsColorOpen] = useState(false);
    const [isConfirmRemoveOpen, setIsConfirmRemoveOpen] = useState(false);

    const cardCount = column.cards.length;
    const textColor = column.color ? getContrastText(column.color) : undefined;

    const confirmRemove = async () => {
      onRemove(column.id);
      return true;
    };

    const handleAddCard = () => onAddCard(column.id);

    const handleColorChange = (color: CssColor | null) => onChangeColor(column.id, color);

    const handleOpenColor = (onClose: () => void) => {
      onClose();
      setIsColorOpen(true);
    };

    const handleRemove = (onClose: () => void) => {
      onClose();

      if (cardCount > 0) setIsConfirmRemoveOpen(true);
      else onRemove(column.id);
    };

    const handleRenameBlur = (event: FocusEvent<HTMLInputElement>) => {
      const title = event.target.value.trim();

      if (title && title !== column.title) onRename(column.id, title);

      setDraftTitle(null);
    };

    const handleRenameKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") (event.target as HTMLInputElement).blur();
    };

    const handleResizeReset = () => onResizeReset(column.id);

    const handleResizeStart = (event: PointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      onResizeStart(column.id, event.currentTarget.parentElement?.offsetWidth ?? 0, event.clientX);
    };

    const handleSortByPriority = (onClose: () => void) => {
      onClose();
      onSortByPriority(column.id);
    };

    const handleStartRename = (onClose: () => void) => {
      onClose();
      setDraftTitle(column.title);
    };

    const renderColorAnchor: MenuButtonProps["button"] = (_onOpen, setAnchorRef) => (
      <View ref={setAnchorRef} />
    );

    return (
      <>
        <Card
          flex={1}
          minHeight={0}
          minWidth={width ? undefined : "16rem"}
          width={width ? `${width}px` : "100%"}
          overflow="hidden"
          padding={{ all: 0 }}
          headerProps={{
            ...(column.color ? { bgColor: column.color } : {}),
            flex: "none",
            minHeight: 40,
            padding: { all: "0 0.3rem" },
          }}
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
                <SortableHandle
                  row
                  flex={1}
                  align="center"
                  minWidth={0}
                  spacing="0.3rem"
                  padding={{ left: "0.3rem" }}
                >
                  <Text color={textColor} flex={1} minWidth={0}>
                    {column.title}
                  </Text>

                  <Chip label={Fmt.commas(cardCount)} width="3rem" />
                </SortableHandle>

                <IconButton
                  name="Add"
                  tooltip="Add Card"
                  color={textColor}
                  onClick={handleAddCard}
                />

                <MenuButton tooltip="More Actions" color={textColor} keepMounted={false}>
                  {(onClose) => [
                    <ListItem
                      key="rename"
                      text="Rename"
                      icon="Edit"
                      onClick={() => handleStartRename(onClose)}
                    />,
                    onChangeColor && (
                      <ListItem
                        key="color"
                        text="Color"
                        icon="Palette"
                        onClick={() => handleOpenColor(onClose)}
                      />
                    ),
                    onSortByPriority && (
                      <ListItem
                        key="sort"
                        text="Sort by Priority"
                        icon="Sort"
                        onClick={() => handleSortByPriority(onClose)}
                      />
                    ),
                    <ListItem
                      key="remove"
                      text="Remove"
                      icon="Delete"
                      color={colors.custom.red}
                      iconProps={{ color: colors.custom.red }}
                      onClick={() => handleRemove(onClose)}
                    />,
                  ]}
                </MenuButton>

                {onChangeColor && (
                  <ColorPicker
                    value={column.color ?? null}
                    setValue={handleColorChange}
                    swatches={colors.swatches}
                    menuProps={{
                      button: renderColorAnchor,
                      isOpen: isColorOpen,
                      setIsOpen: setIsColorOpen,
                    }}
                  />
                )}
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

        {onResizeStart && (
          <View
            className={css.resizeHandle}
            cursor="col-resize"
            position="absolute"
            onDoubleClick={handleResizeReset}
            onPointerDown={handleResizeStart}
          />
        )}
      </>
    );
  },
);

const useClasses = makeClasses({
  resizeHandle: {
    bottom: 0,
    right: "-0.45rem",
    top: 0,
    width: "0.4rem",
    "&:hover": {
      background: colors.custom.blue,
    },
  },
});
