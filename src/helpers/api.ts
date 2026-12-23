import axios from "axios";
import http from "../constants/axios";
import { httpErrorHandler, httpResponseHandler, type ApiResponse, type PostResponse } from "./handler";
import { invalidatePortalQueries } from "./queryInvalidation";

export type QueryParams = Record<string, string | number | boolean | null | undefined>;
export type PageParams = QueryParams & {
    page: number;
    per_page: number;
    columns?: string;
    search?: string;
    order?: string;
    sort?: string;
    start_date?: string;
    end_date?: string;
    status?: string;
};

export const getRequest = async <T = any>(path: string, params?: QueryParams, signal?: AbortSignal): Promise<ApiResponse<T>> => {
    try {
        const query = new URLSearchParams();
        for (const [key, value] of Object.entries(params ?? {})) {
            if (value != null) query.set(key, String(value));
        }
        const url = query.toString() ? `${path}?${query}` : path;
        return httpResponseHandler(await http.get(url, { signal }));
    } catch (error) {
        if (axios.isCancel(error) || signal?.aborted) throw error;
        return httpErrorHandler(error);
    }
};

export const postRequest = async <T = any>(path: string, payload: unknown): Promise<PostResponse<T>> => {
    try {
        const response = await http.post(path, payload);
        if (response.status >= 200 && response.status < 300) invalidatePortalQueries(path);
        return { status: response.status, data: response.data, message: response.data?.message };
    } catch (error) {
        const failure = httpErrorHandler(error);
        const response = axios.isAxiosError(error) ? error.response : undefined;
        return { ...failure, data: response?.data };
    }
};

export const putRequest = async <T = any>(path: string, payload: unknown): Promise<ApiResponse<T>> => {
    try {
        const result = await http.put(path, payload);
        if (result.status >= 200 && result.status < 300) invalidatePortalQueries(path);
        return httpResponseHandler(result);
    } catch (error) {
        return httpErrorHandler(error);
    }
};

export const delRequest = async (path: string): Promise<ApiResponse<unknown>> => {
    try {
        const result = await http.delete(path);
        if (result.status >= 200 && result.status < 300) invalidatePortalQueries(path);
        return httpResponseHandler(result);
    } catch (error) {
        return httpErrorHandler(error);
    }
};
