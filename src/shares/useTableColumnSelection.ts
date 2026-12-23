import { useEffect, useMemo, useState } from "react";
import { auditColumns } from "../constants/config";

import type { ColumnOption } from "./TableColumnVisibility";

const defaultFields = (columns: readonly ColumnOption[]) =>
  columns.filter((column) => column.show === true).map((column) => column.field);

export const useTableColumnSelection = (columns: readonly ColumnOption[], { includeAudit = true } = {}) => {
  const [selectedFields, setSelectedFields] = useState(() => defaultFields(columns));

  useEffect(() => {
    setSelectedFields(defaultFields(columns));
  }, [columns]);

  const columnOptions = useMemo(
    () => [
      ...columns,
      ...(includeAudit ? auditColumns.map((column) => ({ ...column, show: false })) : []),
    ],
    [columns, includeAudit],
  );

  const visibleColumns = useMemo(
    () => columns.filter((column) => selectedFields.includes(column.field)),
    [columns, selectedFields],
  );

  // Safety net: a table must always keep at least one data column.
  const updateSelectedFields = (fields: string[]) => {
    if (!fields.length) return;
    setSelectedFields(fields);
  };

  const resetSelectedFields = () => setSelectedFields(defaultFields(columns));

  return {
    selectedFields,
    setSelectedFields: updateSelectedFields,
    resetSelectedFields,
    columnOptions,
    visibleColumns,
  };
};
