import React from "react";
import { Clock, ArrowRight } from "lucide-react";

const mockWithdrawals = [
  {
    agent: "Agent A",
    amount: "100,000 RWF",
    status: "Pending",
    date: "2024-06-10",
  },
  {
    agent: "Agent B",
    amount: "50,000 RWF",
    status: "Pending",
    date: "2024-06-08",
  },
];

const badgeStyle = {
  display: "inline-block",
  padding: "2px 10px",
  borderRadius: 8,
  fontSize: 12,
  fontWeight: 600,
  background: "#f59e0b22",
  color: "#f59e0b",
  marginLeft: 8,
};

const PendingWithdrawalsPanel: React.FC = () => (
  <div
    style={{
      background: "#23263a",
      borderRadius: 12,
      padding: 24,
      marginBottom: 24,
      border: "1px solid #334155",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 18,
      }}
    >
      <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
        Pending Withdrawals
        <span style={badgeStyle}>{mockWithdrawals.length}</span>
      </h3>
      <Clock size={18} color="#f59e0b" />
    </div>
    {mockWithdrawals.length === 0 ? (
      <div
        style={{
          color: "#94a3b8",
          textAlign: "center",
          fontSize: 14,
          padding: "20px 0",
        }}
      >
        No pending withdrawals
      </div>
    ) : (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {mockWithdrawals.map((w, i) => (
          <div
            key={i}
            style={{
              background: "#1e293b",
              borderRadius: 8,
              padding: 16,
              border: "1px solid #334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>
                {w.agent}
              </div>
              <div
                style={{
                  color: "#60a5fa",
                  fontSize: 13,
                  fontWeight: 500,
                  marginTop: 2,
                }}
              >
                Amount: <span style={{ color: "#fff" }}>{w.amount}</span>
              </div>
              <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 2 }}>
                Date: {w.date}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  ...badgeStyle,
                  background: "#f59e0b22",
                  color: "#f59e0b",
                  marginLeft: 0,
                }}
              >
                {w.status}
              </span>
              <ArrowRight size={18} color="#94a3b8" />
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default PendingWithdrawalsPanel;
 