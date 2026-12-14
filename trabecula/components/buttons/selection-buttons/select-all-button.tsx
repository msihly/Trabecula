import { Comp, MultiActionButton } from "trabecula/components";
import { Fmt } from "trabecula/utils/common";
import { SelectionButtonProps, SelectionButtonsProps } from "./selection-buttons.types";

export const selectAllInView = ({
  itemLabel,
  store,
  toast,
}: SelectionButtonsProps<"results" | "toggleSelected">) => {
  store.toggleSelected(store.results.map(({ id }) => ({ id, isSelected: true })));
  toast.info(`Added ${store.results.length} ${itemLabel} to selection`);
};

export const SelectAllButton = Comp(
  ({ itemLabel, store, toast, ...props }: SelectionButtonProps<"results" | "toggleSelected">) => {
    const handleClick = () => selectAllInView({ itemLabel, store, toast });

    return (
      <MultiActionButton
        tooltip={`Select All ${Fmt.capitalize(itemLabel)} in View`}
        {...props}
        name="SelectAll"
        onClick={handleClick}
      />
    );
  },
);
