import { ReactNode } from "react";
import { TableCell } from "@mui/material";
import { Text } from "trabecula/components";
import { makeClasses } from "trabecula/utils/client";

interface TableCellTruncProps {
  className?: string;
  value: ReactNode;
  wrap?: boolean;
}

export const TableCellTrunc = ({ className, value, wrap = false }: TableCellTruncProps) => {
  const { css, cx } = useClasses(null);

  return (
    <TableCell className={cx(css.tableCell, className)} title={String(value)}>
      {wrap ? (
        <Text
          className={css.wrapped}
          component="span"
          fontFamily="inherit"
          fontSize="inherit"
          fontWeight="inherit"
          lineHeight="inherit"
          whiteSpace="normal"
        >
          {value}
        </Text>
      ) : (
        value
      )}
    </TableCell>
  );
};

const useClasses = makeClasses({
  tableCell: {
    maxWidth: "10em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  wrapped: {
    display: "-webkit-inline-box",
    overflow: "hidden",
    whiteSpace: "normal",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 2,
  },
});
