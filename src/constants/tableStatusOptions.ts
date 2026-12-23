const optionsFor = (statuses: string[]) => [
  { label: "All statuses", value: "" },
  ...statuses.map((status) => ({
    label: status
      .toLowerCase()
      .split("_")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" "),
    value: status,
  })),
];

export const tableStatusOptions = {
  general: optionsFor(["ACTIVE", "INACTIVE"]),
  housingProject: optionsFor([
    "DRAFT",
    "UNDER_REVIEW",
    "ACTIVE",
    "UNDER_CONSTRUCTION",
    "TEMPORY_CLOSED",
    "PERMANENT_CLOSE",
    "ARCHIVED",
  ]),
  resident: optionsFor(["PENDING", "ACTIVE", "INACTIVE", "MOVE_OUT"]),
  user: optionsFor(["ACTIVE", "PENDING", "REJECT", "INACTIVE", "SUSPENDED"]),
  property: optionsFor(["DRAFT", "ACTIVE", "SUSPENDED", "CLOSED"]),
  bookingTimeSlot: optionsFor(["AVAILABLE", "BOOKED", "BLOCKED"]),
  booking: optionsFor(["BOOKED", "CANCELLED", "COMPLETED"]),
};
