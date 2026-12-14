import { useState } from "react";
import { Menu } from "@mui/material";
import { Divider, View } from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";
import { ContextMenuProps } from "./context-menu.types";
import { ContextMenuItem } from "./context-menu-item";

export const ContextMenu = ({ children, disabled, id, menuItems, ...props }: ContextMenuProps) => {
  const { css } = useClasses(null);

  const [mouseX, setMouseX] = useState(null);
  const [mouseY, setMouseY] = useState(null);

  const handleContext = (event) => {
    event.preventDefault();

    if (disabled) return;

    setMouseX(event.clientX - 2);
    setMouseY(event.clientY - 4);
  };

  const handleClose = () => {
    setMouseX(null);
    setMouseY(null);
  };

  return (
    <View {...props} id={id} onContextMenu={handleContext}>
      {children}

      <Menu
        open={mouseY !== null}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={
          mouseX !== null && mouseY !== null ? { left: mouseX, top: mouseY } : undefined
        }
        PopoverClasses={{ paper: css.contextMenu }}
        slotProps={{ list: { className: css.contextMenuInner } }}
      >
        {menuItems
          .filter(Boolean)
          .map((item) => [
            item.divider === "top" ? <Divider /> : null,
            <ContextMenuItem item={item} onClose={handleClose} />,
            item.divider === "bottom" ? <Divider /> : null,
          ])}
      </Menu>
    </View>
  );
};

const useClasses = makeClasses({
  contextMenu: {
    background: colors.overlay,
  },
  contextMenuInner: {
    padding: 0,
  },
});
