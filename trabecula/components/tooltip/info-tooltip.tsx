import { Icon, TooltipWrapper } from "trabecula/components";
import { colors } from "trabecula/utils/client";

export interface InfoTooltipProps {
  text: string;
}

/** An info icon whose tooltip holds a field's details, keeping them off its row. */
export const InfoTooltip = ({ text }: InfoTooltipProps) => (
  <TooltipWrapper tooltip={text}>
    <Icon name="InfoOutline" size="1em" color={colors.custom.lightGrey} />
  </TooltipWrapper>
);
