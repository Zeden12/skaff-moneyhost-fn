import React from "react";
import { MoreHorizontal } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  chartColor?: string;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  chartColor = "#2563eb",
  icon,
}) => {
  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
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
          marginBottom: 16,
        }}
      >
        <h3
          style={{ color: "#94a3b8", fontSize: 14, fontWeight: 500, margin: 0 }}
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
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      <div>
        {icon && (
          <div style={{ marginBottom: 12, color: chartColor }}>{icon}</div>
        )}
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#fff",
            marginBottom: 4,
          }}
        >
          {value}
        </div>
        {change && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 14,
              color: isPositive ? "#4ade80" : "#f87171",
            }}
          >
            <span style={{ marginRight: 4 }}>
              {isPositive ? "\u2197" : "\u2198"}
            </span>
            {change}
          </div>
        )}
      </div>
      {/* Visual Accent Bar */}
      <div
        style={{
          width: "100%",
          height: 8,
          borderRadius: 8,
          background: chartColor,
          opacity: 0.3,
          marginTop: 16,
        }}
      >
        <div
          style={{
            height: 8,
            borderRadius: 8,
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
