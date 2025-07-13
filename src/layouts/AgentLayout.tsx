import React from "react";

const AgentLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div style={{ minHeight: "100vh", width: "100vw", background: "#0f172a" }}>
      {children}
    </div>
  );
};

export default AgentLayout;
