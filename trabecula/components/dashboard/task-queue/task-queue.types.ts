import { ReactNode } from "react";
import { IconName } from "trabecula/components";
import { CssColor } from "trabecula/utils/client";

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
