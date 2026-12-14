import { Comp, View, ViewProps } from "trabecula/components";
import { makeClasses } from "trabecula/utils/client";

export interface SortableHandleProps extends ViewProps {}

export const SortableHandle = Comp(({ className, ...props }: SortableHandleProps, ref) => {
  const { css, cx } = useHandleClasses(null);

  return (
    <View
      {...props}
      ref={ref}
      draggable
      className={cx(css.handle, className)}
      data-sortable-handle
    />
  );
});

const useHandleClasses = makeClasses({
  handle: {
    cursor: "grab",
  },
});
