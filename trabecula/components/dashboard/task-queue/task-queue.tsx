import { Comp, SortableList, SortableListProps } from "trabecula/components";
import { TaskQueueTask } from "./task-queue.types";
import { TaskQueueRow } from "./task-queue-row";

const DRAG_TYPE = "trabecula/task-queue-task";

export interface TaskQueueProps {
  isDisabled?: boolean;
  noTasksText?: string;
  onMove: SortableListProps["onMove"];
  tasks: TaskQueueTask[];
}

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
