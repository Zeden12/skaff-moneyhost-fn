import React from "react";
import { Wallet, TrendingUp, Clock, Users } from "lucide-react";

const cardData = [
  {
    label: "Total Received",
    value: "1,500,000 Rwf",
    icon: <TrendingUp size={28} color="#10b981" />,
    onClick: () => alert("View received details"),
  },
  {
    label: "Pending Deposits",
    value: "5 Pending",
    icon: <Wallet size={28} color="#6366f1" />,
    onClick: () => alert("View pending deposits"),
  },
  {
    label: "Pending Withdrawals",
    value: "7 Pending",
    icon: <Clock size={28} color="#f59e42" />,
    onClick: () => alert("View pending withdrawals"),
  },
  {
    label: "Served Users",
    value: "125 served users",
    icon: <Users size={28} color="#f472b6" />,
    onClick: () => alert("View served users"),
  },
];

const StatCards: React.FC = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 24,
    }}
  >
    {cardData.map((card, i) => (
      <button
        key={i}
        onClick={card.onClick}
        style={{
          background: "#181c2f",
          borderRadius: 16,
          padding: 24,
          minWidth: 0,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: 80,
          border: "none",
          cursor: "pointer",
          transition: "box-shadow 0.2s, background 0.2s",
          boxShadow: "0 2px 8px 0 rgba(30,41,59,0.10)",
          outline: "none",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#23263a")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#181c2f")}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 8,
          }}
        >
          {card.icon}
          <span style={{ color: "#94a3b8", fontSize: 15, fontWeight: 500 }}>
            {card.label}
          </span>
        </div>
        <div
          style={{ color: "#fff", fontSize: 22, fontWeight: 700, marginTop: 8 }}
        >
          {card.value}
        </div>
      </button>
    ))}
  </div>
);

export default StatCards;
