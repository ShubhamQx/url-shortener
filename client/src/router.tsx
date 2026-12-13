import { createBrowserRouter } from "react-router";
import AuthLayout from "@/layouts/AuthLayout";
import RootLayout, { rootLoader } from "@/layouts/RootLayout";
import Home from "@/pages/Home";
import Login, { loginAction } from "@/pages/Login";
import Register, { registerAction } from "@/pages/Register";
import HydrateFallback from "@/components/HydrateFallback";
import ErrorPage from "@/pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    id: "root",
    Component: RootLayout,
    loader: rootLoader,
    errorElement: <ErrorPage/>,
    HydrateFallback: HydrateFallback,
    children: [{ index: true, Component: Home }],
  },
  {
    Component: AuthLayout,
    errorElement: <ErrorPage/>,
    children: [
      { path: "login", Component: Login, action: loginAction },
      { path: "register", Component: Register, action: registerAction },
    ],
  },
  {
    path: "*",
    element: <ErrorPage title="404" message="Page not found"/>,
  },
]);

export default router;
