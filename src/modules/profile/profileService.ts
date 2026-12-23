import type { AppDispatch } from "../../stores";
import { endpoints } from "../../constants/endpoints"
import { getRequest, postRequest } from "../../helpers/api"
import { httpServiceHandler } from "../../helpers/handler";
import { updateNotification } from "../../shares/shareSlice";
import { show, update } from "./profileSlice";

export const profileService = {
    show: async (dispatch: AppDispatch) => {
        const response = await getRequest(endpoints.profile);
        await httpServiceHandler(dispatch, response);
        if (response.status === 200) {
            dispatch(show(response.data?.ownership || response.data));
        }
        return response;
    },

    update: async (dispatch: AppDispatch, payload: Record<string, unknown> | FormData) => {
        const response = await postRequest(endpoints.profile, payload);
        await httpServiceHandler(dispatch, response);
        if (response.status === 200) {
            dispatch(update(response.data?.ownership || response.data));
            dispatch(updateNotification({
                show: true,
                summary: "Success",
                severity: "success",
                detail: response.message
            }));
        }
        return response;
    }
}
