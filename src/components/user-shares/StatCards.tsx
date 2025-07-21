import React from "react";

const statCards = [
  {
    title: "Total Shares Owned",
    value: "350",
    color: "#a78bfa",
  },
  {
    title: "Total Invested",
    value: "2,500,000 RWF",
    color: "#2563eb",
  },
  {
    title: "Interest Earned",
    value: "120,000 RWF",
    color: "#10b981",
  },
];

const StatCards: React.FC = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 24,
      marginBottom: 28,
    }}
  >
    {statCards.map((card, i) => (
      <div
        key={i}
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 24,
          border: `2px solid ${card.color}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            color: card.color,
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          {card.title}
        </div>
        <div style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
          {card.value}
        </div>
      </div>
    ))}
  </div>
);

export default StatCards;
