import type { RouteObject } from "react-router-dom";
import { paths } from "../../constants/paths";
import { ProfileView } from "./views/ProfileView";

export const profileRoutes: RouteObject[] = [
  {
    id: "profile",
    path: paths.profile,
    element: <ProfileView />,
    loader: () => ({
      breadcrumbs: [
        { label: "Dashboard", url: paths.dashboard },
        { label: "Profile", url: paths.profile },
      ],
    }),
  },
];
