import React from "react";

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div
      style={{
        background: "#23263a",
        border: "1.5px solid #334155",
        borderRadius: 14,
        padding: "16px 14px 14px 14px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        minWidth: 140,
        minHeight: 60,
        height: 80,
        boxSizing: "border-box",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          color: "#94a3b8",
          fontSize: 13,
          fontWeight: 500,
          marginBottom: 6,
        }}
      >
        {title}
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 0.2,
        }}
      >
        {value}
      </div>
    </div>
  );
};

export default StatCard;
