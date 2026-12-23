import { imageUrl } from "./imageUrl";

/**
 * Normalize API property photos into { path, url, name }.
 * Path is storage-relative (uploads/properties/...) for update FormData.
 */
export const propertyPhotos = (value: unknown) => {
    if (!Array.isArray(value)) return [];

    return value.flatMap((entry) => {
        let stored = "";
        if (typeof entry === "string") {
            stored = entry.trim();
        } else if (entry && typeof entry === "object") {
            stored = String(entry.path || entry.url || entry.image || "").trim();
        }

        if (!stored) return [];

        const path = stored.includes("/storage/")
            ? stored.slice(stored.indexOf("/storage/") + "/storage/".length).split("?")[0]
            : stored.replace(/^\/+/, "");

        const url = imageUrl(stored) ?? stored;
        const name = decodeURIComponent((path.split("/").pop() || "Photo").split("?")[0]);

        return [{ path, url, name }];
    });
};
