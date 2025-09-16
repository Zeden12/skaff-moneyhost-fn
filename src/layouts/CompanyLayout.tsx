import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/company-common/Sidebar";
import Header from "../components/company-common/Header";

const CompanyLayout: React.FC = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <div style={{ display: "flex", width: "100%" }}>
        <Sidebar />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            width: "100%",
            marginLeft: "280px",
            transition: "margin-left 0.2s",
          }}
        >
          <Header />
          <main
            style={{
              flex: 1,
              padding: 0,
              overflowY: "auto",
              overflowX: "hidden",
              width: "100%",
              minWidth: 0,
            }}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default CompanyLayout;
