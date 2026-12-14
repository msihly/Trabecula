import { ReactNode } from "react";
import { IconName, IconProps, ViewProps } from "trabecula/components";
import { CssColor } from "trabecula/utils/client";

interface MenuItem {
  color?: CssColor;
  divider?: "bottom" | "top";
  icon: IconName;
  iconProps?: Partial<IconProps>;
  label: string;
}

export interface ContextMenuProps extends ViewProps {
  children: ReactNode;
  disabled?: boolean;
  id: string;
  menuItems: Array<
    MenuItem &
      (
        | { onClick?: never; subItems: Array<MenuItem & { onClick: () => void }> }
        | { onClick: () => void; subItems?: never }
      )
  >;
}
