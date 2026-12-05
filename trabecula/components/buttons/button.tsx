import type { ReactNode } from "react";
import {
  // eslint-disable-next-line @typescript-eslint/no-restricted-imports
  Button as MuiButton,
  // eslint-disable-next-line @typescript-eslint/no-restricted-imports
  ButtonProps as MuiButtonProps,
} from "@mui/material";
import Color from "color";
import {
  Icon,
  IconName,
  IconProps,
  LoadingOverlay,
  Pill,
  Text,
  TextProps,
  TooltipProps,
  TooltipWrapper,
  View,
} from "trabecula/components";
import {
  BorderRadiuses,
  Borders,
  colors,
  CSS,
  CssColor,
  makeBorderRadiuses,
  makeBorders,
  makeClasses,
  makeMargins,
  Margins,
  Padding,
} from "trabecula/utils/client";
import { CONTROL_RADIUS, DENSE_FORM_ROW_HEIGHT } from "trabecula/utils/common";

export interface ButtonProps extends Omit<
  MuiButtonProps,
  "children" | "color" | "component" | "endIcon" | "fullWidth" | "startIcon" | "type" | "variant"
> {
  borderColorOnHover?: CssColor;
  borderRadiuses?: BorderRadiuses;
  borders?: Borders;
  boxShadow?: CSS["boxShadow"];
  color?: CssColor;
  colorOnHover?: CssColor;
  dense?: boolean;
  endNode?: ReactNode;
  fontFamily?: CSS["fontFamily"];
  fontSize?: CSS["fontSize"];
  fontWeight?: CSS["fontWeight"];
  height?: CSS["height"];
  icon?: IconName;
  iconProps?: Partial<IconProps>;
  iconRight?: IconName;
  iconSize?: string | number;
  justify?: CSS["justifyContent"];
  loading?: boolean;
  margins?: Margins;
  maxWidth?: CSS["maxWidth"];
  /** The narrowest the button gets, which fits its content by default. Lower it to let the text truncate in a crowded row. */
  minWidth?: CSS["minWidth"];
  outlined?: boolean;
  outlineFill?: CssColor;
  outlineFillOnHover?: CssColor;
  padding?: Padding;
  pill?: ReactNode;
  pillPosition?: "left" | "right";
  pillWidth?: CSS["width"];
  startNode?: ReactNode;
  text?: ReactNode;
  textClassName?: string;
  textColor?: CssColor;
  textColorOnHover?: CssColor;
  textProps?: Omit<Partial<TextProps>, "color" | "fontFamily" | "fontSize" | "fontWeight">;
  textTransform?: CSS["textTransform"];
  tooltip?: TooltipProps["title"];
  tooltipProps?: Partial<TooltipProps>;
  type?: "button" | "link";
  underline?: "always" | "hover" | "none";
  variant?: "contained" | "outlined" | "text";
  whiteSpace?: CSS["whiteSpace"];
  width?: CSS["width"];
}

export const Button = ({
  borderColorOnHover,
  borderRadiuses = { all: CONTROL_RADIUS },
  borders,
  boxShadow,
  className,
  color = colors.control,
  colorOnHover,
  dense = false,
  endNode,
  fontFamily,
  fontSize = "1.15em",
  fontWeight = 400,
  height,
  href,
  icon,
  iconProps,
  iconRight,
  iconSize = "1.15em",
  justify = "center",
  loading = false,
  margins,
  maxWidth,
  minWidth = "fit-content",
  outlined = false,
  outlineFill = "transparent",
  outlineFillOnHover,
  padding,
  pill,
  pillPosition = "right",
  pillWidth,
  size = "small",
  startNode,
  text,
  textClassName,
  textColor,
  textColorOnHover,
  textProps = {},
  textTransform = "none",
  tooltip,
  tooltipProps,
  type = "button",
  underline = type === "link" ? "hover" : "none",
  variant = "contained",
  whiteSpace = "nowrap",
  width,
  ...props
}: ButtonProps) => {
  const hasPill = pill !== undefined;
  const isAnchor = !!href;
  const isLinkDisplay = type === "link";
  const defaultPadding = isLinkDisplay
    ? "0"
    : dense
      ? "0 0.5rem"
      : !text
        ? "0.3rem"
        : "0.3rem 0.7rem";
  const defaultHeight = !isLinkDisplay && dense ? DENSE_FORM_ROW_HEIGHT : undefined;
  const resolvedTextColor =
    textColor ?? (outlined ? color : isLinkDisplay ? colors.custom.lightBlue : colors.custom.white);
  const resolvedPadding = { all: defaultPadding, ...padding };
  const resolvedTextColorOnHover =
    textColorOnHover ?? (colorOnHover && outlined ? colorOnHover : resolvedTextColor);

  const { css, cx } = useClasses({
    borderColorOnHover,
    borderRadiuses,
    borders,
    boxShadow,
    color,
    colorOnHover,
    height: height ?? defaultHeight,
    isLinkDisplay,
    justify,
    margins,
    maxWidth,
    minWidth,
    outlined,
    outlineFill,
    outlineFillOnHover,
    padding: hasPill ? { all: 0 } : resolvedPadding,
    textColor: resolvedTextColor,
    textColorOnHover: resolvedTextColorOnHover,
    textTransform,
    underline,
    whiteSpace,
    width,
  });

  const pillNode = hasPill && (
    <Pill
      className={css.pill}
      fontFamily={fontFamily}
      fontSize={fontSize}
      fontWeight={fontWeight}
      width={pillWidth}
    >
      {pill}
    </Pill>
  );

  return (
    <TooltipWrapper tooltip={tooltip} tooltipProps={tooltipProps}>
      <MuiButton
        {...props}
        size={size}
        variant={variant}
        {...(isAnchor ? { component: "a", href } : {})}
        className={cx(css.root, className)}
      >
        <LoadingOverlay isLoading={loading} />

        {pillPosition === "left" && pillNode}

        <View
          row
          justify={justify}
          spacing="0.3rem"
          height="100%"
          width="100%"
          minWidth={0}
          padding={hasPill ? resolvedPadding : undefined}
        >
          {startNode}

          {icon && <Icon name={icon} size={iconSize} {...iconProps} />}

          {typeof text === "string" ? (
            <Text
              fontFamily={fontFamily}
              fontSize={fontSize}
              fontWeight={fontWeight}
              textTransform={textTransform}
              {...textProps}
              className={cx(css.text, className, textClassName, textProps.className)}
            >
              {text}
            </Text>
          ) : (
            text
          )}

          {iconRight && <Icon name={iconRight} size={iconSize} {...iconProps} />}

          {endNode}
        </View>

        {pillPosition === "right" && pillNode}
      </MuiButton>
    </TooltipWrapper>
  );
};

