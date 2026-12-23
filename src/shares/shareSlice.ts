import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { notificationOptions } from "../constants/config";

export type FieldErrors = Record<string, string[]>;
export interface PortalNotification {
  show?: boolean;
  summary?: string | null;
  detail?: string | null;
  severity?: "error" | "success" | "info" | "warn";
  sticky?: boolean;
  life?: number;
  closable?: boolean;
  icon?: string;
}

const shareSlice = createSlice({
  name: "share",
  initialState: {
    notification: {
      ...notificationOptions,
      summary: null,
      detail: null,
    } as PortalNotification,
    errors: null as FieldErrors | null,
    showSidebar: false,
    sidebarCollapsed: false,
    statusFilter: "ALL",
  },
  reducers: {
    updateNotification: (state, action: PayloadAction<PortalNotification>) => {
      state.notification = {
        ...notificationOptions,
        ...action.payload,
      };
      return state;
    },
    updateError: (state, action: PayloadAction<FieldErrors | null>) => {
      state.errors = action.payload;
      return state;
    },
    sidebarToggle: (state) => {
      state.showSidebar = !state.showSidebar;
      return state;
    },
    sidebarCollapseToggle: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      return state;
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
      return state;
    },
  },
});

export const {
  updateNotification,
  updateError,
  sidebarToggle,
  sidebarCollapseToggle,
  setStatusFilter
} = shareSlice.actions;
export default shareSlice.reducer;
