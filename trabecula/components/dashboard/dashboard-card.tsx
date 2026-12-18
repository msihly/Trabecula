import { ReactNode, useContext } from "react";
import {
  Card,
  CardProps,
  Comp,
  DASHBOARD_DRAG_HANDLE_CLASS,
  DashboardEditingContext,
  Icon,
  Text,
  View,
} from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

export const DASHBOARD_HOVER_ONLY_CLASS = "dashboard-hover-only";

export interface DashboardCardProps extends Omit<CardProps, "header" | "headerProps"> {
  headerLeftNode?: ReactNode;
  /** Controls at the header's right, such as Refresh or Configure. */
  headerRightNode?: ReactNode;
  title: string;
}

export const DashboardCard = Comp(
  (
    { children, className, headerLeftNode, headerRightNode, title, ...props }: DashboardCardProps,
    ref,
  ) => {
    const isEditing = useContext(DashboardEditingContext);

    const { css, cx } = useClasses(null);

    return (
      <Card
        flex={1}
        minHeight={0}
        overflow="hidden"
        {...props}
        className={cx(css.card, className)}
        ref={ref}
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

              {headerLeftNode}
            </View>

            <Text preset="title" minWidth={0}>
              {title}
            </Text>

            <View row align="center" justify="flex-end">
              {headerRightNode}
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
  card: {
    [`& .${DASHBOARD_HOVER_ONLY_CLASS}`]: {
      visibility: "hidden",
    },
    [`&:hover .${DASHBOARD_HOVER_ONLY_CLASS}`]: {
      visibility: "visible",
    },
  },
  header: {
    display: "grid",
    gridTemplateColumns: "minmax(max-content, 1fr) minmax(0, max-content) minmax(max-content, 1fr)",
    alignItems: "center",
    width: "100%",
  },
});
