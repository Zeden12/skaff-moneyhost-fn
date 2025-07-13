import React from "react";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
};

type AgentProfileModalProps = {
  agent: Agent;
  onClose: () => void;
};

const AgentProfileModal: React.FC<AgentProfileModalProps> = ({
  agent,
  onClose,
}) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 32,
          minWidth: 340,
          color: "#fff",
          maxWidth: 480,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
          Agent Profile
        </h2>
        <div style={{ marginBottom: 10 }}>
          <b>Name:</b> {agent.name}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Email:</b> {agent.email}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Location:</b> {agent.location}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Status:</b> {agent.status}
        </div>
      </div>
    </div>
  );
};

export default AgentProfileModal;
