import React, { useState } from "react";
import ReusableTable, { TableColumn } from "../common/ReusableTable";

const mockWithdrawals = [
  {
    id: "w1",
    date: "2024-06-01",
    amount: 200000,
    status: "Pending",
    agent: "Agent A",
  },
  {
    id: "w2",
    date: "2024-05-28",
    amount: 500000,
    status: "Completed",
    agent: "Agent B",
  },
  {
    id: "w3",
    date: "2024-05-15",
    amount: 300000,
    status: "Rejected",
    agent: "Agent C",
  },
  {
    id: "w4",
    date: "2024-05-10",
    amount: 100000,
    status: "Completed",
    agent: "Agent A",
  },
  {
    id: "w5",
    date: "2024-05-05",
    amount: 150000,
    status: "Pending",
    agent: "Agent B",
  },
];

const statusOptions = ["All", "Pending", "Completed", "Rejected"];

const statusColors: Record<string, string> = {
  Pending: "#f59e0b",
  Completed: "#10b981",
  Rejected: "#ef4444",
};

const WithdrawalsTable: React.FC = () => {
  const [status, setStatus] = useState("All");

  const filtered = mockWithdrawals.filter(
    (w) => status === "All" || w.status === status
  );

  const columns: TableColumn[] = [
    {
      key: "date",
      label: "Date",
      align: "left",
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: "amount",
      label: "Amount",
      align: "right",
      render: (value: number) => `${value.toLocaleString()} RWF`,
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (status: string) => (
        <span
          style={{
            color: statusColors[status] || "#94a3b8",
            fontWeight: 600,
            fontSize: 11,
            padding: "2px 8px",
            borderRadius: 4,
            background: `${statusColors[status] || "#94a3b8"}20`,
          }}
        >
          {status}
        </span>
      ),
    },
    {
      key: "agent",
      label: "Agent",
      align: "left",
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #334155",
            background: "#23263a",
            color: "#fff",
            fontSize: 12,
            outline: "none",
          }}
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <ReusableTable
        title="Withdrawal History"
        columns={columns}
        data={filtered}
        emptyMessage="No withdrawals found"
        showSearch={true}
        searchPlaceholder="Search withdrawals..."
        compact={true}
        maxHeight="400px"
      />
    </div>
  );
};

export default WithdrawalsTable;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginTop: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600 }}>
          Withdrawal History
        </h3>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          style={{
            background: "#181c2f",
            color: "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 15,
          }}
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <table
        style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
            <th style={{ textAlign: "left", padding: 8 }}>Date</th>
            <th style={{ textAlign: "left", padding: 8 }}>Amount</th>
            <th style={{ textAlign: "left", padding: 8 }}>Status</th>
            <th style={{ textAlign: "left", padding: 8 }}>Agent</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((w) => (
            <tr key={w.id} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{w.date}</td>
              <td style={{ padding: 8 }}>{w.amount.toLocaleString()} RWF</td>
              <td style={{ padding: 8 }}>{w.status}</td>
              <td style={{ padding: 8 }}>{w.agent}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: 16,
          gap: 8,
        }}
      >
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{
            background: "#181c2f",
            color: page === 1 ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 16px",
            fontWeight: 500,
            fontSize: 15,
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          Prev
        </button>
        <span style={{ color: "#fff", alignSelf: "center" }}>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          style={{
            background: "#181c2f",
            color: page === totalPages ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 16px",
            fontWeight: 500,
            fontSize: 15,
            cursor: page === totalPages ? "not-allowed" : "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default WithdrawalsTable;
