import React from "react";
import { MoreHorizontal } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

export interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
  compact?: boolean;
  gap?: number;
  padding?: number;
  fontSize?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive,
  chartColor,
}) => {
  const { isMobile, isTablet } = useResponsive();
  // Responsive values
  const padding = isMobile ? 6 : isTablet ? 10 : 12;
  const titleFontSize = isMobile ? 10 : 11;
  const valueFontSize = isMobile ? 14 : 16;
  const changeFontSize = isMobile ? 10 : 11;
  const iconSize = isMobile ? 12 : 14;
  const gap = isMobile ? 4 : 8;
  const accentBarHeight = isMobile ? 3 : 4;

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 8,
        padding,
        border: "1px solid #334155",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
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
          marginBottom: gap,
        }}
      >
        <h3
          style={{
            color: "#94a3b8",
            fontSize: titleFontSize,
            fontWeight: 500,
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
            width: iconSize + 4,
            height: iconSize + 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal style={{ width: iconSize, height: iconSize }} />
        </button>
      </div>
      <div style={{ marginBottom: gap }}>
        <div
          style={{
            fontSize: valueFontSize,
            fontWeight: 700,
            color: "#fff",
            marginBottom: 4,
          }}
        >
          {value}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: changeFontSize,
            color: isPositive ? "#4ade80" : "#f87171",
          }}
        >
          <span style={{ marginRight: 4 }}>
            {isPositive ? "\u2197" : "\u2198"}
          </span>
          {change}
        </div>
      </div>
      {/* Visual Accent Bar */}
      <div
        style={{
          width: "100%",
          height: accentBarHeight,
          borderRadius: accentBarHeight,
          background: chartColor,
          opacity: 0.3,
        }}
      >
        <div
          style={{
            height: accentBarHeight,
            borderRadius: accentBarHeight,
            width: "60%",
            background: chartColor,
            opacity: 0.8,
          }}
        ></div>
      </div>
    </div>
  );
};

export default StatCard;
