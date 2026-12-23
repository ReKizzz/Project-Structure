import type { ReactNode } from "react";
import { MultiSelect } from "primereact/multiselect";

export interface ColumnOption { field: string; header: string; show?: boolean; sortable?: boolean }

export interface ColumnVisibilityProps {
  options?: ColumnOption[];
  selectedFields?: string[];
  onChange?: (fields: string[]) => void;
  label?: string;
  disabled?: boolean;
  id?: string;
  selectedItemsLabel?: string;
}

interface PanelHeaderProps {
  filterElement?: ReactNode;
  closeElement?: ReactNode;
}

export const TableColumnVisibility = ({
  options = [],
  selectedFields = [],
  onChange,
  label = "Columns",
  disabled = false,
  id = "table-column-visibility",
  selectedItemsLabel = "{0} columns selected",
}: ColumnVisibilityProps) => {
  const allFields = options.map((option) => option.field);
  const defaultFields = options
    .filter((option) => option.show === true)
    .map((option) => option.field);
  const total = allFields.length;
  const count = selectedFields.filter((field) => allFields.includes(field)).length;
  const resetFields = defaultFields.length ? defaultFields : allFields;

  const panelHeaderTemplate = (headerProps: PanelHeaderProps) => (
    <div className="table-select-header">
      <div className="table-select-header__top">
        <span className="table-select-header__title">
          Columns ({count} of {total})
        </span>
        <div className="table-select-header__actions">
          <button
            type="button"
            disabled={disabled || count === total}
            onClick={() => onChange?.(allFields)}
          >
            Show all
          </button>
          <button type="button" disabled={disabled} onClick={() => onChange?.(resetFields)}>
            Reset
          </button>
          {headerProps.closeElement}
        </div>
      </div>
      {headerProps.filterElement}
    </div>
  );

  return (
    <div style={{ minWidth: "14rem" }}>
      <label htmlFor={id}>{label}</label>
      <div className="form-group mt-1">
        <MultiSelect
          inputId={id}
          name={id}
          className="p-inputtext-sm w-full table-select"
          panelClassName="table-select-panel"
          options={options}
          optionLabel="header"
          optionValue="field"
          dataKey="field"
          value={selectedFields}
          display="comma"
          maxSelectedLabels={1}
          selectedItemsLabel={selectedItemsLabel}
          filter
          filterPlaceholder="Search columns"
          placeholder="Select columns"
          disabled={disabled}
          showSelectAll={false}
          panelHeaderTemplate={panelHeaderTemplate}
          optionDisabled={(option: ColumnOption) =>
            count === 1 && selectedFields.includes(option.field)
          }
          onChange={(event) => onChange?.(event.value || [])}
        />
      </div>
    </div>
  );
};
