import React from "react";
import { X, TrendingUp, TrendingDown, Wallet } from "lucide-react";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
  balance?: number;
};

type AgentProfileModalProps = {
  agent: Agent;
  onClose: () => void;
};

const AgentProfileModal: React.FC<AgentProfileModalProps> = ({
  agent,
  onClose,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Mock balance data (in real app, this would come from the backend)
  const balanceData = {
    currentBalance: agent.balance || 0,
    totalDeposits: (agent.balance || 0) + 500000,
    totalWithdrawals: 300000,
    todayDeposits: 150000,
    todayWithdrawals: 75000,
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 0,
          maxWidth: 800,
          width: "100%",
          maxHeight: "90vh",
          overflow: "hidden",
          border: "1px solid #334155",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 24px 0 24px",
            borderBottom: "1px solid #334155",
            paddingBottom: 20,
          }}
        >
          <div>
            <h2
              style={{
                color: "#fff",
                fontSize: 24,
                fontWeight: 700,
                margin: 0,
                marginBottom: 4,
              }}
            >
              Agent Profile & Balance
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
              }}
            >
              {agent.name} ({agent.email})
            </p>
          </div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
              color: "#94a3b8",
            cursor: "pointer",
              padding: 8,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#334155";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = "#94a3b8";
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            padding: "24px 24px 0 24px",
            maxHeight: "calc(90vh - 100px)",
            overflowY: "auto",
          }}
        >
          {/* Profile Information */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              marginBottom: 24,
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 600,
                margin: "0 0 16px 0",
              }}
            >
              Profile Information
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Name
                </div>
                <div
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {agent.name}
                </div>
              </div>
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Email
                </div>
                <div
                  style={{
                    color: "#60a5fa",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {agent.email}
                </div>
              </div>
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Location
                </div>
                <div
                  style={{
                    color: "#a78bfa",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {agent.location}
                </div>
              </div>
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Status
                </div>
                <div
                  style={{
                    color: agent.status === "enabled" ? "#10b981" : "#ef4444",
                    fontSize: 16,
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                >
                  {agent.status}
                </div>
              </div>
            </div>
          </div>

          {/* Balance Information */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              marginBottom: 24,
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 600,
                margin: "0 0 16px 0",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Wallet size={20} />
              Balance Information
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 16,
              }}
            >
              <div
                style={{
                  background: "#1e293b",
                  borderRadius: 6,
                  padding: 16,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  Current Balance
                </div>
                <div
                  style={{
                    color: "#fff",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {formatCurrency(balanceData.currentBalance)}
                </div>
              </div>
              <div
                style={{
                  background: "#1e293b",
                  borderRadius: 6,
                  padding: 16,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <TrendingUp size={16} />
                  Total Deposits
                </div>
                <div
                  style={{
                    color: "#10b981",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {formatCurrency(balanceData.totalDeposits)}
                </div>
                <div
                  style={{
                    color: "#10b981",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  +{formatCurrency(balanceData.todayDeposits)} today
                </div>
              </div>
              <div
                style={{
                  background: "#1e293b",
                  borderRadius: 6,
                  padding: 16,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <TrendingDown size={16} />
                  Total Withdrawals
                </div>
                <div
                  style={{
                    color: "#ef4444",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {formatCurrency(balanceData.totalWithdrawals)}
                </div>
                <div
                  style={{
                    color: "#ef4444",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  +{formatCurrency(balanceData.todayWithdrawals)} today
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 600,
                margin: "0 0 16px 0",
              }}
            >
              Today's Summary
            </h3>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#10b981",
                  }}
                />
                <span style={{ color: "#94a3b8", fontSize: 14 }}>
                  Deposits: {formatCurrency(balanceData.totalDeposits)}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#ef4444",
                  }}
                />
                <span style={{ color: "#94a3b8", fontSize: 14 }}>
                  Withdrawals: {formatCurrency(balanceData.totalWithdrawals)}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#3b82f6",
                  }}
                />
                <span style={{ color: "#94a3b8", fontSize: 14 }}>
                  Balance: {formatCurrency(balanceData.currentBalance)}
                </span>
        </div>
        </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default AgentProfileModal;
