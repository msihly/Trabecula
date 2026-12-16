import { useState } from "react";
import {
  Comp,
  DateInput,
  DateInputProps,
  HeaderWrapperProps,
  IconButton,
  NumInput,
  RangeWrapper,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { CONTROL_RADIUS } from "trabecula/utils/common";

export interface DateRangeProps {
  dateInputProps?: Partial<DateInputProps>;
  endDate: string;
  header?: HeaderWrapperProps["header"];
  headerProps?: HeaderWrapperProps["headerProps"];
  /** A rolling window of this many days back from now, which replaces the start date while set. */
  lastDays?: number;
  setEndDate: (val: string) => void;
  /** Adds a toggle that swaps the start date for the rolling window's field. */
  setLastDays?: (val: number) => void;
  setStartDate: (val: string) => void;
  startDate: string;
}

export const DateRange = Comp(
  ({
    dateInputProps = {},
    endDate,
    header,
    headerProps,
    lastDays,
    setEndDate,
    setLastDays,
    setStartDate,
    startDate,
  }: DateRangeProps) => {
    const [isLastDaysPicked, setIsLastDaysPicked] = useState(false);

    const hasLastDays = !!setLastDays;
    const isLastDays = hasLastDays && (lastDays > 0 || (isLastDaysPicked && !startDate));
    const viewProps = { flex: 1, minWidth: 0, ...dateInputProps.viewProps };

    const handleLastDaysChange = (val: number) => {
      setIsLastDaysPicked(true);
      setLastDays(val);
    };

    const toggleLastDays = () => {
      setIsLastDaysPicked(!isLastDays);

      if (isLastDays) setLastDays(null);
      else setStartDate("");
    };

    const startInput = isLastDays ? (
      <NumInput
        value={lastDays}
        setValue={handleLastDaysChange}
        placeholder="Last"
        adornment="days"
        minValue={1}
        disabled={dateInputProps.disabled}
        textAlign="center"
        borderRadiuses={{ all: 0 }}
      />
    ) : (
      <DateInput
        {...dateInputProps}
        value={startDate}
        setValue={setStartDate}
        inputProps={{
          ...dateInputProps.inputProps,
          borderRadiuses: hasLastDays ? { all: 0 } : { top: 0, right: 0 },
        }}
        viewProps={viewProps}
      />
    );

    return (
      <RangeWrapper
        header={header}
        headerProps={headerProps}
        startInput={
          !hasLastDays ? (
            startInput
          ) : (
            <View row flex={1} minWidth={0} overflow="hidden">
              <View
                column
                justify="center"
                bgColor={colors.input}
                padding={{ all: "0 0.2rem" }}
                borders={{ all: `1px dotted ${colors.custom.grey}`, right: 0 }}
                borderRadiuses={{ bottomLeft: CONTROL_RADIUS }}
              >
                <IconButton
                  name="History"
                  tooltip="Last N Days"
                  color={isLastDays ? colors.custom.lightBlue : colors.custom.lightGrey}
                  iconProps={{ size: "1.1rem" }}
                  onClick={toggleLastDays}
                  disabled={dateInputProps.disabled}
                  padding={{ all: "0.2rem" }}
                />
              </View>

              {startInput}
            </View>
          )
        }
        endInput={
          <DateInput
            {...dateInputProps}
            value={endDate}
            setValue={setEndDate}
            inputProps={{ ...dateInputProps.inputProps, borderRadiuses: { top: 0, left: 0 } }}
            viewProps={viewProps}
          />
        }
      />
    );
  },
);
