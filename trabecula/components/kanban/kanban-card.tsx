import { MouseEvent } from "react";
import { Card, Chip, Comp, KanbanBoardCard, KanbanLabel, Text, View } from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

export interface KanbanCardProps {
  card: KanbanBoardCard;
  labelsById: Map<string, KanbanLabel>;
  onOpen: (cardId: string) => void;
}

/** A card's labels, title, and the start of its notes, opening the card when clicked. */
export const KanbanCard = Comp(({ card, labelsById, onOpen }: KanbanCardProps) => {
  const { css } = useClasses(null);

  const labels = card.labelIds.map((id) => labelsById.get(id)).filter(Boolean);

  const handleClick = () => onOpen(card.id);

  /** The extra content's own controls, such as links to items, act without also opening the card. */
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

      <Text overflowWrap="anywhere" whiteSpace="normal">
        {card.title}
      </Text>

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
  // Long notes show their first lines, and the card's editor shows the rest.
  notes: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 3,
    overflow: "hidden",
  },
});
