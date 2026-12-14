import { LineChart } from "@mui/x-charts/LineChart";
import { Comp, View } from "trabecula/components";
import { CssColor, makeClasses } from "trabecula/utils/client";

export interface AreaChartSeries {
  color: CssColor;
  label: string;
  values: number[];
}

export interface AreaChartProps {
  height?: number;
  /** Drawn in order, so later series overlap earlier ones. */
  series: AreaChartSeries[];
  valueFormatter?: (value: number) => string;
  xValueFormatter?: (value: Date) => string;
  xValues: Date[];
}

export const AreaChart = Comp(
  ({ height = 250, series, valueFormatter, xValueFormatter, xValues }: AreaChartProps) => {
    const { css } = useClasses(null);

    const formatValue = (value: number | null) =>
      value === null ? "--" : (valueFormatter?.(value) ?? String(value));

    return (
      <View width="100%" height={height} className={css.chart}>
        <LineChart
          axisHighlight={{ x: "line" }}
          margin={{ bottom: 5 }}
          series={series.map(({ color, label, values }) => ({
            area: true,
            color,
            data: values,
            label,
            showMark: false,
            valueFormatter: formatValue,
          }))}
          skipAnimation
          slotProps={{ tooltip: { trigger: "axis" } }}
          xAxis={[
            {
              data: xValues,
              domainLimit: "nice",
              height: 25,
              scaleType: "time",
              valueFormatter: xValueFormatter,
            },
          ]}
          yAxis={[{ valueFormatter: formatValue, width: 50 }]}
        />
      </View>
    );
  },
);

const useClasses = makeClasses({
  chart: {
    "& .MuiLineChart-area": {
      fillOpacity: 0.35,
    },
    "& .MuiLineChart-line": {
      strokeWidth: 2,
    },
  },
});