interface ClassesProps extends Pick<
  ButtonProps,
  | "borderColorOnHover"
  | "borderRadiuses"
  | "borders"
  | "boxShadow"
  | "color"
  | "colorOnHover"
  | "height"
  | "justify"
  | "margins"
  | "maxWidth"
  | "minWidth"
  | "outlined"
  | "outlineFill"
  | "outlineFillOnHover"
  | "padding"
  | "textColor"
  | "textColorOnHover"
  | "textTransform"
  | "underline"
  | "whiteSpace"
  | "width"
> {
  isLinkDisplay: boolean;
}

/** Translucent fills brighten by gaining opacity, since lightening leaves white as white. */
const getHoverColor = (color: CssColor) => {
  const fill = Color(color);
  const alpha = fill.alpha();

  if (alpha > 0 && alpha < 1) return fill.alpha(Math.min(alpha + 0.05, 1)).string();
  else return fill.lighten(0.1).string();
};

const useClasses = makeClasses((props: ClassesProps) => {
  const bgColor = props.outlined
    ? props.outlineFill
    : props.isLinkDisplay
      ? "transparent"
      : props.color;
  const bgColorOnHover = props.isLinkDisplay
    ? "transparent"
    : props.outlined
      ? (props.outlineFillOnHover ?? Color(props.outlineFill).lighten(0.1).string())
      : (props.colorOnHover ?? getHoverColor(props.color));
  const borderColor = props.outlined
    ? props.color
    : props.isLinkDisplay || Color(props.color).alpha() === 0
      ? "transparent"
      : colors.border;
  const borderColorOnHover =
    props.borderColorOnHover ??
    (props.outlined && props.colorOnHover ? props.colorOnHover : undefined);
  const linkPadding = props.isLinkDisplay && !props.padding?.all ? 0 : undefined;
  const textDecoration = props.underline === "always" ? "underline" : "none";
  const textDecorationOnHover = props.underline === "none" ? "none" : "underline";

  return {
    pill: {
      alignSelf: "stretch",
    },
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      justifyContent: props.justify,
      alignItems: "center",
      ...makeBorderRadiuses(props.borderRadiuses),
      ...makeBorders({ all: `1px solid ${borderColor}`, ...props.borders }),
      ...makeMargins(props.margins),
      padding: props.padding?.all,
      paddingTop: props.padding?.top ?? linkPadding,
      paddingBottom: props.padding?.bottom ?? linkPadding,
      paddingRight: props.padding?.right ?? linkPadding,
      paddingLeft: props.padding?.left ?? linkPadding,
      maxWidth: props.maxWidth,
      minWidth: props.minWidth,
      height: props.height,
      width: props.width,
      backgroundColor: bgColor,
      boxShadow: props.boxShadow ?? "none",
      color: props.textColor,
      textDecoration,
      textTransform: props.textTransform,
      overflow: "hidden",
      "&:active": {
        color: props.textColor,
        textDecoration,
      },
      "&:link": {
        color: props.textColor,
      },
      "&:hover, &:link:hover, &:visited:hover": {
        backgroundColor: bgColorOnHover,
        borderColor: borderColorOnHover,
        color: props.textColorOnHover,
        boxShadow: props.boxShadow ?? (props.isLinkDisplay ? "none" : undefined),
        textDecoration: `${textDecorationOnHover} !important`,
      },
      "&:visited": {
        color: props.textColor,
        textDecoration,
      },
      // MUI's disabled fill is brighter than the neutral fill, so disabled buttons dim their own.
      "&.Mui-disabled": {
        backgroundColor: bgColor,
        color: props.textColor,
        opacity: 0.5,
      },
    },
    text: {
      alignSelf: "center",
      lineHeight: 1.1,
      overflow: "hidden",
      textOverflow: "ellipsis",
      transition: "all 100ms ease-in-out",
      textTransform: props.textTransform,
      whiteSpace: props.whiteSpace,
    },
  };
});
