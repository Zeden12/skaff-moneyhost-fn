import React from "react";
import { Outlet } from "react-router-dom";

const AgentLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-slate-900">
      <Outlet />
    </div>
  );
};

export default AgentLayout;
