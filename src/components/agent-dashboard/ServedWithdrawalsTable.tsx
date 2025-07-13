import React from "react";

const ServedWithdrawalsTable: React.FC = () => (
  <div
    style={{
      background: "#181c2f",
      borderRadius: 16,
      padding: 20,
      flex: 1,
      minWidth: 0,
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
        Served withdrawals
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
        View all history
      </button>
    </div>
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ color: "#94a3b8", fontSize: 13, textAlign: "left" }}>
            <th style={{ padding: "6px 0" }}>Name</th>
            <th style={{ padding: "6px 0" }}>Amount</th>
            <th style={{ padding: "6px 0" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            { name: "John Doe", amount: "100,000 rwf", status: "Appraised" },
            { name: "Jane Doe", amount: "120,000 rwf", status: "Appraised" },
            { name: "Simon Loe", amount: "140,000 rwf", status: "Appraised" },
            { name: "Devon Lane", amount: "80,000 rwf", status: "Appraised" },
          ].map((row, i) => (
            <tr key={i} style={{ color: "#fff", fontSize: 15 }}>
              <td style={{ padding: "6px 0" }}>{row.name}</td>
              <td style={{ padding: "6px 0" }}>{row.amount}</td>
              <td style={{ padding: "6px 0" }}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ServedWithdrawalsTable;
