import { Dropdown } from "primereact/dropdown";

export const FilterByStatus = ({
  options = [],
  value = "",
  onFilter,
  label = "Status",
  disabled = false,
  id = "table-status-filter",
}: { options?: { label: string; value: string }[]; value?: string; onFilter?: (status: string) => void; label?: string; disabled?: boolean; id?: string }) => (
  <div style={{ minWidth: "12rem" }}>
    <label htmlFor={id}>{label}</label>
    <div className="form-group mt-1">
      <Dropdown
        inputId={id}
        name={id}
        className="p-inputtext-sm w-full table-select"
        panelClassName="table-select-panel"
        options={options}
        optionLabel="label"
        optionValue="value"
        value={value ?? ""}
        disabled={disabled}
        onChange={(event) => onFilter?.(event.value)}
      />
    </div>
  </div>
);
