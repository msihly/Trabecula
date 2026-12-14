import { Icon, IconName, IconProps, SortMenuProps, Text, View } from "trabecula/components";
import { makeClasses } from "trabecula/utils/client";
import { SortButton } from "./sort-row/sort-button";

export interface SortRowProps {
  attribute: string;
  icon: IconName;
  iconProps?: Partial<IconProps>;
  label: string;
  setValue: SortMenuProps["setValue"];
  value: SortMenuProps["value"];
}

export const SortRow = ({
  attribute,
  icon,
  iconProps = {},
  label,
  setValue,
  value,
}: SortRowProps) => {
  const { css } = useClasses(null);

  return (
    <View className={css.row}>
      <Icon name={icon} {...iconProps} />

      <Text className={css.label}>{label}</Text>

      <SortButton attribute={attribute} setValue={setValue} value={value} isDesc />

      <SortButton attribute={attribute} setValue={setValue} value={value} />
    </View>
  );
};

const useClasses = makeClasses({
  label: {
    flex: 1,
    whiteSpace: "nowrap",
    padding: "0 0.5rem",
  },
  row: {
    display: "flex",
    flexFlow: "row nowrap",
    alignItems: "center",
    padding: "0.5rem 0.8rem",
  },
});
