import { endpoints } from "../constants/endpoints";
import { getRequest } from "./api";

const toOptions = (items: { label: string; value: string; key: string }[]) => {
    if (!Array.isArray(items)) return [];

    return items
        .map((item) => {
            if (typeof item === "string") {
                return { label: item, value: item };
            }
            if (item && typeof item === "object") {
                const value = item.value ?? item.key ?? item.label;
                const label = item.label ?? item.value ?? item.key;
                if (value == null || label == null) return null;
                return { label: String(label), value: String(value) };
            }
            return null;
        })
        .filter(Boolean);
};

/**
 * Load general status options for Dropdowns (ACTIVE, DISABLE, ...).
 * Portal status API: GET status?type=general
 */
export const generalStatus = async () => {
    try {
        const response = await getRequest(endpoints.status, { type: "general" });
        if (response.status !== 200) return [];

        // httpResponseHandler exposes API `data` only: { general: ["ACTIVE", ...] }
        return toOptions(response.data?.general);
    } catch (error) {
        console.log(error);
        return [];
    }
};
