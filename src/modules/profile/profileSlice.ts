import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { keys } from "../../constants/config";
import { getData } from "../../helpers/localstorage";

export interface OwnershipProfile {
    id?: string;
    fullname?: string;
    company_name?: string;
    name?: string;
    email?: string;
    profile_photo?: string | null;
    profile?: { image?: string } | null;
    ownership_type?: string;
    registration_no?: string;
    nrc_no?: string;
    passport_no?: string;
    phone_number?: string;
    roles?: string[];
    permissions?: string[];
    [key: string]: string | string[] | { image?: string } | null | undefined;
}

function readCachedProfile(): OwnershipProfile | null {
    const stored = getData(keys.USER);

    try {
        // Previous versions stored a JSON string inside the JSON cache entry.
        const profile = typeof stored === 'string' ? JSON.parse(stored) : stored;
        return profile && typeof profile === 'object' && !Array.isArray(profile) ? profile : null;
    } catch {
        return null;
    }
}

const profileSlice = createSlice({
    name: 'profile',
    initialState: () => ({ profile: readCachedProfile() }),
    reducers: {
        update: (state, action: PayloadAction<OwnershipProfile | null>) => {
            state.profile = action.payload;
            return state;
        },
        show: (state, action: PayloadAction<OwnershipProfile | null>) => {
            state.profile = action.payload;
            return state;
        }
    }
});

export const { update, show } = profileSlice.actions;
export default profileSlice.reducer;
