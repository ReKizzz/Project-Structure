export type DateInput = string | number | Date | null | undefined;

function toValidDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function format12HourParts(date: Date) {
  const hours24 = date.getHours();
  const hours12 = pad2(hours24 % 12 || 12);
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());
  return { hours12, minutes, seconds };
}

const longDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

/** To Delete */
export const datetime = {
  long: (value: DateInput): string => {
    const date = toValidDate(value);
    if (!date) return "";
    const { hours12, minutes, seconds } = format12HourParts(date);
    return `${longDateFormatter.format(date)} - ${hours12}:${minutes}:${seconds}`;
  },
};

export const dateFormat = (
  value: DateInput,
  type: "DEFAULT" | "DATETIME_LONG",
): string | undefined => {
  const date = toValidDate(value);
  if (!date) return undefined;

  if (type === "DEFAULT") {
    return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
  }

  if (type === "DATETIME_LONG") {
    const { hours12, minutes, seconds } = format12HourParts(date);
    return `${pad2(date.getDate())} ${pad2(date.getMonth() + 1)} ${date.getFullYear()} - ${hours12}:${minutes}:${seconds}`;
  }

  return undefined;
};

export const dateAge = (value: DateInput) => {
  const date = toValidDate(value);
  const now = new Date();
  const currentYear = now.getFullYear();
  const actualYear = date ? date.getFullYear() : 0;
  const diff = currentYear - actualYear;

  if (diff <= 0) {
    const startOfYear = date
      ? new Date(actualYear, 0, 1)
      : new Date(currentYear, 0, 1);
    const dayOfYear = date
      ? Math.floor((date.getTime() - startOfYear.getTime()) / 86_400_000) + 1
      : 0;
    return {
      age: dayOfYear,
      unit: "Days" as const,
    };
  }

  return {
    age: diff,
    unit: "Years" as const,
  };
};

const calendarDate = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});
const clockTime = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});
const invoiceDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(value?: string | Date, dateOnly = false) {
  const date = toValidDate(value);
  if (!date) return "—";
  return dateOnly
    ? invoiceDate.format(date)
    : `${calendarDate.format(date)} ${clockTime.format(date)}`;
}
