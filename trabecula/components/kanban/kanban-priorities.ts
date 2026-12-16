import type { IconName } from "trabecula/components";
import { colors, CssColor } from "trabecula/utils/client";
import { KanbanPriority } from "trabecula/utils/common";

export const KANBAN_PRIORITY_META: Record<
  KanbanPriority,
  { color: CssColor; icon: IconName; label: string }
> = {
  high: { color: colors.custom.orange, icon: "KeyboardArrowUp", label: "High" },
  highest: { color: colors.custom.red, icon: "KeyboardDoubleArrowUp", label: "Highest" },
  low: { color: colors.custom.blue, icon: "KeyboardArrowDown", label: "Low" },
  lowest: { color: colors.palette.sky[300], icon: "KeyboardDoubleArrowDown", label: "Lowest" },
  medium: { color: colors.custom.yellow, icon: "DragHandle", label: "Medium" },
};
