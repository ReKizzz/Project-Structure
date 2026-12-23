import { titleCase } from "./tableText";

export interface DirectoryStatusOption {
  label: string;
  value: string;
}

export interface DirectoryStatusTabsProps {
  options: DirectoryStatusOption[];
  value?: string;
  total: number;
  counts?: Record<string, number>;
  onChange: (status: string) => void;
  ariaLabel?: string;
}

/** Build status tab options from a list of API status values. */
export const toStatusOptions = (statuses: readonly string[]): DirectoryStatusOption[] =>
  statuses.map((value) => ({ value, label: titleCase(value) }));

/** Status filter tabs shared by every directory table. */
export const DirectoryStatusTabs = ({
  options,
  value = "",
  total,
  counts,
  onChange,
  ariaLabel = "Status filters",
}: DirectoryStatusTabsProps) => (
  <nav className="directory-status-tabs" aria-label={ariaLabel}>
    <button type="button" aria-pressed={!value} onClick={() => onChange("")}>
      All{counts ? ` (${Object.values(counts).reduce((sum, n) => sum + Number(n), 0)})` : !value ? ` (${total})` : ""}
    </button>
    {options
      .filter((option) => option.value)
      .map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}{counts && ` (${counts[option.value] || 0})`}
        </button>
      ))}
  </nav>
);
