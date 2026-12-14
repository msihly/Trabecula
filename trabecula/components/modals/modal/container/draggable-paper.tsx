import { useRef } from "react";
import Draggable from "react-draggable";
import { Paper, PaperProps } from "@mui/material";
import { makeClasses } from "trabecula/utils/client";

export const DraggablePaper = (props: PaperProps) => {
  const { css, cx } = useDraggableClasses(null);

  const ref = useRef(null);

  return (
    <Draggable nodeRef={ref} cancel={'[class*="MuiDialogContent-root"]'}>
      <Paper {...props} ref={ref} className={cx(props.className, css.draggable)} />
    </Draggable>
  );
};

const useDraggableClasses = makeClasses({
  draggable: {
    cursor: "grab",
    "& .MuiDialogContent-root": {
      cursor: "initial",
    },
  },
});
