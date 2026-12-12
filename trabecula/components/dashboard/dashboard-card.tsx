import { ReactNode, useContext } from "react";
import {
  Card,
  CardProps,
  Comp,
  DASHBOARD_DRAG_HANDLE_CLASS,
  DashboardEditingContext,
  Icon,
  IconButton,
  Text,
  View,
} from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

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

    const { css } = useClasses(null);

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
          <View className={css.header}>
            <View row align="center">
              {isEditing && <Icon name="DragIndicator" color={colors.custom.lightGrey} />}
            </View>

            <Text preset="title" minWidth={0}>
              {title}
            </Text>

            <View row align="center" justify="flex-end">
              {headerRightNode}

              {isEditing && onRemove && (
                <IconButton name="Close" tooltip="Remove" onClick={onRemove} />
              )}
            </View>
          </View>
        }
      >
        {children}
      </Card>
    );
  },
);

const useClasses = makeClasses({
  // Equal sides center the title, and once the controls need more room, the sides keep their content's width while the title shrinks and truncates.
  header: {
    display: "grid",
    gridTemplateColumns: "minmax(max-content, 1fr) minmax(0, max-content) minmax(max-content, 1fr)",
    alignItems: "center",
    width: "100%",
  },
});
