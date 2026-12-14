import { ListItem } from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { ContextMenuProps } from "./context-menu.types";

export const ContextMenuSubItem = ({
  onClose,
  subItem,
}: {
  onClose: () => void;
  subItem: ContextMenuProps["menuItems"][number]["subItems"][number];
}) => {
  const color = subItem.color || colors.custom.lightGrey;

  const handleClick = () => {
    subItem.onClick();
    onClose();
  };

  return (
    <ListItem
      text={subItem.label}
      icon={subItem.icon}
      iconProps={{ color, ...(subItem.iconProps ?? {}) }}
      color={color}
      onClick={handleClick}
    />
  );
};
