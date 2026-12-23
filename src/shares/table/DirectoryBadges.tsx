import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { titleCase } from "./tableText";

const positiveStatuses = new Set(["ACTIVE", "AVAILABLE", "APPROVED", "PAID", "COMPLETED"]);

/** Status pill used by directory table rows. */
export const DirectoryStatusBadge = ({ status }: { status?: string | null }) => {
  if (!status) return <span className="directory-status-badge is-empty">—</span>;
  const isPositive = positiveStatuses.has(status);

  return (
    <span className={`directory-status-badge${isPositive ? " is-positive" : ""}`}>
      <span aria-hidden="true" />
      {titleCase(status)}
    </span>
  );
};

/** Small chip used for codes, types, and other short values. */
export const DirectoryValueBadge = ({ children, to }: { children: ReactNode; to?: string }) =>
  to ? (
    <Link className="directory-value-badge" to={to}>
      {children}
    </Link>
  ) : (
    <span className="directory-value-badge">{children}</span>
  );

/** Text link used for the primary cell of a directory row. */
export const DirectoryCellLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link className="directory-cell-link" to={to}>
    {children}
  </Link>
);

/** View/edit actions shared by directory table rows. */
export const DirectoryRowActions = ({
  label,
  viewPath,
  editPath,
}: {
  label: string;
  viewPath?: string;
  editPath?: string;
}) => (
  <div className="directory-row-actions">
    {viewPath && (
      <Link to={viewPath} aria-label={`View ${label}`}>
        <i className="pi pi-eye" aria-hidden="true" />
      </Link>
    )}
    {editPath && (
      <Link to={editPath} aria-label={`Edit ${label}`}>
        <i className="pi pi-pencil" aria-hidden="true" />
      </Link>
    )}
  </div>
);
