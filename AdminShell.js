import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SidebarWithSubmenu from "../navigation/SidebarWithSubmenu";
import "../styles/sidebarSubmenu.css";

function AdminShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // ✅ route change par mobile sidebar auto-close
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // ✅ ESC press se close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="shell">
      {/* ✅ Overlay only for mobile */}
      <div
        className={`sb-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <SidebarWithSubmenu
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main */}
      <div className="shell-main">
        <header className="shell-top">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            ☰
          </button>

          <h3 className="shell-title">Admin Dashboard</h3>

          <div className="shell-right">
            <span className="shell-pill">Role: Admin</span>
          </div>
        </header>

        <div className="shell-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminShell;
