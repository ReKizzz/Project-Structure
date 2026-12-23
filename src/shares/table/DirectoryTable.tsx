import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Column } from "primereact/column";
import { DataTable, type DataTableSortEvent } from "primereact/datatable";
import type { TableRow } from "../../helpers/portalQueries";
import { BreadCrumb } from "../BreadCrumb";
import { TableColumnVisibility, type ColumnOption } from "../TableColumnVisibility";
import { DirectoryPagination, type DirectoryPaginationProps } from "./DirectoryPagination";
import { DirectorySearch, type DirectorySearchProps } from "./DirectorySearch";
import { DirectoryStatusTabs, type DirectoryStatusTabsProps } from "./DirectoryStatusTabs";
import "./directory-table.css";

export function DirectoryPage({ className, currentLabel, children }: {
  className?: string;
  currentLabel?: string;
  children: ReactNode;
}) {
  return (
    <main className={["directory-page", className].filter(Boolean).join(" ")}>
      <BreadCrumb currentLabel={currentLabel} />
      {children}
    </main>
  );
}

export const DirectoryActionLink = ({
  to,
  icon,
  children,
}: {
  to: string;
  icon: string;
  children: ReactNode;
}) => (
  <Link to={to} className="directory-control directory-control--primary">
    <i className={`pi pi-${icon}`} aria-hidden="true" />
    {children}
  </Link>
);

export interface DirectoryColumnsControl {
  id: string;
  options: ColumnOption[];
  selectedFields: string[];
  onChange: (fields: string[]) => void;
  label?: string;
  disabled?: boolean;
}

export interface DirectoryTableData {
  rows: TableRow[];
  loading?: boolean;
  sortField?: string;
  sortOrder?: 0 | 1 | -1;
  onSort?: (event: DataTableSortEvent) => void;
  emptyMessage?: string;
  lazy?: boolean;
}

export interface DirectoryTableProps {
  className?: string;
  title: string;
  createPath?: string;
  createLabel?: string;
  exportFileName?: string;
  columnsControl?: DirectoryColumnsControl;
  secondaryFilters?: ReactNode;
  emptyLabel?: string;
  sectionTabs?: ReactNode;
  search?: DirectorySearchProps;
  filters?: ReactNode;
  emptyState?: ReactNode;
  onResetFilters?: () => void;
  statusTabs?: DirectoryStatusTabsProps;
  table: DirectoryTableData;
  pagination?: DirectoryPaginationProps;
  rowActions?: (row: TableRow) => ReactNode;
  selectable?: boolean;
  children: ReactNode;
}

/**
 * Shared page shell for module list screens.
 *
 * It owns the page heading, Import/Export/Columns/New actions, search area,
 * status tabs, CSV export, row selection, and pagination footer so every
 * module stays visually and behaviourally consistent.
 */
export const DirectoryTable = ({
  className,
  title,
  createPath,
  exportFileName = "records",
  columnsControl,
  sectionTabs,
  secondaryFilters,
  emptyLabel,
  search,
  filters,
  emptyState,
  onResetFilters,
  statusTabs,
  table,
  pagination,
  rowActions,
  selectable = true,
  children,
}: DirectoryTableProps) => {
  const tableRef = useRef<DataTable<any>>(null);
  const [selection, setSelection] = useState<TableRow[]>([]);
  const exportDisabled = !table.rows.length || Boolean(table.loading);
  const isErrorMessage = /unable|unavailable|error|failed/i.test(table.emptyMessage ?? "");
  const emptyContent =
    emptyState ??
    (isErrorMessage ? (
      table.emptyMessage ?? "Unable to load records."
    ) : (
      <div className="directory-empty-state">
        <div className="directory-empty-state__icon" aria-hidden="true">
          <i className="pi pi-folder-open" />
        </div>
        <h2>No {emptyLabel || title} Found</h2>
        <p>There are no {emptyLabel?.toLowerCase() || "records"} matching your criteria, or no {emptyLabel?.toLowerCase() || "records"} have been created yet.</p>
        {onResetFilters && (
          <button type="button" className="directory-empty-state__reset" onClick={onResetFilters}>
            Reset Filters
          </button>
        )}
      </div>
    ));
  const handleSelectionChange = (event: { value: unknown }) =>
    setSelection(Array.isArray(event.value) ? (event.value as TableRow[]) : []);

  return (
    <DirectoryPage className={className}>
      <header className="directory-heading">
        <div className="directory-heading__leading">
          {createPath && (
            <DirectoryActionLink to={createPath} icon="plus-circle">New</DirectoryActionLink>
          )}
          <div className="directory-heading__title">
            <h1>{title}</h1>
          </div>
        </div>
        <div className="directory-heading__actions">
          <button
            type="button"
            className="directory-control"
            disabled
            title="Import is not available yet"
            aria-label="Import records (not available yet)"
          >
            <i className="pi pi-file-import" aria-hidden="true" />
            Import
            <i className="pi pi-chevron-down" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="directory-control"
            disabled={exportDisabled}
            onClick={() => tableRef.current?.exportCSV()}
            title="Export the current page"
          >
            <i className="pi pi-upload" aria-hidden="true" />
            Export
            <i className="pi pi-chevron-down" aria-hidden="true" />
          </button>
          {columnsControl && (
            <div className="directory-columns">
              <i className="pi pi-table" aria-hidden="true" />
              <TableColumnVisibility
                id={columnsControl.id}
                options={columnsControl.options}
                selectedFields={columnsControl.selectedFields}
                onChange={columnsControl.onChange}
                label={columnsControl.label ?? "Columns"}
                selectedItemsLabel="Columns ({0})"
                disabled={columnsControl.disabled}
              />
            </div>
          )}
        </div>
      </header>

      {sectionTabs && <div className="directory-section-tabs">{sectionTabs}</div>}

      {(search || filters) && (
        <section className="directory-toolbar" aria-label={`${title} filters`}>
          {search && <DirectorySearch {...search} />}
          {filters && <div className="directory-toolbar__filters">{filters}</div>}
        </section>
      )}

      {secondaryFilters}
      {statusTabs && <DirectoryStatusTabs {...statusTabs} />}

      <section className="directory-table-card" aria-label={`${title} directory`}>
        <div className="directory-table">
          <DataTable
            ref={tableRef}
            dataKey="id"
            value={table.rows}
            loading={table.loading}
            lazy={table.lazy}
            sortField={table.sortField}
            sortOrder={table.sortOrder}
            onSort={table.onSort}
            sortMode="single"
            selectionMode={selectable ? "checkbox" : null}
            selection={selectable ? selection : []}
            onSelectionChange={selectable ? handleSelectionChange : undefined}
            emptyMessage={emptyContent}
            exportFilename={exportFileName}
          >
            {selectable && (
              <Column selectionMode="multiple" headerStyle={{ width: "40px" }} exportable={false} />
            )}
            {children}
            {rowActions && (
              <Column
                header="Actions"
                exportable={false}
                body={(row: TableRow) => rowActions(row)}
              />
            )}
          </DataTable>
          {pagination && <DirectoryPagination {...pagination} />}
        </div>
      </section>
    </DirectoryPage>
  );
};
