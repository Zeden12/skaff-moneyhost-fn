import React, { useState } from "react";

const initialPendingDeposits = [
  { name: "Alice Smith", amount: "50,000 rwf" },
  { name: "Bob Brown", amount: "75,000 rwf" },
  { name: "Maria Garcia", amount: "120,000 rwf" },
];

const PendingDepositsCard: React.FC = () => {
  const [pending, setPending] = useState(initialPendingDeposits);

  const handleConfirm = (row: any) => {
    setPending(pending.filter((r) => r !== row));
    alert(`Deposit confirmed for ${row.name}`);
  };

  return (
    <div
      style={{
        background: "#181c2f",
        borderRadius: 16,
        padding: 20,
        flex: 1,
        minWidth: 0,
        marginTop: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: 15 }}>
          Pending deposits
        </span>
        <button
          style={{
            color: "#6366f1",
            background: "none",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          View all pending
        </button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ color: "#94a3b8", fontSize: 13, textAlign: "left" }}>
              <th style={{ padding: "6px 0" }}>Name</th>
              <th style={{ padding: "6px 0" }}>Amount</th>
              <th style={{ padding: "6px 0" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((row, i) => (
              <tr key={i} style={{ color: "#fff", fontSize: 15 }}>
                <td style={{ padding: "6px 0" }}>{row.name}</td>
                <td style={{ padding: "6px 0" }}>{row.amount}</td>
                <td style={{ padding: "6px 0" }}>
                  <button
                    style={{
                      background: "#10b981",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "6px 16px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: 14,
                    }}
                    onClick={() => handleConfirm(row)}
                  >
                    Confirm
                  </button>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  style={{
                    color: "#94a3b8",
                    textAlign: "center",
                    padding: 16,
                  }}
                >
                  No pending deposits
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PendingDepositsCard;
