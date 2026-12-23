import { Button } from "primereact/button";
import { getData } from "../helpers/localstorage";

const paginatorLeft = <Button type="button" icon="pi pi-refresh" text />;
// const paginatorRight = <Button type="button" icon="pi pi-download" text />;

export const env = [
  "http://localhost:8000",
  "https://sl.api.thakkayitdigital.com",
];

export const paginateOptions = {
  rows: 10,
  rowsPerPageOptions: [10, 50, 100, 150, 500, 1000],
  total: 0,
  paginatorTemplate:
    "RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink",
  currentPageReportTemplate: "{first} to {last} of {totalRecords}",
  paginatorLeft: paginatorLeft,
  sortMode: "single" as const,
  resizableColumns: true,
  lazy: true,
};

export const keys = {
  API_TOKEN: "TOKEN",
  USER: "USER",
  PERMISSION: "PERMISSION",
  ROLE: "ROLE",
  LANGUAGE: "LANGUAGE",
};

/**
 * Notification Options
 * serverity ["error" | "success" | "info" | "warn"]
 * sticky [boolean | default -> true ]
 * life [number]
 * closeable [boolean | default -> true]
 */
export const notificationOptions = {
  severity: "info" as const,
  sticky: false,
  life: 2000,
  closable: true,
  icon: "pi pi-info-circle",
};

export const statusOptions = [
  { status: "DRAFT", color: "chip-default" },
  { status: "TEMPORY_CLOSED", color: "chip-info" },
  { status: "UNDER_CONSTRUCTION", color: "chip-warn" },
  { status: "PERMANENT_CLOSE", color: "chip-danger" },
  { status: "ARCHIVED", color: "chip-default" },

  { status: "ACTIVE", color: "chip-success" },
  { status: "INACTIVE", color: "chip-default" },

  { status: "DISABLE", color: "chip-default" },
  { status: "DELETED", color: "chip-info" },
  { status: "PENDING", color: "chip-warn" },
  { status: "BLOCK", color: "chip-danger" },
  { status: "MOVE_OUT", color: "chip-info" },

  { status: "AVAILABLE", color: "chip-success" },
  { status: "BOOKED", color: "chip-info" },
  { status: "BLOCKED", color: "chip-danger" },
  { status: "CANCELLED", color: "chip-default" },
  { status: "COMPLETED", color: "chip-success" },
];

export const tooltipOptions = {
  position: "top" as const,
};

export const auditColumns = [
  { field: "created_at", header: "Created At" },
  { field: "updated_at", header: "Updated At" },
  { field: "deleted_at", header: "Deleted At" },
];

/**
 * Language / Region / Country
 */
export const countries = [
  { name: "English", code: "UK" },
  { name: "Myanmar", code: "MM" },
  { name: "China", code: "CN" },
];
export type Language = (typeof countries)[number];
export const defaultLanguage = getData<Language>(keys.LANGUAGE) ?? countries[0];

export const zoneTypesOptions = ["BUSINESS", "RESIDENT", "OTHER"];

export const housingZoneStatusOptions = [
  "DRAFT",
  "UNDER_REVIEW",
  "UNDER_CONSTRUCTION",
  "ACTIVE",
  "TEMPORY_CLOSED",
  "PERMANENT_CLOSE",
  "ARCHIVED",
];

export const buildingStatusOptions = [
  "DRAFT",
  "UNDER_REVIEW",
  "UNDER_CONSTRUCTION",
  "ACTIVE",
  "TEMPORY_CLOSED",
  "PERMANENT_CLOSE",
  "ARCHIVED",
];

export const generalStatusOptions = ["ACTIVE", "INACTIVE"];
