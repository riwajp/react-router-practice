import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../services/auth";

export default function AgronomistLayout() {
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
          <NavLink to="/agronomist/dashboard" className="nav-link">
            Dashboard
          </NavLink>
          <button className="button mt-4" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>
      <div className="main-content">
        <h2 className="dashboard-title">Agronomist Area</h2>
        <Outlet />
      </div>
    </div>
  );
}
