import { z } from "zod";
import {
  buildingStatusOptions,
  generalStatusOptions,
  zoneTypesOptions,
} from "../constants/config";

const blank = (value: unknown) =>
  value == null || (typeof value === "string" && value.trim().length === 0);

export const optional = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess(
    (value) => (blank(value) ? undefined : value),
    schema.optional(),
  );

export const text = (
  max?: number,
  requiredMessage = "This field is required.",
) => {
  const schema = z
    .string({ error: requiredMessage })
    .trim()
    .min(1, requiredMessage);
  return max === undefined ? schema : schema.max(max);
};

export const email = (max?: number) =>
  text(max).email("Enter a valid email address.");
export const url = (max?: number) => text(max).url("Enter a valid URL.");
export const id = text(255);
export const ulid = text().regex(
  /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i,
  "Select a valid record.",
);

export const choice = (values: readonly string[]) =>
  text().refine((value) => values.includes(value), "Select a valid option.");

export const generalStatus = choice(generalStatusOptions);
export const buildingStatus = choice(buildingStatusOptions);
export const zoneType = choice(zoneTypesOptions);
export const propertyStatus = choice([
  "DRAFT",
  "ACTIVE",
  "SUSPENDED",
  "CLOSED",
]);
export const residentStatus = choice([
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "MOVE_OUT",
]);
export const gender = choice(["MALE", "FEMALE", "OTHER"]);
export const identification = choice(["NATIONAL_ID", "PASSPORT"]);
export const relationship = choice([
  "SPOUSE",
  "SON",
  "DAUGHTER",
  "FATHER",
  "MOTHER",
  "BROTHER",
  "SISTER",
  "OTHER_RELATIONSHIP",
]);

export function numeric({
  min,
  max,
  integer,
}: { min?: number; max?: number; integer?: boolean } = {}) {
  let schema = z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "This field is required."
          : "Enter a number.",
    })
    .finite();
  if (integer) schema = schema.int();
  if (min !== undefined) schema = schema.min(min);
  if (max !== undefined) schema = schema.max(max);
  return z.preprocess((value) => {
    if (blank(value)) return undefined;
    if (typeof value !== "string") return value;
    const input = value.trim();
    return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(input)
      ? Number(input)
      : value;
  }, schema);
}

export const date = z.union(
  [
    z.date(),
    text().refine((value) => {
      const day = /^\d{4}-\d{2}-\d{2}/.exec(value)?.[0];
      const parsed = Date.parse(value);
      return (
        day !== undefined &&
        Number.isFinite(parsed) &&
        new Date(Date.parse(day)).toISOString().startsWith(day)
      );
    }, "Enter a valid date."),
  ],
  { error: "Enter a valid date." },
);

const imageTypes = ["image/jpeg", "image/png", "image/webp"];
const isFile = (value: unknown): value is File =>
  typeof File !== "undefined" && value instanceof File;

export function file({
  maxKB,
  image = false,
  keepPath = false,
}: {
  maxKB?: number;
  image?: boolean;
  keepPath?: boolean;
} = {}) {
  const upload = z
    .custom<File>(isFile, "Choose a file.")
    .superRefine((value, ctx) => {
      if (!isFile(value)) return;
      if (
        image &&
        !imageTypes.includes(value.type) &&
        (value.type || !/\.(jpe?g|png|webp)$/i.test(value.name))
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Choose a JPEG, PNG, or WebP image.",
        });
      }
      if (maxKB !== undefined && value.size > maxKB * 1024) {
        ctx.addIssue({
          code: "custom",
          message: `Choose a file up to ${maxKB / 1024} MB.`,
        });
      }
    });
  if (!keepPath) return upload;
  return z.preprocess(
    (value) => {
      if (value && typeof value === "object" && !isFile(value)) {
        const media = value as { image?: string; url?: string; path?: string };
        return media.image || media.url || media.path || value;
      }
      return value;
    },
    z.union([upload, text()]),
  );
}

export const richText = text().refine((value) => {
  const content = value
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:nbsp|#160|#xA0);/gi, "")
    .trim();
  return Boolean(content) || /<(img|video|iframe)\b/i.test(value);
}, "Enter content.");
