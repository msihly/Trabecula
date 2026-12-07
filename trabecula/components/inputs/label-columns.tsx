import { createContext, ReactNode, useCallback, useState } from "react";

export interface LabelBox {
  left: number;
  width: number;
}

export interface LabelColumnsContextValue {
  /** The width of the widest label in the same column as this one. */
  getWidth: (id: string) => number;
  removeLabel: (id: string) => void;
  setLabel: (id: string, label: LabelBox) => void;
}

/** Widens each field label to the widest label in its column, so the controls beside them line up. */
export const LabelColumnsContext = createContext<LabelColumnsContextValue>(null);

export interface LabelColumnsProps {
  children: ReactNode | ReactNode[];
}

/** Lines up the labels of the fields inside it, each column of them as wide as its widest label. */
export const LabelColumns = ({ children }: LabelColumnsProps) => {
  const [labels, setLabels] = useState<Record<string, LabelBox>>({});

  const columnWidths: Record<number, number> = {};
  for (const { left, width } of Object.values(labels))
    columnWidths[left] = Math.max(columnWidths[left] ?? 0, width);

  const getWidth = (id: string) => columnWidths[labels[id]?.left];

  const removeLabel = useCallback(
    (id: string) =>
      setLabels((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      }),
    [],
  );

  const setLabel = useCallback(
    (id: string, label: LabelBox) =>
      setLabels((prev) =>
        prev[id]?.left === label.left && prev[id]?.width === label.width
          ? prev
          : { ...prev, [id]: label },
      ),
    [],
  );

  return (
    <LabelColumnsContext.Provider value={{ getWidth, removeLabel, setLabel }}>
      {children}
    </LabelColumnsContext.Provider>
  );
};
