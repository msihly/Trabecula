export const KANBAN_PRIORITIES = ["highest", "high", "medium", "low", "lowest"] as const;

export type KanbanPriority = (typeof KANBAN_PRIORITIES)[number];

export const DEFAULT_KANBAN_PRIORITY: KanbanPriority = "medium";
