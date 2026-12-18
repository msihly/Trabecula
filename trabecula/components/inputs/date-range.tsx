import { useState } from "react";
import {
  Comp,
  DateInput,
  DateInputProps,
  HeaderWrapperProps,
  IconButton,
  NumInput,
  RangeWrapper,
  Text,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";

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

    return (
      <RangeWrapper
        header={
          !hasLastDays ? (
            header
          ) : (
            <View row flex={1} align="center" minWidth={0} spacing="0.3rem">
              <IconButton
                name="History"
                tooltip="Last N Days"
                color={isLastDays ? colors.custom.lightBlue : colors.custom.lightGrey}
                iconProps={{ size: "0.8rem" }}
                onClick={toggleLastDays}
                disabled={dateInputProps.disabled}
                padding={{ all: 0 }}
              />

              {typeof header === "string" ? (
                <Text flex={1} fontSize="0.8em" textAlign="center">
                  {header}
                </Text>
              ) : (
                header
              )}
            </View>
          )
        }
        headerProps={headerProps}
        startInput={
          isLastDays ? (
            <NumInput
              value={lastDays}
              setValue={handleLastDaysChange}
              placeholder="Last"
              adornment="days"
              minValue={1}
              disabled={dateInputProps.disabled}
              textAlign="center"
              borderRadiuses={{ top: 0, right: 0 }}
              flex={1}
              minWidth={0}
            />
          ) : (
            <DateInput
              {...dateInputProps}
              value={startDate}
              setValue={setStartDate}
              inputProps={{ ...dateInputProps.inputProps, borderRadiuses: { top: 0, right: 0 } }}
              viewProps={viewProps}
            />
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
