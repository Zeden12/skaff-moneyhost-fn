import React from "react";
import { DeleteConfirmationOtpModal } from "../admin-common/OtpModal";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
};

type AgentTableProps = {
  agents: Agent[];
  onViewProfile: (agent: Agent) => void;
  onEnable: (agent: Agent) => void;
  onDisable: (agent: Agent) => void;
  onDelete: (agent: Agent) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

// Base button styles
const buttonBase = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s",
  marginRight: 8,
};

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 600);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

const AgentTable: React.FC<AgentTableProps> = ({
  agents,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const isMobile = useIsMobile();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [agentToDelete, setAgentToDelete] = React.useState<Agent | null>(null);

  const content = isMobile ? (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {agents.map((agent) => (
        <div
          key={agent.id}
          style={{
            background: "#1e293b",
            borderRadius: 12,
            padding: 20,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            border: "1px solid #334155",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontWeight: 600, color: "#fff", fontSize: 17 }}>
            {agent.name}
          </div>
          <div style={{ color: "#60a5fa", fontSize: 15 }}>{agent.email}</div>
          <div style={{ color: "#a78bfa", fontSize: 15 }}>
            Location: {agent.location}
          </div>
          <div
            style={{
              color: statusColors[agent.status],
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
          </div>
          <div
            style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}
          >
            <button
              style={{
                ...buttonBase,
                background: "#3b82f6",
                color: "#fff",
              }}
              onClick={() => onViewProfile(agent)}
            >
              View
            </button>

            {agent.status === "disabled" ? (
              <button
                style={{
                  ...buttonBase,
                  background: "#10b981",
                  color: "#fff",
                }}
                onClick={() => onEnable(agent)}
              >
                Enable
              </button>
            ) : (
              <button
                style={{
                  ...buttonBase,
                  background: "#ef4444",
                  color: "#fff",
                }}
                onClick={() => onDisable(agent)}
              >
                Disable
              </button>
            )}
            <button
              style={{
                ...buttonBase,
                background: "#334155",
                color: "#fff",
              }}
              onClick={() => {
                setAgentToDelete(agent);
                setShowDeleteModal(true);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 900, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>Name</th>
            <th style={{ textAlign: "left", padding: 12 }}>Email</th>
            <th style={{ textAlign: "left", padding: 12 }}>Location</th>
            <th style={{ textAlign: "left", padding: 12 }}>Status</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((agent) => (
            <tr
              key={agent.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>{agent.name}</td>
              <td style={{ padding: 12 }}>{agent.email}</td>
              <td style={{ padding: 12 }}>{agent.location}</td>
              <td style={{ padding: 12 }}>
                <span
                  style={{
                    color: statusColors[agent.status],
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                >
                  {agent.status}
                </span>
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={{
                      ...buttonBase,
                      background: "#3b82f6",
                      color: "#fff",
                    }}
                    onClick={() => onViewProfile(agent)}
                  >
                    View
                  </button>

                  {agent.status === "disabled" ? (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#10b981",
                        color: "#fff",
                      }}
                      onClick={() => onEnable(agent)}
                    >
                      Enable
                    </button>
                  ) : (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#ef4444",
                        color: "#fff",
                      }}
                      onClick={() => onDisable(agent)}
                    >
                      Disable
                    </button>
                  )}
                  <button
                    style={{
                      ...buttonBase,
                      background: "#334155",
                      color: "#fff",
                    }}
                    onClick={() => {
                      setAgentToDelete(agent);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      {content}
      {/* OTP Delete Modal */}
      {showDeleteModal && agentToDelete && (
        <DeleteConfirmationOtpModal
          entityName={`agent ${agentToDelete.name}`}
          onConfirm={() => {
            onDelete(agentToDelete);
            setShowDeleteModal(false);
            setAgentToDelete(null);
          }}
          onClose={() => {
            setShowDeleteModal(false);
            setAgentToDelete(null);
          }}
        />
      )}
    </>
  );
};

export default AgentTable;
