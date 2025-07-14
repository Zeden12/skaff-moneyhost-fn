import React from "react";
import { X } from "lucide-react";

type AgentBalance = {
  id: string;
  agentEmail: string;
  agentName: string;
  currentBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  dailyTransactions: {
    id: string;
    type: "deposit" | "withdrawal";
    amount: number;
    timestamp: string;
    description: string;
  }[];
};

type Props = {
  agent: AgentBalance | null;
  isOpen: boolean;
  onClose: () => void;
};

const AgentBalanceModal: React.FC<Props> = ({ agent, isOpen, onClose }) => {
  if (!isOpen || !agent) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getTransactionColor = (type: "deposit" | "withdrawal") => {
    return type === "deposit" ? "#10b981" : "#ef4444";
  };

  const getTransactionIcon = (type: "deposit" | "withdrawal") => {
    return type === "deposit" ? "↗" : "↘";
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
              Agent Balance Details
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
              }}
            >
              {agent.agentName} ({agent.agentEmail})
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

        {/* Balance Summary Cards */}
        <div
          style={{
            padding: "24px 24px 0 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #334155",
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
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {formatCurrency(agent.currentBalance)}
            </div>
          </div>

          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #334155",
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
              Total Deposits
            </div>
            <div
              style={{
                color: "#10b981",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {formatCurrency(agent.totalDeposits)}
            </div>
          </div>

          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #334155",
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
              Total Withdrawals
            </div>
            <div
              style={{
                color: "#ef4444",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {formatCurrency(agent.totalWithdrawals)}
            </div>
          </div>
        </div>

        {/* Daily Transactions */}
        <div
          style={{
            padding: "24px 24px 24px 24px",
            maxHeight: "400px",
            overflowY: "auto",
          }}
        >
          <h3
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            Today's Transactions
          </h3>

          {agent.dailyTransactions.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 20px",
                color: "#94a3b8",
                fontSize: 16,
              }}
            >
              No transactions today
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {agent.dailyTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  style={{
                    background: "#23263a",
                    borderRadius: 8,
                    padding: 16,
                    border: "1px solid #334155",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: getTransactionColor(transaction.type),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 18,
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <div
                        style={{
                          color: "#fff",
                          fontSize: 14,
                          fontWeight: 600,
                          marginBottom: 4,
                        }}
                      >
                        {transaction.description}
                      </div>
                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: 12,
                        }}
                      >
                        {formatDate(transaction.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      color: getTransactionColor(transaction.type),
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {transaction.type === "deposit" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentBalanceModal;
