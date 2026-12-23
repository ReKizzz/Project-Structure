import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchActivity } from "./activityService";
import type { ActivityEvent } from "./activityTypes";

export const ACTIVITY_PAGE_SIZE = 10;

export interface ActivityFeedFilters {
  entityTypes?: string[];
  entityId?: string;
  date?: string;
  all?: boolean;
}

export function useActivityFeed(
  { entityTypes = [], entityId, date, all = false }: ActivityFeedFilters = {},
  enabled = true,
) {
  const entityType = [...entityTypes].sort().join(",");

  const query = useInfiniteQuery({
    queryKey: [
      "portal",
      "audit-events",
      "recent",
      entityType,
      entityId ?? "",
      date ?? "",
      all ? "all" : "own",
    ],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) =>
      fetchActivity(
        {
          per_page: ACTIVITY_PAGE_SIZE,
          cursor: pageParam,
          ...(entityType ? { entity_type: entityType } : {}),
          ...(entityId ? { entity_id: entityId } : {}),
          ...(date ? { date } : {}),
          ...(all ? { scope: "all" } : {}),
        },
        signal,
      ),
    enabled,
    staleTime: 15_000,
    getNextPageParam: (lastPage) => lastPage.next_cursor ?? undefined,
  });

  const events: ActivityEvent[] =
    query.data?.pages.flatMap((page) => page.data) ?? [];

  return { ...query, events };
}
