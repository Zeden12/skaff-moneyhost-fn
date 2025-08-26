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
