import { Outlet } from "react-router-dom"
import { AdminSideNavBar } from "../admin/components/AdminSideNavBar"
import AdminNavbar from "../admin/components/AdminNavbar"

function AdminLayout() {
  return (
    <div className="d-flex">
        <AdminSideNavBar />
        <div className="flex-grow-1">
            <AdminNavbar/>
            <main className="p-2">
                <Outlet />
            </main>
        </div>

    </div>
  )
}

export default AdminLayout