import { MouseEvent } from "react";
import {
  Card,
  Chip,
  Comp,
  Icon,
  KANBAN_PRIORITY_META,
  KanbanBoardCard,
  KanbanLabel,
  Text,
  TooltipWrapper,
  View,
} from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

export interface KanbanCardProps {
  card: KanbanBoardCard;
  labelsById: Map<string, KanbanLabel>;
  onOpen: (cardId: string) => void;
}

export const KanbanCard = Comp(({ card, labelsById, onOpen }: KanbanCardProps) => {
  const { css } = useClasses(null);

  const labels = card.labelIds.map((id) => labelsById.get(id)).filter(Boolean);
  const priority = card.priority ? KANBAN_PRIORITY_META[card.priority] : null;

  const handleClick = () => onOpen(card.id);

  const handleExtraClick = (event: MouseEvent) => event.stopPropagation();

  return (
    <Card
      onClick={handleClick}
      cursor="pointer"
      padding={{ all: "0.4rem" }}
      spacing="0.3rem"
      bgColor={colors.foregroundCard}
    >
      {labels.length > 0 && (
        <View row wrap="wrap" className={css.labels}>
          {labels.map((label) => (
            <Chip key={label.id} label={label.label} bgColor={label.color ?? undefined} />
          ))}
        </View>
      )}

      <View row align="center" spacing="0.3rem">
        {priority && (
          <TooltipWrapper tooltip={priority.label}>
            <Icon name={priority.icon} color={priority.color} size="1.2em" />
          </TooltipWrapper>
        )}

        <Text minWidth={0} overflowWrap="anywhere" whiteSpace="normal">
          {card.title}
        </Text>
      </View>

      {card.notes && (
        <Text preset="sub-text" whiteSpace="pre-wrap" className={css.notes}>
          {card.notes}
        </Text>
      )}

      {card.extra && <View onClick={handleExtraClick}>{card.extra}</View>}
    </Card>
  );
});

const useClasses = makeClasses({
  labels: {
    gap: "0.2rem",
  },
  notes: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 3,
    overflow: "hidden",
  },
});
