import { MultiActionButtonProps } from "trabecula/components";

type SelectionStore = {
  results: Array<{ id: string }>;
  selectAllInQuery: () => Promise<{ data?: number | null; error?: string; success: boolean }>;
  selectedIds: string[];
  toggleSelected: (selected: Array<{ id: string; isSelected: boolean }>) => any;
};

type SelectionToast = {
  error: (message: string) => unknown;
  info: (message: string) => unknown;
};

export interface SelectionButtonProps<
  StoreKey extends keyof SelectionStore = keyof SelectionStore,
> extends Omit<MultiActionButtonProps, "name" | "onClick"> {
  /** Plural name of the selectable items, such as "files". */
  itemLabel: string;
  store: Pick<SelectionStore, StoreKey>;
  /** The app's own toast, so its notification handling, such as history, applies. */
  toast: SelectionToast;
}

export type SelectionButtonsProps<StoreKey extends keyof SelectionStore = keyof SelectionStore> =
  Pick<SelectionButtonProps<StoreKey>, "itemLabel" | "store" | "toast">;
