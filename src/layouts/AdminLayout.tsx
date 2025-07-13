import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/admin-common/Header";
import Sidebar from "../components/admin-common/Sidebar";

//admin sidebar and header layout
const AdminLayout: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#fff" }}>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Header />
          <main style={{ flex: 1, padding: 24, overflowY: "auto" }}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
