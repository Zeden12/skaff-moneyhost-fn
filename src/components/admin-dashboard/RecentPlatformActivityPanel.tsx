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
      return "↓";
    case "purchase":
      return "↑";
    case "distribution":
      return "→";
    default:
      return "•";
  }
};

const RecentPlatformActivityPanel: React.FC<
  RecentPlatformActivityPanelProps
> = ({ title, activities }) => {
  const { isMobile, isTablet } = useResponsive();
  const padding = isMobile ? 8 : isTablet ? 12 : 16;
  const headerFontSize = isMobile ? 12 : isTablet ? 14 : 16;
  const headerMargin = isMobile ? 8 : isTablet ? 12 : 16;
  const rowGap = isMobile ? 6 : isTablet ? 10 : 12;
  const avatarSize = isMobile ? 14 : isTablet ? 16 : 20;
  const iconFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const labelFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const userFontSize = isMobile ? 8 : isTablet ? 9 : 10;
  const amountFontSize = isMobile ? 10 : isTablet ? 11 : 12;

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 8,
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
        <MoreHorizontal
          style={{
            color: "#94a3b8",
            cursor: "pointer",
            width: avatarSize,
            height: avatarSize,
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", rowGap }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `${isMobile ? 6 : 8}px 0`,
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", columnGap: 8 }}
            >
              <div
                style={{
                  width: avatarSize,
                  height: avatarSize,
                  borderRadius: "50%",
                  background: getActivityBg(activity.type),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: getActivityColor(activity.type),
                  fontSize: iconFontSize,
                  fontWeight: "bold",
                }}
              >
                {getActivityIcon(activity.type)}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    color: "#d1d5db",
                    fontSize: labelFontSize,
                    fontWeight: 500,
                  }}
                >
                  {activity.action}
                </div>
                <div style={{ color: "#94a3b8", fontSize: userFontSize }}>
                  {activity.user}
                </div>
              </div>
            </div>
            <div
              style={{
                color: getActivityColor(activity.type),
                fontSize: amountFontSize,
                fontWeight: 600,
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
