import { Comp, MultiActionButton } from "trabecula/components";
import { Fmt } from "trabecula/utils/common";
import { SelectionButtonProps, SelectionButtonsProps } from "./selection-buttons.types";

export const deselectAll = ({
  itemLabel,
  store,
  toast,
}: SelectionButtonsProps<"selectedIds" | "toggleSelected">) => {
  store.toggleSelected(store.selectedIds.map((id) => ({ id, isSelected: false })));
  toast.info(`Deselected all ${itemLabel}`);
};

export const DeselectAllButton = Comp(
  ({
    itemLabel,
    store,
    toast,
    ...props
  }: SelectionButtonProps<"selectedIds" | "toggleSelected">) => {
    const handleClick = () => deselectAll({ itemLabel, store, toast });

    return (
      <MultiActionButton
        disabled={!store.selectedIds.length}
        tooltip={`Deselect All ${Fmt.capitalize(itemLabel)}`}
        {...props}
        name="Deselect"
        onClick={handleClick}
      />
    );
  },
);
