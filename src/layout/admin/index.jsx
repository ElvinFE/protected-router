import { Outlet } from "react-router"
import AdminNavbar from "./adminNavbar"


function AdminLayout() {
  return (
    <div>
      <AdminNavbar/>
      <Outlet/>
    </div>
  )
}

export default AdminLayout