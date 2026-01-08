import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "../styles/sidebarSubmenu.css";

function SidebarWithSubmenu({ isOpen, onClose }) {
  const [usersOpen, setUsersOpen] = useState(false);
  const location = useLocation();

  // ✅ If user is on /users/* route, submenu auto-open
  useEffect(() => {
    if (location.pathname.startsWith("/users/")) {
      setUsersOpen(true);
    }
  }, [location.pathname]);

  return (
    <aside className={`sb ${isOpen ? "open" : ""}`}>
      <div className="sb-brand">
        <div className="sb-logo">TF</div>
        <div>
          <div className="sb-title">Technofern</div>
          <div className="sb-sub">Admin Panel</div>
        </div>

        {/* ✅ Close button only visible on mobile */}
        <button className="sb-close" onClick={onClose} aria-label="Close sidebar">
          ✕
        </button>
      </div>

      <nav className="sb-menu">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "sb-item active" : "sb-item")}
        >
          <span className="sb-left">
            <span className="sb-ico">📊</span> Dashboard
          </span>
          <span className="sb-right">›</span>
        </NavLink>

        {/* USERS DROPDOWN */}
        <div className="sb-dropdown">
          <button
            className="sb-item sb-toggle"
            onClick={() => setUsersOpen((p) => !p)}
            type="button"
          >
            <span className="sb-left">
              <span className="sb-ico">👥</span> Users
            </span>
            <span className={`arrow ${usersOpen ? "up" : ""}`}>▾</span>
          </button>

          {usersOpen && (
            <div className="sb-submenu">
              <NavLink
                to="/users/list"
                className={({ isActive }) =>
                  isActive ? "sb-subitem active" : "sb-subitem"
                }
              >
                User List
              </NavLink>

              <NavLink
                to="/users/create"
                className={({ isActive }) =>
                  isActive ? "sb-subitem active" : "sb-subitem"
                }
              >
                Create User
              </NavLink>

              <NavLink
                to="/users/roles"
                className={({ isActive }) =>
                  isActive ? "sb-subitem active" : "sb-subitem"
                }
              >
                Roles
              </NavLink>
            </div>
          )}
        </div>

        <NavLink
          to="/settings"
          className={({ isActive }) => (isActive ? "sb-item active" : "sb-item")}
        >
          <span className="sb-left">
            <span className="sb-ico">⚙️</span> Settings
          </span>
          <span className="sb-right">›</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default SidebarWithSubmenu;
