import axios from "axios";
import { keys } from "../constants/config";
import { updateError, updateNotification, type FieldErrors, type PortalNotification } from "../shares/shareSlice";
import type { AppDispatch } from "../stores";
import { getData, removeData } from "./localstorage";
import { clearPortalQueries } from "./queryClient";

export interface PostResponse<T = any> {
    status: number;
    data: T;
    message?: string;
    error?: unknown;
    notification?: PortalNotification;
}

export interface ApiResponse<T> {
    status: number;
    data: T;
    message?: string;
    error?: unknown;
    notification?: PortalNotification;
}

export function payloadHandler<T, K extends keyof T>(
    payload: T, value: T[K], field: K, update: (payload: T) => void,
) {
    update({ ...payload, [field]: value });
}

function failedResponse(status: number, message?: string, error?: unknown): ApiResponse<never> {
    const notification: PortalNotification | undefined = status === 0
        ? { show: true, severity: "error", summary: "Network Error!", detail: "Please check internet connection" }
        : [400, 403, 404, 500].includes(status)
            ? { show: true, severity: "warn", summary: "Error Message", detail: message }
            : undefined;
    return { status, data: undefined as never, message, error, notification };
}

export function httpErrorHandler(error: unknown): ApiResponse<never> {
    const request = axios.isAxiosError(error) ? error : undefined;
    const response = request?.response;
    if (!response) return failedResponse(0, error instanceof Error ? error.message : undefined);

    if (response.status === 401) {
        const authorization = request?.config?.headers.get("Authorization");
        const token = getData<string>(keys.API_TOKEN);
        if (!authorization || authorization === `Bearer ${token}`) {
            clearPortalQueries();
            removeData(keys.API_TOKEN);
            removeData(keys.USER);
            removeData(keys.PERMISSION);
            removeData(keys.ROLE);
            if (!window.location.pathname.startsWith("/auth/login")) {
                window.location.assign("/auth/login");
            }
        }
    }

    return failedResponse(response.status, response.data?.message, response.data?.errors ?? response.data?.data);
}

export const httpResponseHandler = <T>(result: PostResponse<{ data: T; message?: string }>): ApiResponse<T> => ({
    status: result.status,
    data: result.data?.data,
    message: result.data?.message ?? result.message,
    error: result.data && typeof result.data === "object" && "errors" in result.data ? result.data.errors : result.error,
    notification: result.notification,
});

function fieldErrors(value: unknown): FieldErrors {
    if (!value || typeof value !== "object") return {};
    return Object.fromEntries(Object.entries(value).flatMap(([key, messages]) => {
        if (typeof messages === "string") return [[key, [messages]]];
        if (Array.isArray(messages)) return [[key, messages.filter((message): message is string => typeof message === "string")]];
        return [];
    }));
}

export async function httpServiceHandler<T>(dispatch: AppDispatch, response: ApiResponse<T> | PostResponse | undefined) {
    dispatch(updateError(null));
    if (!response) {
        dispatch(updateNotification(failedResponse(0).notification ?? {}));
        return response;
    }
    if ("notification" in response && response.notification) {
        dispatch(updateNotification(response.notification));
    }
    if (response.status === 422) {
        const body = response.data as { data?: unknown; errors?: unknown } | undefined;
        dispatch(updateError(fieldErrors(body?.errors ?? ("error" in response ? response.error : undefined) ?? body?.data)));
    }
    return response;
}
