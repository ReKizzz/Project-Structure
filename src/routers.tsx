import { createBrowserRouter } from "react-router-dom";
import { DefaultLayout } from "./layouts/default";
import { NotFound } from "./layouts/default/pages/NotFound";
import { BlankTemplate } from "./layouts/default/pages/BlankTemplate";
import { Login } from "./modules/auth/entry/Login";
import { dashbardRoutes } from "./modules/dashboard/dashboardRoutes";
import { profileRoutes } from "./modules/profile/profileRoutes";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    errorElement: <NotFound />,
    children: [...dashbardRoutes, ...profileRoutes],
  },
  {
    path: "auth",
    element: <BlankTemplate />,
    errorElement: <NotFound />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
]);
