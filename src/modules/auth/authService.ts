import type { OwnershipProfile } from "../profile/profileSlice";
import type { AppDispatch } from "../../stores";
import { clearPortalQueries } from "../../helpers/queryClient";
import { keys } from "../../constants/config";
import { endpoints } from "../../constants/endpoints";
import { getRequest, postRequest } from "../../helpers/api";
import { httpServiceHandler } from "../../helpers/handler";
import { getData, setData } from "../../helpers/localstorage";
import { wasRefreshedFrom } from "../../helpers/sessionRefresh";
import { updateNotification } from "../../shares/shareSlice";
import { update } from "../profile/profileSlice";

function storeProfile(ownership: OwnershipProfile, dispatch: AppDispatch) {
  const {
    id,
    fullname,
    company_name,
    name,
    email,
    profile_photo,
    profile,
    roles,
    permissions,
  } = ownership;
  setData(keys.USER, {
    id,
    fullname,
    company_name,
    name,
    email,
    profile_photo,
    profile,
  });
  if (Array.isArray(roles)) setData(keys.ROLE, roles);
  if (Array.isArray(permissions)) setData(keys.PERMISSION, permissions);
  dispatch(update(ownership));
}

export const authService = {
  login: async (
    payload: { email: string; password: string },
    dispatch: AppDispatch,
  ) => {
    const response = await postRequest(endpoints.login, payload);
    if (!response) return;

    await httpServiceHandler(dispatch, response);
    if (response.status !== 200) return response;

    const { data, message, accessToken } = response.data ?? {};
    const token = data?.accessToken || data?.token || accessToken;
    const ownership = data?.ownership ?? data?.user;
    if (typeof token !== "string" || !token || !ownership?.id) {
      dispatch(
        updateNotification({
          show: true,
          detail: "The server did not return a complete session.",
          severity: "error",
          summary: "Sign-in failed",
        }),
      );
      return;
    }

    clearPortalQueries();
    setData(keys.API_TOKEN, token);
    storeProfile(ownership, dispatch);
    dispatch(
      updateNotification({
        show: true,
        detail: message,
        severity: "success",
        summary: "Login Success",
      }),
    );

    return response;
  },

  restoreProfile: async (token: string, dispatch: AppDispatch) => {
    const response = await getRequest(endpoints.me);
    const ownership = response?.data?.ownership;

    const currentToken = getData<string>(keys.API_TOKEN);

    if (
      response?.status === 200 &&
      ownership?.id &&
      currentToken &&
      (currentToken === token || wasRefreshedFrom(token))
    ) {
      storeProfile(ownership, dispatch);
    }
  },
};
