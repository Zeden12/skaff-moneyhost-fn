import React, { useState } from "react";
import { Clock, CheckCircle, XCircle, User } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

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
  const { isMobile } = useResponsive();

  const padding = isMobile ? 10 : 24;
  const headerFontSize = isMobile ? 13 : 18;
  const headerMargin = isMobile ? 10 : 20;
  const cardGap = isMobile ? 8 : 16;
  const cardPadding = isMobile ? 10 : 16;
  const cardFontSize = isMobile ? 12 : 14;
  const avatarSize = isMobile ? 24 : 36;
  const avatarFontSize = isMobile ? 12 : 16;
  const buttonFontSize = isMobile ? 10 : 12;
  const buttonPadding = isMobile ? "4px 8px" : "6px 12px";
  const iconSize = isMobile ? 10 : 12;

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
        padding,
        border: "1px solid #334155",
        height: "fit-content",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: headerMargin,
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: headerFontSize,
            fontWeight: 600,
            margin: 0,
          }}
        >
          VIP Room Requests
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#f59e0b",
            fontSize: cardFontSize,
            fontWeight: 600,
          }}
        >
          <Clock size={iconSize + 2} />
          {pendingRequests.length} Pending
        </div>
      </div>
      {pendingRequests.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: cardFontSize,
            padding: isMobile ? "10px 0" : "20px 0",
          }}
        >
          No pending VIP requests
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: cardGap }}>
          {pendingRequests.slice(0, 5).map((req) => (
            <div
              key={req.id}
              style={{
                background: "#23263a",
                borderRadius: 8,
                padding: cardPadding,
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
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: isMobile ? 8 : 12,
                  }}
                >
                  <div
                    style={{
                      width: avatarSize,
                      height: avatarSize,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg, #2563eb 60%, #1e40af 100%)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: avatarFontSize,
                      boxShadow: "0 2px 8px #2563eb33",
                    }}
                  >
                    <User size={iconSize + 8} />
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#fff",
                        fontSize: cardFontSize + 1,
                        fontWeight: 600,
                        marginBottom: 2,
                      }}
                    >
                      {req.userName}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: cardFontSize }}>
                      {req.userEmail}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    textAlign: "right",
                    color: "#60a5fa",
                    fontSize: cardFontSize,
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
                  style={{
                    color: "#60a5fa",
                    fontSize: cardFontSize,
                    fontWeight: 500,
                  }}
                >
                  requests VIP access
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => handleApprove(req.id)}
                    style={{
                      padding: buttonPadding,
                      borderRadius: 6,
                      border: "none",
                      background: "#10b981",
                      color: "#fff",
                      fontSize: buttonFontSize,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <CheckCircle size={iconSize} /> Approve
                  </button>
                  <button
                    onClick={() => handleDeny(req.id)}
                    style={{
                      padding: buttonPadding,
                      borderRadius: 6,
                      border: "none",
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: buttonFontSize,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <XCircle size={iconSize} /> Deny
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
                fontSize: cardFontSize,
                fontWeight: 500,
                cursor: "pointer",
                padding: isMobile ? "4px 0" : "8px 0",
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
              fontSize: cardFontSize,
              marginBottom: 6,
              fontWeight: 600,
            }}
          >
            Recently handled
          </div>
          <ul
            style={{
              color: "#cbd5e1",
              fontSize: cardFontSize,
              margin: 0,
              padding: 0,
              listStyle: "none",
            }}
          >
            {requests
              .filter((r) => r.status !== "pending")
              .map((r) => (
                <li
                  key={r.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "#23263a",
                    borderRadius: 10,
                    padding: cardPadding,
                    marginBottom: cardGap,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: avatarSize,
                        height: avatarSize,
                        borderRadius: "50%",
                        background: "#334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: avatarFontSize,
                        color: "#94a3b8",
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      {getInitials(r.userName)}
                    </div>
                    <div>
                      <div
                        style={{
                          color: "#fff",
                          fontSize: cardFontSize,
                          fontWeight: 600,
                        }}
                      >
                        {r.userName}
                      </div>
                      <div
                        style={{ color: "#94a3b8", fontSize: cardFontSize - 2 }}
                      >
                        {r.userEmail}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      color: r.status === "approved" ? "#22c55e" : "#ef4444",
                      fontWeight: 700,
                    }}
                  >
                    {r.status.toUpperCase()}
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
