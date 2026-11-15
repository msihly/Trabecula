import { MouseEvent, ReactNode, useState } from "react";
import { Menu, MenuProps } from "@mui/material";
import { Comp, IconName } from "trabecula/components";
import { IconButton, IconButtonProps } from "trabecula/components/buttons";
import { colors, CSS, CssColor, makeClasses } from "trabecula/utils/client";

export interface MenuButtonProps extends Omit<IconButtonProps, "children"> {
  anchorOrigin?: MenuProps["anchorOrigin"];
  bgColor?: CssColor;
  button?: (onOpen: (event: MouseEvent) => void) => ReactNode;
  children: ReactNode | ((onClose: () => void) => ReactNode);
  icon?: IconName;
  keepMounted?: boolean;
  menuClassName?: string;
  menuWidth?: CSS["width"];
  transformOrigin?: MenuProps["transformOrigin"];
}

export const MenuButton = Comp<MenuButtonProps, HTMLButtonElement>(
  (
    {
      anchorOrigin = { horizontal: "right", vertical: "bottom" },
      bgColor = colors.overlay,
      button,
      children,
      color,
      icon = "MoreVert",
      keepMounted = true,
      menuClassName,
      menuWidth,
      transformOrigin = { horizontal: "right", vertical: "top" },
      ...props
    }: MenuButtonProps,
    ref,
  ) => {
    const { css, cx } = useClasses({ bgColor, menuWidth });

    const [anchorEl, setAnchorEl] = useState(null);

    const handleClose = () => setAnchorEl(null);

    const handleOpen = (event: MouseEvent) => {
      event.stopPropagation();
      setAnchorEl(event.currentTarget);
    };

    return (
      <>
        {button ? (
          button(handleOpen)
        ) : (
          <IconButton ref={ref} name={icon} onClick={handleOpen} iconProps={{ color }} {...props} />
        )}

        <Menu
          anchorEl={anchorEl}
          keepMounted={keepMounted}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={anchorOrigin}
          transformOrigin={transformOrigin}
          className={cx(css.menu, menuClassName)}
        >
          {typeof children === "function" ? children(handleClose) : children}
        </Menu>
      </>
    );
  },
);

interface ClassesProps extends Pick<MenuButtonProps, "bgColor" | "menuWidth"> {}

const useClasses = makeClasses((props: ClassesProps) => ({
  menu: {
    "& .MuiPaper-root": {
      background: props.bgColor,
      minWidth: props.menuWidth ?? "10rem",
      width: props.menuWidth,
    },
    "& .MuiList-root": {
      padding: "4px 0",
    },
  },
}));
