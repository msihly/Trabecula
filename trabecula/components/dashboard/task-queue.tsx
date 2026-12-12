import { ReactNode } from "react";
import {
  Comp,
  Icon,
  IconName,
  SortableList,
  SortableListProps,
  Text,
  View,
} from "trabecula/components";
import { colors, CssColor } from "trabecula/utils/client";
import { CONTROL_RADIUS } from "trabecula/utils/common";

const DRAG_TYPE = "trabecula/task-queue-task";

export interface TaskQueueTask {
  /** Buttons acting on the task, such as Start or Remove. */
  controls?: ReactNode;
  /** Why the task last failed. */
  error?: string;
  icon: IconName;
  iconColor?: CssColor;
  id: string;
  /** The task's progress and state, as chips. */
  status?: ReactNode;
  title: string;
}

export interface TaskQueueProps {
  isDisabled?: boolean;
  noTasksText?: string;
  onMove: SortableListProps["onMove"];
  tasks: TaskQueueTask[];
}

/** Tasks in the order they run, reordered by dragging, each with its status, controls, and last error. */
export const TaskQueue = Comp(
  ({ isDisabled, noTasksText = "No tasks", onMove, tasks }: TaskQueueProps) => (
    <SortableList
      dragType={DRAG_TYPE}
      isDisabled={isDisabled}
      items={tasks.map((task) => ({ id: task.id, node: <TaskQueueRow task={task} /> }))}
      noItemsText={noTasksText}
      onMove={onMove}
      flex={1}
      minHeight={0}
      overflow="hidden auto"
      padding={{ all: "0.3rem" }}
      spacing="0.3rem"
    />
  ),
);

interface TaskQueueRowProps {
  task: TaskQueueTask;
}

const TaskQueueRow = Comp(({ task }: TaskQueueRowProps) => (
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
