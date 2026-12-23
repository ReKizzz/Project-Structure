import { configureStore } from "@reduxjs/toolkit";
import shareSlice from "./shares/shareSlice";
import dashboardSlice from "./modules/dashboard/dashboardSlice";
import profileSlice from "./modules/profile/profileSlice";

export const stores = configureStore({
  reducer: {
    share: shareSlice,
    dashboard: dashboardSlice,
    profile: profileSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof stores.getState>;
export type AppDispatch = typeof stores.dispatch;
