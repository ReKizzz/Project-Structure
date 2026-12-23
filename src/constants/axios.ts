import axios from "axios";
import { getData } from "../helpers/localstorage";
import { refreshSession } from "../helpers/sessionRefresh";
import { keys } from "./config";
import { baseURL } from "./endpoints";

const http = axios.create({
  baseURL: `${baseURL}/portal/v1`,
  withCredentials: true,
});

http.interceptors.request.use(
  (config) => {
    const token = getData<string>(keys.API_TOKEN);

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
      config.headers.set("Accept", "application/json");
    }

    // Let the browser set multipart boundary for FormData bodies
    if (typeof FormData !== "undefined" && config.data instanceof FormData) {
      if (config.headers && typeof config.headers.delete === "function") {
        config.headers.delete("Content-Type");
      } else if (config.headers) {
        delete config.headers["Content-Type"];
        delete config.headers["content-type"];
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

const skipRefreshUrls = ["auth/login", "auth/refresh-token"];

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = axios.isAxiosError(error) ? error.config : undefined;
    const url = String(request?.url ?? "");
    const retried = Boolean(
      (request as { __sessionRetried?: boolean } | undefined)?.__sessionRetried,
    );

    if (
      !request ||
      error?.response?.status !== 401 ||
      retried ||
      skipRefreshUrls.some((path) => url.includes(path))
    ) {
      return Promise.reject(error);
    }

    (request as { __sessionRetried?: boolean }).__sessionRetried = true;
    const token = await refreshSession();

    if (!token) return Promise.reject(error);

    // The request interceptor reads the new token from storage.
    return http(request);
  },
);

export default http;
