import { ReactNode, useContext } from "react";
import {
  Card,
  CardProps,
  Comp,
  DASHBOARD_DRAG_HANDLE_CLASS,
  DashboardEditingContext,
  HeaderContent,
  Icon,
  IconButton,
  Text,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";

export interface DashboardCardProps extends Omit<CardProps, "header" | "headerProps"> {
  /** Controls at the header's right, such as Refresh or Configure, with Remove after them while editing. */
  headerRightNode?: ReactNode;
  onRemove?: () => void;
  title: string;
}

/** A dashboard card filling its place in the grid, titled in a header the grid drags it by while editing, when it also shows Remove. */
export const DashboardCard = Comp(
  ({ children, headerRightNode, onRemove, title, ...props }: DashboardCardProps, ref) => {
    const isEditing = useContext(DashboardEditingContext);

    return (
      <Card
        flex={1}
        minHeight={0}
        overflow="hidden"
        {...props}
        ref={ref}
        // As tall as the 40px icon buttons even without any, so every card's header lines up.
        headerProps={{
          className: DASHBOARD_DRAG_HANDLE_CLASS,
          cursor: isEditing ? "grab" : undefined,
          flex: "none",
          minHeight: 40,
          padding: { all: "0 0.45rem" },
        }}
        header={
          <HeaderContent
            leftNode={isEditing && <Icon name="DragIndicator" color={colors.custom.lightGrey} />}
            rightNode={
              <View row align="center">
                {headerRightNode}

                {isEditing && onRemove && (
                  <IconButton name="Close" tooltip="Remove" onClick={onRemove} />
                )}
              </View>
            }
          >
            <Text preset="title">{title}</Text>
          </HeaderContent>
        }
      >
        {children}
      </Card>
    );
  },
);
