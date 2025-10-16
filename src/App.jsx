import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  redirect,
} from "react-router-dom";
import Login from "./pages/profile/Login";
import RoleBasedDashboard from "./components/RoleBasedDashboard";
import UserLayout from "./components/UserLayout";

const router = createBrowserRouter([
  {
    element: <UserLayout />,
    loader: () => {
      if (!localStorage.token || !localStorage.user) {
        return redirect("/login");
      }
      return null;
    },
    children: [
      {
        path: "/",
        element: <RoleBasedDashboard />,
      },
      {
        path: "*",
        element: <div className="text-center p-96">404 Page Not Found</div>,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
    loader: () => {
      if (localStorage.token && localStorage.user) {
        return redirect("/");
      }
      return null;
    },
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
