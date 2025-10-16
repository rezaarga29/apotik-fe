import { Outlet } from "react-router-dom";
import { ProSidebarProvider } from "react-pro-sidebar";
import MySidebar from "../components/SideBar";

export default function UserLayout() {
  return (
    <ProSidebarProvider>
      <div className="flex">
        {/* Sidebar */}
        <MySidebar />

        {/* Content */}
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </ProSidebarProvider>
  );
}
