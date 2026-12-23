import { endpoints } from "../../constants/endpoints";
import { getRequest, type QueryParams } from "../../helpers/api";
import type { ActivityPage } from "./activityTypes";

const emptyPage = (perPage: number): ActivityPage => ({
    data: [],
    per_page: perPage,
    next_cursor: null,
    prev_cursor: null,
});

export async function fetchActivity(params: QueryParams, signal?: AbortSignal): Promise<ActivityPage> {
    const response = await getRequest<ActivityPage>(endpoints.auditEventsRecent, params, signal);
    if (response.status !== 200) throw new Error(response.message || "Unable to load activities.");
    const page = response.data;

    if (!page || !Array.isArray(page.data)) {
        return emptyPage(Number(params.per_page ?? 10));
    }

    return page;
}
