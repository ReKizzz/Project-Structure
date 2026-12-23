import axios from "axios";
import { keys } from "../constants/config";
import { baseURL, endpoints } from "../constants/endpoints";
import { getData, setData } from "./localstorage";

let pending: Promise<string | null> | null = null;
let rotatedFrom: string | null = null;

function readAccessToken(body: any): string | null {
  const payload = body?.data ?? body;
  const token = payload?.accessToken ?? payload?.token;
  return typeof token === "string" && token.length > 0 ? token : null;
}

/**
 * Ask the API for a new access token. Only one request runs at a time so
 * parallel 401 responses do not rotate the refresh token twice.
 */
export const refreshSession = (): Promise<string | null> => {
  if (pending) return pending;

  const previous = getData<string>(keys.API_TOKEN);
  rotatedFrom = null;

  pending = axios
    .post(`${baseURL}/portal/v1/${endpoints.refreshToken}`, null, {
      withCredentials: true,
      headers: { Accept: "application/json" },
    })
    .then((response) => {
      const token = readAccessToken(response.data);
      if (!token) return null;
      rotatedFrom = previous;
      setData(keys.API_TOKEN, token);
      return token;
    })
    .catch(() => null)
    .finally(() => {
      pending = null;
    });

  return pending;
};

/** True when the stored token was replaced by a refresh that started with `token`. */
export const wasRefreshedFrom = (token: string): boolean =>
  rotatedFrom !== null && rotatedFrom === token;
