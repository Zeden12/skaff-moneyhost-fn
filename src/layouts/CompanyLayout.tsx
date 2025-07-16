import React from "react";
import Sidebar from "../components/company-common/Sidebar";
import Header from "../components/company-common/Header";

const CompanyLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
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
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CompanyLayout;
