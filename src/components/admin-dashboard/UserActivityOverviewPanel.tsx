import React from "react";
import { ChevronDown } from "lucide-react";

interface ActivityItem {
  label: string;
  color: string;
  percentage: number;
}

interface UserActivityOverviewPanelProps {
  title: string;
  activities: ActivityItem[];
}

const UserActivityOverviewPanel: React.FC<UserActivityOverviewPanelProps> = ({
  title,
  activities,
}) => {
  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
          {title}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            columnGap: 8,
            color: "#94a3b8",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: 14 }}>Last Month</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", rowGap: 16 }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{ display: "flex", flexDirection: "column", rowGap: 8 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "#d1d5db", fontSize: 14, fontWeight: 500 }}>
                {activity.label}
              </span>
              <span style={{ color: "#94a3b8", fontSize: 12 }}>
                {activity.percentage}%
              </span>
            </div>
            <div
              style={{
                width: "100%",
                background: "#334155",
                borderRadius: 8,
                height: 8,
              }}
            >
              <div
                style={{
                  height: 8,
                  borderRadius: 8,
                  width: `${activity.percentage}%`,
                  background: activity.color,
                  transition: "width 0.3s",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserActivityOverviewPanel;
