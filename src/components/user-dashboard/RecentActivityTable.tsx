import React from "react";
import {
  TrendingUp,
  DollarSign,
  ArrowDownLeft,
  ArrowUpRight,
  Star,
} from "lucide-react";

const mockActivities = [
  {
    type: "Invest",
    desc: "Invested in Company A",
    amount: "-500,000 RWF",
    date: "2024-06-01",
  },
  {
    type: "Interest",
    desc: "Interest credited",
    amount: "+12,000 RWF",
    date: "2024-05-31",
  },
  {
    type: "Withdraw",
    desc: "Withdrawal via Agent B",
    amount: "-100,000 RWF",
    date: "2024-05-28",
  },
  {
    type: "Transfer",
    desc: "Sent to User X",
    amount: "-50,000 RWF",
    date: "2024-05-25",
  },
  {
    type: "Invest",
    desc: "Invested in Company B",
    amount: "-200,000 RWF",
    date: "2024-05-20",
  },
];

const typeIcon = (type: string) => {
  switch (type) {
    case "Invest":
      return (
        <TrendingUp size={16} color="#2563eb" style={{ marginRight: 4 }} />
      );
    case "Interest":
      return <Star size={16} color="#f59e0b" style={{ marginRight: 4 }} />;
    case "Withdraw":
      return (
        <ArrowDownLeft size={16} color="#ef4444" style={{ marginRight: 4 }} />
      );
    case "Transfer":
      return (
        <ArrowUpRight size={16} color="#10b981" style={{ marginRight: 4 }} />
      );
    default:
      return (
        <DollarSign size={16} color="#94a3b8" style={{ marginRight: 4 }} />
      );
  }
};

const badgeStyle = {
  display: "inline-block",
  padding: "2px 10px",
  borderRadius: 8,
  fontSize: 12,
  fontWeight: 600,
  background: "#23263a",
  color: "#60a5fa",
  marginRight: 8,
};

const RecentActivityTable: React.FC = () => (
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
        Recent Activity
        <span
          style={{
            ...badgeStyle,
            background: "#1e40af",
            color: "#fff",
            marginLeft: 8,
          }}
        >
          {mockActivities.length}
        </span>
      </h3>
    </div>
    <table
      style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
    >
      <thead>
        <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
          <th style={{ textAlign: "left", padding: 8 }}>Type</th>
          <th style={{ textAlign: "left", padding: 8 }}>Description</th>
          <th style={{ textAlign: "left", padding: 8 }}>Amount</th>
          <th style={{ textAlign: "left", padding: 8 }}>Date</th>
        </tr>
      </thead>
      <tbody>
        {mockActivities.map((a, i) => (
          <tr key={i} style={{ borderTop: "1px solid #334155" }}>
            <td
              style={{
                padding: 8,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {typeIcon(a.type)}
              <span
                style={{
                  ...badgeStyle,
                  background: "#23263a",
                  color: "#60a5fa",
                  marginRight: 0,
                }}
              >
                {a.type}
              </span>
            </td>
            <td style={{ padding: 8 }}>{a.desc}</td>
            <td style={{ padding: 8 }}>{a.amount}</td>
            <td style={{ padding: 8 }}>{a.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default RecentActivityTable;
