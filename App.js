import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminShell from "./layout/AdminShell";

// Pages (NEW names)
import UserListPage from "./pages/UserListPage";
import UserCreatePage from "./pages/UserCreatePage";
import RolePage from "./pages/RolePage";

function DashboardHome() {
  return (
    <div style={{ background: "#fff", padding: 16, borderRadius: 16, border: "1px solid #e5e7eb" }}>
      <h2 style={{ marginTop: 0 }}>📊 Dashboard</h2>
      <p>Welcome! Use sidebar submenu to navigate (Users → List/Create/Roles).</p>
    </div>
  );
}

function SettingsPage() {
  return (
    <div style={{ background: "#fff", padding: 16, borderRadius: 16, border: "1px solid #e5e7eb" }}>
      <h2 style={{ marginTop: 0 }}>⚙️ Settings</h2>
      <p>Settings page placeholder.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ background: "#fff", padding: 16, borderRadius: 16, border: "1px solid #e5e7eb" }}>
      <h2 style={{ marginTop: 0 }}>404</h2>
      <p>Page not found.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Admin Layout */}
        <Route element={<AdminShell />}>
          <Route path="/dashboard" element={<DashboardHome />} />

          {/* Users submenu routes */}
          <Route path="/users/list" element={<UserListPage />} />
          <Route path="/users/create" element={<UserCreatePage />} />
          <Route path="/users/roles" element={<RolePage />} />

          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
