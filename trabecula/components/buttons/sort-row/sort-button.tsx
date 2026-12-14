import { IconButton, SortMenuProps } from "trabecula/components";
import { colors } from "trabecula/utils/client";

interface SortButtonProps {
  attribute: string;
  isDesc?: boolean;
  setValue: SortMenuProps["setValue"];
  value: SortMenuProps["value"];
}

export const SortButton = ({ attribute, isDesc = false, setValue, value }: SortButtonProps) => {
  const isActive = attribute === value?.key && isDesc === value?.isDesc;
  const color = isActive ? colors.custom.blue : colors.custom.lightGrey;

  const updateSort = () => setValue({ isDesc, key: attribute });

  return (
    <IconButton
      name={isDesc ? "ArrowDownward" : "ArrowUpward"}
      onClick={updateSort}
      iconProps={{ color }}
      margins={{ left: "0.5rem" }}
      size="small"
    />
  );
};
