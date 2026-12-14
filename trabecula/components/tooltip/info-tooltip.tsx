import { Icon, TooltipWrapper } from "trabecula/components";
import { colors } from "trabecula/utils/client";

export interface InfoTooltipProps {
  text: string;
}

export const InfoTooltip = ({ text }: InfoTooltipProps) => (
  <TooltipWrapper tooltip={text}>
    <Icon name="InfoOutline" size="1em" color={colors.custom.lightGrey} />
  </TooltipWrapper>
);
