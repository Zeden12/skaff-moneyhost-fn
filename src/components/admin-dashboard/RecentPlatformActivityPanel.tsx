import React from "react";
import { MoreHorizontal } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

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
  const { isMobile, isTablet } = useResponsive();
  const padding = isMobile ? 10 : 24;
  const headerFontSize = isMobile ? 13 : 18;
  const headerMargin = isMobile ? 10 : 24;
  const rowGap = isMobile ? 8 : 16;
  const avatarSize = isMobile ? 16 : 24;
  const iconFontSize = isMobile ? 11 : 14;
  const labelFontSize = isMobile ? 11 : 14;
  const userFontSize = isMobile ? 9 : 12;
  const amountFontSize = isMobile ? 11 : 14;

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding,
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
          marginBottom: headerMargin,
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: headerFontSize,
            fontWeight: 600,
            margin: 0,
          }}
        >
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
            width: isMobile ? 18 : 24,
            height: isMobile ? 18 : 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal
            style={{ width: isMobile ? 13 : 18, height: isMobile ? 13 : 18 }}
          />
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", rowGap }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: isMobile ? 6 : 12,
              borderRadius: 12,
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#334155")}
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                columnGap: isMobile ? 6 : 12,
              }}
            >
              <div
                style={{
                  width: avatarSize,
                  height: avatarSize,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: iconFontSize,
                  background: getActivityBg(activity.type),
                }}
              >
                <span style={{ color: getActivityColor(activity.type) }}>
                  {getActivityIcon(activity.type)}
                </span>
              </div>
              <div>
                <div
                  style={{
                    color: "#d1d5db",
                    fontSize: labelFontSize,
                    fontWeight: 500,
                  }}
                >
                  {activity.action}
                </div>
                <div style={{ color: "#6b7280", fontSize: userFontSize }}>
                  {activity.user}
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: amountFontSize,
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
