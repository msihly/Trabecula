declare const KANBAN_PRIORITIES: readonly ["highest", "high", "medium", "low", "lowest"];
type KanbanPriority = (typeof KANBAN_PRIORITIES)[number];
declare const DEFAULT_KANBAN_PRIORITY: KanbanPriority;

declare const LOGICAL_OPS: readonly ["=", "!=", ">", ">=", "<", "<="];
type LogicalOp = (typeof LOGICAL_OPS)[number];
declare const compareLogicOps: (operator: LogicalOp, a: number, b: number) => boolean;
declare const compareLogic: (type: "AND" | "OR", ...items: any[]) => boolean;
declare const durationRegex: RegExp;
declare const durationToSeconds: (input: string) => number;
declare const fractionStringToNumber: (str: string) => number;
declare const logicOpsToMongo: (op: LogicalOp | "") => "$eq" | "$ne" | "$gt" | "$gte" | "$lt" | "$lte";
declare const round: (num: number, decimals?: number) => number;
declare const secondsToDuration: (input: number) => string;

export { DEFAULT_KANBAN_PRIORITY as D, KANBAN_PRIORITIES as K, LOGICAL_OPS as L, compareLogic as c, compareLogicOps as d, durationRegex as e, durationToSeconds as f, fractionStringToNumber as g, logicOpsToMongo as l, round as r, secondsToDuration as s };
export type { KanbanPriority as a, LogicalOp as b };
