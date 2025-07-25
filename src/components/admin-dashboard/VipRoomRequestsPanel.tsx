import React, { useState } from "react";
import { Clock, CheckCircle, XCircle, User } from "lucide-react";

// Mock VIP requests data
const initialRequests = [
  {
    id: 1,
    userName: "Alice M.",
    userEmail: "alice@email.com",
    date: "2025-07-10",
    status: "pending",
  },
  {
    id: 2,
    userName: "Bob K.",
    userEmail: "bob@email.com",
    date: "2025-07-11",
    status: "pending",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const VipRoomRequestsPanel: React.FC = () => {
  const [requests, setRequests] = useState(initialRequests);

  const handleApprove = (id: number) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r))
    );
  };
  const handleDeny = (id: number) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "denied" } : r))
    );
  };

  const pendingRequests = requests.filter((r) => r.status === "pending");

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        height: "fit-content",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
          VIP Room Requests
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#f59e0b",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <Clock size={16} />
          {pendingRequests.length} Pending
        </div>
      </div>
      {pendingRequests.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: 14,
            padding: "20px 0",
          }}
        >
          No pending VIP requests
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {pendingRequests.slice(0, 5).map((req) => (
            <div
              key={req.id}
              style={{
                background: "#23263a",
                borderRadius: 8,
                padding: 16,
                border: "1px solid #334155",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg, #2563eb 60%, #1e40af 100%)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 16,
                      boxShadow: "0 2px 8px #2563eb33",
                    }}
                  >
                    <User size={18} />
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#fff",
                        fontSize: 15,
                        fontWeight: 600,
                        marginBottom: 2,
                      }}
                    >
                      {req.userName}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 13 }}>
                      {req.userEmail}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    textAlign: "right",
                    color: "#60a5fa",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {req.date}
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 12,
                }}
              >
                <div
                  style={{ color: "#60a5fa", fontSize: 13, fontWeight: 500 }}
                >
                  requests VIP access
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => handleApprove(req.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 6,
                      border: "none",
                      background: "#10b981",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <CheckCircle size={12} /> Approve
                  </button>
                  <button
                    onClick={() => handleDeny(req.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 6,
                      border: "none",
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <XCircle size={12} /> Deny
                  </button>
                </div>
              </div>
            </div>
          ))}
          {pendingRequests.length > 5 && (
            <div
              style={{
                textAlign: "center",
                color: "#60a5fa",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                padding: "8px 0",
              }}
            >
              View all {pendingRequests.length} pending requests
            </div>
          )}
        </div>
      )}
      {/* Recently handled requests */}
      {requests.filter((r) => r.status !== "pending").length > 0 && (
        <div style={{ marginTop: 18 }}>
          <div
            style={{
              color: "#94a3b8",
              fontSize: 14,
              marginBottom: 6,
              fontWeight: 600,
            }}
          >
            Recently handled
          </div>
          <ul
            style={{
              color: "#cbd5e1",
              fontSize: 14,
              margin: 0,
              padding: 0,
              listStyle: "none",
            }}
          >
            {requests
              .filter((r) => r.status !== "pending")
              .map((req) => (
                <li
                  key={req.id}
                  style={{
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "#23263a",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    <User size={14} />
                  </div>
                  <span style={{ fontWeight: 600 }}>{req.userName}</span>
                  <span
                    style={{
                      color: req.status === "approved" ? "#22c55e" : "#ef4444",
                      fontWeight: 600,
                      fontSize: 13,
                      marginLeft: 6,
                    }}
                  >
                    {req.status.toUpperCase()}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default VipRoomRequestsPanel;
