/**
 * Resolve total records from a portal list response body.
 * After httpResponseHandler, `response.data` is either:
 * - paginated: { data: [...], meta: { total }, links }
 * - plain array (legacy)
 */
export const paginateTotal = (payload: unknown[] | { data?: unknown[]; meta?: { total?: number }; total?: number } | null | undefined) => {
    if (payload == null) return 0;
    if (Array.isArray(payload)) return payload.length;

    const metaTotal = Number(payload?.meta?.total);
    if (Number.isFinite(metaTotal) && metaTotal >= 0) {
        return metaTotal;
    }

    const directTotal = Number(payload?.total);
    if (Number.isFinite(directTotal) && directTotal >= 0) {
        return directTotal;
    }

    if (Array.isArray(payload?.data)) {
        return payload.data.length;
    }


    return 0;
};
