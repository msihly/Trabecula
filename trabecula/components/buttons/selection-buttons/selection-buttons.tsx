import { DeselectAllButton } from "./deselect-all-button";
import { SelectAllButton } from "./select-all-button";
import { SelectAllInQueryButton } from "./select-all-in-query-button";
import { SelectionButtonsProps } from "./selection-buttons.types";

export const SelectionButtons = (props: SelectionButtonsProps) => (
  <>
    <DeselectAllButton {...props} />

    <SelectAllButton {...props} />

    <SelectAllInQueryButton {...props} />
  </>
);
