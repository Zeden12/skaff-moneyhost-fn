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
  const padding = isMobile ? 8 : isTablet ? 12 : 16;
  const headerFontSize = isMobile ? 12 : isTablet ? 14 : 16;
  const headerMargin = isMobile ? 8 : isTablet ? 12 : 16;
  const rowGap = isMobile ? 6 : isTablet ? 10 : 12;
  const barHeight = isMobile ? 4 : isTablet ? 5 : 6;
  const labelFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const percentFontSize = isMobile ? 9 : isTablet ? 10 : 11;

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
