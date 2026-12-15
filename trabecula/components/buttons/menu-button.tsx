import { MouseEvent, ReactNode, useRef, useState } from "react";
import { Menu, MenuProps } from "@mui/material";
import { Comp, IconName } from "trabecula/components";
import { IconButton, IconButtonProps } from "trabecula/components/buttons";
import { colors, CSS, CssColor, makeClasses } from "trabecula/utils/client";

export interface MenuButtonProps extends Omit<IconButtonProps, "children"> {
  anchorOrigin?: MenuProps["anchorOrigin"];
  bgColor?: CssColor;
  button?: (
    onOpen: (event: MouseEvent) => void,
    setAnchorRef: (element: HTMLElement) => void,
  ) => ReactNode;
  children: ReactNode | ((onClose: () => void) => ReactNode);
  icon?: IconName;
  isOpen?: boolean;
  keepMounted?: boolean;
  menuClassName?: string;
  menuWidth?: CSS["width"];
  setIsOpen?: (isOpen: boolean) => void;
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
      isOpen,
      keepMounted = true,
      menuClassName,
      menuWidth,
      setIsOpen,
      transformOrigin = { horizontal: "right", vertical: "top" },
      ...props
    }: MenuButtonProps,
    ref,
  ) => {
    const { css, cx } = useClasses({ bgColor, menuWidth });

    const [anchorEl, setAnchorEl] = useState<HTMLElement>(null);

    const anchorRef = useRef<HTMLElement>(null);

    const getAnchorEl = () => anchorEl ?? anchorRef.current;

    const handleClose = () => {
      setAnchorEl(null);
      setIsOpen?.(false);
    };

    const handleOpen = (event: MouseEvent) => {
      event.stopPropagation();
      setAnchorEl(event.currentTarget as HTMLElement);
      setIsOpen?.(true);
    };

    const setAnchorRef = (element: HTMLElement) => {
      anchorRef.current = element;
    };

    const setButtonRef = (element: HTMLButtonElement) => {
      setAnchorRef(element);

      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    };

    return (
      <>
        {button ? (
          button(handleOpen, setAnchorRef)
        ) : (
          <IconButton
            ref={setButtonRef}
            name={icon}
            onClick={handleOpen}
            iconProps={{ color }}
            {...props}
          />
        )}

        <Menu
          anchorEl={getAnchorEl}
          keepMounted={keepMounted}
          open={isOpen ?? Boolean(anchorEl)}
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
