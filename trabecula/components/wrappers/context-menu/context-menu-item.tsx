import { ListItem, View } from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";
import { ContextMenuProps } from "./context-menu.types";
import { ContextMenuSubItem } from "./context-menu-sub-item";

export const ContextMenuItem = ({
  item,
  onClose,
}: {
  item: ContextMenuProps["menuItems"][number];
  onClose: () => void;
}) => {
  const { css } = useClasses(null);

  const color = item.color || colors.custom.lightGrey;

  const handleClick = item.onClick
    ? () => {
        item.onClick();
        onClose();
      }
    : undefined;

  return (
    <ListItem
      text={item.label}
      icon={item.icon}
      iconProps={{ color, ...(item.iconProps ?? {}) }}
      color={color}
      iconEnd={item.subItems?.length ? "ChevronRight" : null}
      onClick={handleClick}
      className={css.item}
    >
      {item.subItems?.length ? (
        <View column>
          {item.subItems.map((subItem) => (
            <ContextMenuSubItem key={subItem.label} subItem={subItem} onClose={onClose} />
          ))}
        </View>
      ) : null}
    </ListItem>
  );
};

const useClasses = makeClasses({
  item: {
    padding: "0.35rem 1rem 0.35rem 0.7rem",
  },
});
