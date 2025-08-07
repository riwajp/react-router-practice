import { Outlet, NavLink, useNavigate } from "react-router";
import { useAuth } from "../services/auth";

export default function FarmerLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <nav className="nav">
          <NavLink to="/farmer/dashboard" className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/farmer/crops/1" className="nav-link">
            Crop #1
          </NavLink>
          <button className="button mt-4" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
