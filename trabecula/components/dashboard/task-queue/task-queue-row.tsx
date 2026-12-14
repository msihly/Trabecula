import { Comp, Icon, Text, View } from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { CONTROL_RADIUS } from "trabecula/utils/common";
import { TaskQueueTask } from "./task-queue.types";

interface TaskQueueRowProps {
  task: TaskQueueTask;
}

export const TaskQueueRow = Comp(({ task }: TaskQueueRowProps) => (
  <View
    column
    padding={{ all: "0.3rem 0.5rem" }}
    spacing="0.2rem"
    bgColor={colors.foregroundCard}
    borderRadiuses={{ all: CONTROL_RADIUS }}
  >
    <View row align="center" spacing="0.5rem">
      <Icon name={task.icon} color={task.iconColor} />

      <Text flex={1} minWidth={0}>
        {task.title}
      </Text>

      {task.status}

      {task.controls}
    </View>

    {task.error && (
      <Text
        color={colors.custom.red}
        fontSize="0.8em"
        overflowWrap="anywhere"
        whiteSpace="pre-wrap"
      >
        {task.error}
      </Text>
    )}
  </View>
));
