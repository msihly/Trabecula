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

/** Typed text, shown while the value is still the one it set. */
interface Draft {
  text: string;
  value: number;
}

/** Text that can begin a number, such as "-", ".", or "1.". */
const PARTIAL_NUMBER_REGEX = /^-?\d*\.?\d*$/;

/** Shows a value past its limits as error text below the input, which never shifts the layout. */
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
    // Inputs that format their own text, such as durations, don't show raw limits.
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

    /** Text that is neither a number nor the start of one is ignored, leaving the value as it was. */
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
