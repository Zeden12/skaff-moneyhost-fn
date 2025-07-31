import React from "react";
import { ChevronDown } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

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
  const { isMobile, isTablet } = useResponsive();
  const padding = isMobile ? 10 : 24;
  const headerFontSize = isMobile ? 13 : 18;
  const headerMargin = isMobile ? 10 : 24;
  const rowGap = isMobile ? 8 : 16;
  const barHeight = isMobile ? 5 : 8;
  const labelFontSize = isMobile ? 11 : 14;
  const percentFontSize = isMobile ? 10 : 12;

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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            columnGap: 8,
            color: "#94a3b8",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: percentFontSize + 2 }}>Last Month</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", rowGap }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{ display: "flex", flexDirection: "column", rowGap: 6 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  color: "#d1d5db",
                  fontSize: labelFontSize,
                  fontWeight: 500,
                }}
              >
                {activity.label}
              </span>
              <span style={{ color: "#94a3b8", fontSize: percentFontSize }}>
                {activity.percentage}%
              </span>
            </div>
            <div
              style={{
                width: "100%",
                background: "#334155",
                borderRadius: barHeight,
                height: barHeight,
              }}
            >
              <div
                style={{
                  height: barHeight,
                  borderRadius: barHeight,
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
