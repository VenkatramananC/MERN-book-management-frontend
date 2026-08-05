import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const Sidebar = () => {
  const { isAuth } = useAuth();

  if (!isAuth) {
    return null;
  }

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Venkat Dashboard</h3>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/books"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          Manage Books
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;