import { Outlet } from "react-router-dom";
import { SidebarAdmin } from "../components/pages/admin/SidebarAdmin";

export function AdminLayout() {
  return (
    <div className="container-fluid min-vh-100">
      <div className="row">
        <div className="col-12 col-lg-auto p-2 ">
          <SidebarAdmin />
        </div>
        <main className="col-12 col-lg p-2">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
