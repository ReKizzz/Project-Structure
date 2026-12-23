import { TableColumnVisibility, type ColumnVisibilityProps } from "./TableColumnVisibility";

export const PaginatorRight = ({
  options = [],
  selectedFields = [],
  onChange,
  label,
  disabled,
  id,
}: ColumnVisibilityProps) => (
  <TableColumnVisibility
    options={options}
    selectedFields={selectedFields}
    onChange={onChange}
    label={label}
    disabled={disabled}
    id={id}
  />
);
