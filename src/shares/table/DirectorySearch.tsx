import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { endpoints } from "../../constants/endpoints";
import type { PageParams } from "../../helpers/api";
import { locationLabel } from "../../helpers/listOptions";
import { usePortalRecords } from "../../helpers/portalQueries";

export interface DirectorySearchProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  ariaLabel?: string;
}

/** Search form used by every directory table. */
export const DirectorySearch = ({
  value,
  placeholder,
  onChange,
  onSubmit,
  ariaLabel = placeholder,
}: DirectorySearchProps) => (
  <form
    className="directory-search"
    role="search"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <button type="submit" aria-label={ariaLabel}>
      <i className="pi pi-search" aria-hidden="true" />
    </button>
    <InputText
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </form>
);

export function HousingLocationFilters({
  params,
  onChange,
}: {
  params: PageParams;
  onChange: (next: PageParams) => void;
}) {
  const zones = usePortalRecords(endpoints.zones);
  const buildings = usePortalRecords(endpoints.buildings);
  const floors = usePortalRecords(endpoints.floors);
  const choices = [
    { key: "housing_zone_id", label: "Choose Housing Zones", rows: zones.data },
    { key: "building_id", label: "Choose Building", rows: buildings.data },
    { key: "building_floor_id", label: "Choose Floors", rows: floors.data },
  ];
  return (
    <>
      {choices.map(({ key, label, rows }, index) => (
        <Dropdown
          key={key}
          aria-label={label}
          placeholder={label}
          value={params[key] || null}
          options={(rows ?? [])
            .filter(
              (row) =>
                (!params.housing_projects_id ||
                  row.housing_projects_id === params.housing_projects_id) &&
                choices
                  .slice(0, index)
                  .every(
                    (parent) =>
                      !params[parent.key] ||
                      row[parent.key] === params[parent.key],
                  ),
            )
            .map((row) => ({ label: locationLabel(row), value: row.id }))}
          showClear
          filter
          onChange={(e) => {
            const next = { ...params, page: 1, [key]: e.value || undefined };
            choices.slice(index + 1).forEach((child) => delete next[child.key]);
            onChange(next);
          }}
        />
      ))}
      {(zones.isError || buildings.isError || floors.isError) && (
        <span role="alert">Location filters unavailable.</span>
      )}
    </>
  );
}
