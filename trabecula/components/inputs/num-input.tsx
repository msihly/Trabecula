import { useState } from "react";
import { Comp, Input, InputProps } from "trabecula/components";
import { colors } from "trabecula/utils/client";

export interface NumInputProps extends Omit<InputProps, "setValue" | "value"> {
  maxValue?: number;
  minValue?: number;
  setValue?: (value: number) => void;
  setValueDisplay?: (value: string) => void;
  value?: number;
  valueDisplay?: string;
}

interface Draft {
  text: string;
  value: number;
}

const PARTIAL_NUMBER_REGEX = /^-?\d*\.?\d*$/;

export const NumInput = Comp(
  (
    {
      color,
      maxValue,
      minValue,
      setValue,
      setValueDisplay,
      value,
      valueDisplay,
      ...props
    }: NumInputProps,
    ref,
  ) => {
    const [draft, setDraft] = useState<Draft>(null);

    const currentValue = value ?? null;
    const error =
      setValueDisplay || currentValue === null
        ? null
        : maxValue != null && currentValue > maxValue
          ? `Max: ${maxValue}`
          : minValue != null && currentValue < minValue
            ? `Min: ${minValue}`
            : null;
    const text =
      valueDisplay ??
      (draft?.value === currentValue
        ? draft.text
        : currentValue !== null && !isNaN(+currentValue)
          ? String(currentValue)
          : "");

    const handleChange = (val: string) => {
      if (!val) {
        setDraft({ text: "", value: null });
        setValue?.(null);
        setValueDisplay?.(null);
      } else if (setValueDisplay) {
        setValueDisplay(val);
      } else if (val.trim() && !isNaN(+val)) {
        setDraft({ text: val, value: +val });
        setValue?.(+val);
      } else if (PARTIAL_NUMBER_REGEX.test(val)) {
        setDraft({ text: val, value: currentValue });
      }
    };

    return (
      <Input
        ref={ref}
        value={text}
        setValue={handleChange}
        color={error ? colors.custom.red : color}
        helperText={error}
        floatingHelper
        {...props}
      />
    );
  },
);
