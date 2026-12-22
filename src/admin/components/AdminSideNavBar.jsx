import { NavLink } from "react-bootstrap"
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export const AdminSideNavBar = () => {
    const { user } = useSelector((state) => state.userState);

    const isAdmin = user?.role === "admin" ? true : false;
    const isAdminOrSeller = user?.role === "admin" || user?.role === "seller" ? true : false;

    return (
        <div
            className="bg-dark text-white p-3"
            style={{ width: "250px", minHeight: "100vh" }}
        >
            <h4 className="mb-4">Admin Panel</h4>
            <ul className="nav flex-column gap-2">
                <li>
                    <NavLink as={Link} to="/admin/" className="nav-link text-white">
                        Dashboard
                    </NavLink>
                </li>
                {isAdmin && (
                    <li>
                        <NavLink as={Link} to="/admin/users" className="nav-link text-white">
                            List Users
                        </NavLink>
                    </li>
                )}

                {isAdminOrSeller && (
                    <li>
                        <NavLink as={Link} to="/products/list" className="nav-link text-white">
                            List Products
                        </NavLink>
                    </li>
                )}



            </ul>

        </div>
    )
}
