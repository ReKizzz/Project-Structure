import { Paginator } from "primereact/paginator";
import { paginateOptions } from "../../constants/config";

export interface DirectoryPaginationProps {
  page: number;
  perPage: number;
  total: number;
  rowCount: number;
  entityLabel: string;
  loading?: boolean;
  showEmptyPageNumber?: boolean;
  onPageChange: (page: number, perPage: number) => void;
  onPerPageChange: (perPage: number) => void;
}

/** Summary and paginator shown below every directory table. */
export const DirectoryPagination = ({
  page,
  perPage,
  total,
  rowCount,
  entityLabel,
  loading = false,
  showEmptyPageNumber = false,
  onPageChange,
  onPerPageChange,
}: DirectoryPaginationProps) => {
  const first = (Math.max(page, 1) - 1) * perPage;
  const pageSizes = Array.from(new Set([perPage, ...paginateOptions.rowsPerPageOptions])).sort(
    (a, b) => a - b,
  );

  return (
    <footer className="directory-pagination">
      <div className="directory-pagination__summary">
        <span aria-live="polite">
          Showing <strong>{rowCount ? first + 1 : 0}</strong> to{" "}
          <strong>{Math.min(first + rowCount, total)}</strong> of <strong>{total}</strong>{" "}
          {entityLabel}
        </span>
        <label className="directory-page-size">
          Rows per page:
          <select
            aria-label={`${entityLabel} per page`}
            value={perPage}
            disabled={loading}
            onChange={(event) => onPerPageChange(Number(event.target.value))}
          >
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Paginator
        first={first}
        rows={perPage}
        totalRecords={showEmptyPageNumber && total === 0 ? 1 : total}
        template={{
          layout: "PrevPageLink PageLinks NextPageLink",
          PrevPageLink: (options) => (
            <button
              type="button"
              className="directory-page-step"
              aria-label="Previous page"
              disabled={options.disabled || loading}
              onClick={options.onClick}
            >
              <i className="pi pi-angle-left" aria-hidden="true" />
              Previous
            </button>
          ),
          NextPageLink: (options) => (
            <button
              type="button"
              className="directory-page-step"
              aria-label="Next page"
              disabled={options.disabled || loading}
              onClick={options.onClick}
            >
              Next
              <i className="pi pi-angle-right" aria-hidden="true" />
            </button>
          ),
        }}
        onPageChange={(event) => onPageChange(event.page + 1, event.rows)}
      />
    </footer>
  );
};
