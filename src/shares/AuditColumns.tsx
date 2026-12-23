import { Column } from "primereact/column";
import { auditColumns } from "../constants/config";
import { datetime } from "../helpers/datetime";

export const getAuditColumnElements = (selectedFields: string[] | boolean = [], columns = auditColumns) => {
  const visibleFields = Array.isArray(selectedFields)
    ? new Set(selectedFields)
    : selectedFields
      ? new Set(columns.map((column) => column.field))
      : new Set();

  return columns
    .filter((column) => visibleFields.has(column.field))
    .map((column) => (
      <Column
        key={`audit_column_${column.field}`}
        style={{ minWidth: "250px" }}
        field={column.field}
        header={column.header}
        sortable
        body={(row) => <label>{datetime.long(row[column.field])}</label>}
      />
    ));
};
