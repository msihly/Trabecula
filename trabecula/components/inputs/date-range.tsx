import {
  Comp,
  DateInput,
  DateInputProps,
  HeaderWrapperProps,
  NumInput,
  RangeWrapper,
  View,
} from "trabecula/components";

export interface DateRangeProps {
  dateInputProps?: Partial<DateInputProps>;
  endDate: string;
  header?: HeaderWrapperProps["header"];
  headerProps?: HeaderWrapperProps["headerProps"];
  /** A rolling window of this many days back from now, which replaces the start date while set. */
  lastDays?: number;
  setEndDate: (val: string) => void;
  /** Shows the rolling window's field under the dates. */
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
    const hasLastDays = !!setLastDays;
    // The dates split the range evenly, shrinking past the date pickers' fixed 182px field width.
    const viewProps = { flex: 1, minWidth: 0, ...dateInputProps.viewProps };

    // With the days field below them, the dates square their bottom corners to join it.
    const range = (
      <RangeWrapper
        header={header}
        headerProps={headerProps}
        startInput={
          <DateInput
            {...dateInputProps}
            value={startDate}
            setValue={setStartDate}
            disabled={dateInputProps.disabled || lastDays > 0}
            inputProps={{
              ...dateInputProps.inputProps,
              borderRadiuses: hasLastDays ? { all: 0 } : { top: 0, right: 0 },
            }}
            viewProps={viewProps}
          />
        }
        endInput={
          <DateInput
            {...dateInputProps}
            value={endDate}
            setValue={setEndDate}
            inputProps={{
              ...dateInputProps.inputProps,
              borderRadiuses: hasLastDays ? { all: 0 } : { top: 0, left: 0 },
            }}
            viewProps={viewProps}
          />
        }
      />
    );

    return !hasLastDays ? (
      range
    ) : (
      <View column>
        {range}

        <NumInput
          value={lastDays}
          setValue={setLastDays}
          placeholder="Last"
          adornment="days"
          minValue={1}
          textAlign="center"
          borderRadiuses={{ top: 0 }}
          borders={{ top: 0 }}
        />
      </View>
    );
  },
);
