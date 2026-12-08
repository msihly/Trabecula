import { Comp, HeaderWrapper, HeaderWrapperProps, View, ViewProps } from "trabecula/components";
import { colors, CSS, makeClasses } from "trabecula/utils/client";
import { deepMerge } from "trabecula/utils/common";

export interface CardProps extends ViewProps, Pick<HeaderWrapperProps, "header" | "headerProps"> {
  boxShadow?: CSS["boxShadow"];
  elevated?: boolean;
}

export const Card = Comp(
  (
    {
      align,
      bgColor = colors.foreground,
      borderRadiuses = {},
      borders,
      boxShadow,
      children,
      className,
      column = true,
      cursor,
      display = "flex",
      elevated = false,
      flex,
      header,
      headerProps,
      height,
      justify,
      margins,
      maxHeight,
      maxWidth,
      minHeight,
      minWidth,
      onScroll,
      opacity,
      overflow,
      padding = {},
      position,
      row = false,
      spacing,
      width,
      wrap,
      ...viewProps
    }: CardProps,
    ref,
  ) => {
    // The header wrapper takes the card's size and place, and alone takes its class, cursor, and opacity. Only the card's body lays out its children and draws its border, so alignment never stops the body from filling the wrapper.
    const sizeProps = { flex, maxHeight, maxWidth, minHeight, minWidth, position };

    const hasHeader = !!header;

    borderRadiuses = deepMerge({ bottom: "0.5rem", top: hasHeader ? 0 : "0.5rem" }, borderRadiuses);
    // The header shares the card's color, and its own hairline divides it from the body.
    headerProps = deepMerge(
      { bgColor, borders: { all: `1px solid ${colors.border}` }, width: "100%" },
      headerProps ?? {},
    );
    padding = deepMerge({ all: "0.5rem" }, padding);

    const { css } = useClasses({ boxShadow, elevated, hasHeader });

    return (
      <HeaderWrapper
        {...sizeProps}
        {...viewProps}
        borderRadiuses={borderRadiuses}
        className={className}
        cursor={cursor}
        display={display}
        header={header}
        headerProps={headerProps}
        height={height}
        margins={margins}
        onScroll={onScroll}
        opacity={opacity}
        overflow={overflow}
        width={width}
      >
        <View
          {...sizeProps}
          borders={borders}
          align={align}
          justify={justify}
          wrap={wrap}
          className={css.root}
          position={position ?? "relative"}
          column={column && !row}
          flex={flex ?? 1}
          bgColor={bgColor}
          borderRadiuses={borderRadiuses}
          height={height}
          onScroll={onScroll}
          overflow={overflow}
          padding={padding}
          ref={ref}
          row={row}
          spacing={spacing}
          width={header ? "100%" : width}
          aria-label="card"
        >
          {children}
        </View>
      </HeaderWrapper>
    );
  },
);

interface ClassesProps extends Pick<CardProps, "boxShadow" | "elevated"> {
  hasHeader: boolean;
}

const useClasses = makeClasses((props: ClassesProps) => ({
  root: {
    border: `1px solid ${colors.border}`,
    borderTop: props.hasHeader ? "none" : undefined,
    boxShadow:
      props.boxShadow ?? (props.elevated ? "0.1rem 0.1rem 0.3rem rgb(0 0 0 / 50%)" : undefined),
  },
}));
