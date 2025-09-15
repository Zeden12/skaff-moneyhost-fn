import React from "react";
import { Outlet } from "react-router-dom";

const AgentLayout: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", width: "100vw", background: "#0f172a" }}>
      <Outlet />
    </div>
  );
};

export default AgentLayout;
