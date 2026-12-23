import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "./handler";
import { getRequest, type QueryParams } from "./api";
import {
  listOptions,
  listRecords,
  optionLabel,
  type LookupPage,
} from "./listOptions";
import { paginateTotal } from "./paginate";
import { queryClient } from "./queryClient";

export interface TableRow {
  id: string;
  [field: string]: any;
}

type ListBody =
  | TableRow[]
  | {
      data: TableRow[];
      total?: number;
      status_counts?: Record<string, number>;
      last_page?: number;
      meta?: { total?: number; last_page?: number };
    };

export class PortalQueryError extends Error {
  readonly status: number;

  constructor(status: number, message?: string) {
    super(message || "Unable to load records.");
    this.status = status;
    this.name = "PortalQueryError";
  }
}

function ensureSuccess<T>(response: ApiResponse<T> | undefined) {
  if (response?.status !== 200) {
    throw new PortalQueryError(response?.status ?? 0, response?.message);
  }
  return response;
}

function cleanParams(params?: QueryParams) {
  return Object.fromEntries(
    Object.entries(params ?? {}).filter(([, value]) => value != null),
  );
}

export function tableKey(endpoint: string, params: QueryParams) {
  return ["portal", endpoint, "table", cleanParams(params)] as const;
}

export function usePortalTable(endpoint: string, params: QueryParams) {
  const query = useQuery({
    queryKey: tableKey(endpoint, params),
    staleTime: 60_000,
    queryFn: async ({ signal }) => {
      const { data } = ensureSuccess(
        await getRequest<ListBody>(endpoint, params, signal),
      );
      return {
        rows: Array.isArray(data) ? data : (data?.data ?? []),
        total: paginateTotal(data),
        counts: Array.isArray(data) ? undefined : data?.status_counts,
      };
    },
  });
  return {
    rows: query.data?.rows ?? [],
    total: query.data?.total ?? 0,
    counts: query.data?.counts,
    loading: query.isFetching,
    failed: query.isError,
    refresh: (nextParams: QueryParams = params) =>
      queryClient.invalidateQueries({
        queryKey: tableKey(endpoint, nextParams),
        exact: true,
      }),
  };
}

export function usePortalRecord(endpoint: string, id?: string) {
  return useQuery({
    queryKey: ["portal", endpoint, "detail", id],
    enabled: Boolean(id),
    queryFn: async ({ signal }) =>
      ensureSuccess(await getRequest<TableRow>(endpoint + "/" + id, {}, signal))
        .data,
  });
}

// Dependent dropdowns need the full rows, including the parent IDs on every page.
export function usePortalRecords(
  endpoint: string,
  params: QueryParams = {},
  enabled = true,
) {
  return useQuery({
    queryKey: ["portal", endpoint, "records", cleanParams(params)],
    staleTime: 60_000,
    enabled,
    queryFn: async ({ signal }) => {
      const { rows } = await listRecords<TableRow>(async (page) =>
        ensureSuccess(
          await getRequest<LookupPage<TableRow>>(
            endpoint,
            { ...params, ...page },
            signal,
          ),
        ),
      );
      return rows;
    },
  });
}

export function getLookup<T = unknown>(
  endpoint: string,
  params?: QueryParams,
): Promise<ApiResponse<T>> {
  return queryClient
    .fetchQuery({
      queryKey: ["portal", endpoint, "lookup", cleanParams(params)],
      staleTime: 5 * 60_000,
      queryFn: async ({ signal }) =>
        ensureSuccess(await getRequest<T>(endpoint, params, signal)),
    })
    .catch((error: unknown) => {
      if (!(error instanceof PortalQueryError)) {
        return { status: 0, data: undefined as T };
      }
      return {
        status: error.status,
        message: error.message,
        data: undefined as T,
      };
    });
}

export function getLookupOptions(endpoint: string, params?: QueryParams) {
  return queryClient
    .fetchQuery({
      queryKey: ["portal", endpoint, "options", cleanParams(params)],
      staleTime: 5 * 60_000,
      queryFn: async ({ signal }) => {
        const result = await listOptions((page) =>
          getRequest<LookupPage>(endpoint, { ...params, ...page }, signal),
        );
        if (result.error) throw new LookupOptionsError(result.options);
        return result;
      },
    })
    .catch((error: unknown) => ({
      options: error instanceof LookupOptionsError ? error.options : [],
      error: true,
    }));
}

class LookupOptionsError extends Error {
  readonly options: Awaited<ReturnType<typeof listOptions>>["options"];

  constructor(options: Awaited<ReturnType<typeof listOptions>>["options"]) {
    super("Unable to load all choices.");
    this.options = options;
  }
}

export function usePortalLookup(
  endpoint: string,
  params: QueryParams,
): Record<string, string> {
  const { data } = useQuery({
    queryKey: ["portal", endpoint, "lookup", cleanParams(params)],
    staleTime: 5 * 60_000,
    queryFn: async ({ signal }) =>
      ensureSuccess(await getRequest<LookupPage>(endpoint, params, signal)),
  });
  const body = data?.data;
  const records = Array.isArray(body) ? body : (body?.data ?? []);
  return Object.fromEntries(
    records.map((row) => [row.id, optionLabel(row) ?? row.id]),
  );
}
