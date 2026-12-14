import { RowComponentProps } from "react-window";
import { MultiInputRow } from "../multi-input-row";
import { MultiInputListProps } from "./multi-input-list.types";

type MultiInputListRowProps<T> = Pick<MultiInputListProps<T>, "hasDelete" | "renderRow" | "search">;

export const MultiInputListRow = <T,>({
  hasDelete,
  index,
  renderRow,
  search,
  style,
}: RowComponentProps<MultiInputListRowProps<T>>) =>
  renderRow ? (
    renderRow(index, style)
  ) : (
    <MultiInputRow
      hasDelete={hasDelete}
      value={search.value[index]}
      search={search}
      style={style}
    />
  );
