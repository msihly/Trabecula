import { Comp, MultiActionButton } from "trabecula/components";
import { Fmt } from "trabecula/utils/common";
import { SelectionButtonProps, SelectionButtonsProps } from "./selection-buttons.types";

export const selectAllInQuery = async ({
  itemLabel,
  store,
  toast,
}: SelectionButtonsProps<"selectAllInQuery">) => {
  const res = await store.selectAllInQuery();

  if (!res.success) toast.error(res.error);
  else if (res.data !== null) toast.info(`Selected ${res.data} ${itemLabel}`);
};

export const SelectAllInQueryButton = Comp(
  ({ itemLabel, store, toast, ...props }: SelectionButtonProps<"selectAllInQuery">) => {
    const handleClick = () => selectAllInQuery({ itemLabel, store, toast });

    return (
      <MultiActionButton
        tooltip={`Select All ${Fmt.capitalize(itemLabel)} in Query`}
        {...props}
        name="LibraryAddCheck"
        onClick={handleClick}
      />
    );
  },
);
