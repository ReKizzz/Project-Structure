import { baseURL } from "../constants/endpoints";

const origin = String(baseURL || "").replace(/\/$/, "");

/**
 * Resolve a stored media path or absolute URL for <img src>.
 */
export const imageUrl = (value: unknown): string | null => {
    if (!value) return null;

    if (typeof value === "object" && value !== null) {
        const media = value as { image?: unknown; url?: unknown; path?: unknown };
        if (media.image) return imageUrl(media.image);
        if (media.url) return imageUrl(media.url);
        if (media.path) return imageUrl(media.path);
        return null;
    }

    const stored = String(value).trim();
    if (!stored) return null;

    if (/^https?:\/\//i.test(stored) || stored.startsWith("blob:") || stored.startsWith("data:")) {
        return stored;
    }

    if (stored.startsWith("/storage/")) {
        return `${origin}${stored}`;
    }

    if (stored.startsWith("storage/")) {
        return `${origin}/${stored}`;
    }

    return `${origin}/storage/${stored.replace(/^\/+/, "")}`;
};
