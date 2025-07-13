import React from "react";
import { MoreHorizontal } from "lucide-react";

interface ActivityItem {
  action: string;
  user: string;
  amount: string;
  type: "withdrawal" | "purchase" | "distribution";
}

interface RecentPlatformActivityPanelProps {
  title: string;
  activities: ActivityItem[];
}

const getActivityColor = (type: string) => {
  switch (type) {
    case "withdrawal":
      return "#f87171"; // red-400
    case "purchase":
      return "#4ade80"; // green-400
    case "distribution":
      return "#60a5fa"; // blue-400
    default:
      return "#94a3b8"; // gray-400
  }
};

const getActivityBg = (type: string) => {
  switch (type) {
    case "withdrawal":
      return "rgba(248,113,113,0.2)"; // red-500/20
    case "purchase":
      return "rgba(74,222,128,0.2)"; // green-500/20
    case "distribution":
      return "rgba(96,165,250,0.2)"; // blue-500/20
    default:
      return "rgba(148,163,184,0.2)"; // gray-400/20
  }
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case "withdrawal":
      return "\u2193";
    case "purchase":
      return "\u2191";
    case "distribution":
      return "\u2192";
    default:
      return "\u2022";
  }
};

const RecentPlatformActivityPanel: React.FC<
  RecentPlatformActivityPanelProps
> = ({ title, activities }) => {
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
        <button
          style={{
            color: "#94a3b8",
            background: "transparent",
            border: "none",
            outline: "none",
            padding: 0,
            margin: 0,
            cursor: "pointer",
            borderRadius: 6,
            transition: "color 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", rowGap: 16 }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 12,
              borderRadius: 12,
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#334155")}
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <div
              style={{ display: "flex", alignItems: "center", columnGap: 12 }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  background: getActivityBg(activity.type),
                }}
              >
                <span style={{ color: getActivityColor(activity.type) }}>
                  {getActivityIcon(activity.type)}
                </span>
              </div>
              <div>
                <div
                  style={{ color: "#d1d5db", fontSize: 14, fontWeight: 500 }}
                >
                  {activity.action}
                </div>
                <div style={{ color: "#6b7280", fontSize: 12 }}>
                  {activity.user}
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: getActivityColor(activity.type),
              }}
            >
              {activity.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPlatformActivityPanel;
