import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  ArrowDownLeft,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { getRecentActivity } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

interface Activity {
  type: string;
  description: string;
  amount: string;
  date: string;
}

const mockActivities: Activity[] = [
  {
    type: "Invest",
    description: "Invested in Company A",
    amount: "-500,000 RWF",
    date: "2024-06-01",
  },
  {
    type: "Interest",
    description: "Interest credited",
    amount: "+12,000 RWF",
    date: "2024-05-31",
  },
  {
    type: "Withdraw",
    description: "Withdrawal via Agent B",
    amount: "-100,000 RWF",
    date: "2024-05-28",
  },
  {
    type: "Transfer",
    description: "Sent to User X",
    amount: "-50,000 RWF",
    date: "2024-05-25",
  },
  {
    type: "Invest",
    description: "Invested in Company B",
    amount: "-200,000 RWF",
    date: "2024-05-20",
  },
];

const RecentActivityTable: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);

  const {
    data: activityData,
  } = useQuery({
    queryKey: ["recentActivity"],
    queryFn: getRecentActivity,
  });

  // Update activities when data arrives
  useEffect(() => {
    if (activityData?.success && activityData.data?.length > 0) {
      setActivities(activityData.data);
    }
  }, [activityData]);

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

  return (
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
            {activities.length}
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
          {activities.map((a, i) => (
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
              <td style={{ padding: 8 }}>{a.description}</td>
              <td style={{ padding: 8 }}>{a.amount}</td>
              <td style={{ padding: 8 }}>{a.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentActivityTable;
