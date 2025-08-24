import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart, DollarSign, Repeat } from "lucide-react";

const actions = [
  {
    label: "Buy Shares",
    icon: <ShoppingCart size={22} />,
    to: "/user/shares",
    color: "#2563eb",
  },
  {
    label: "Sell Shares",
    icon: <DollarSign size={22} />,
    to: "/user/shares?tab=my",
    color: "#3b82f6", // Changed to a blue shade
  },
  {
    label: "Transfer Funds",
    icon: <Repeat size={22} />,
    to: "/user/transfer",
    color: "#a78bfa",
  },
];

const QuickActions: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 8 }}
    >
      <button
        onClick={() => navigate("/user/deposit")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#10b981",
          color: "#fff",
          border: "none",
          borderRadius: 12,
          padding: "12px 24px",
          fontWeight: 700,
          fontSize: 15,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          transition: "background 0.2s, box-shadow 0.2s",
          outline: "none",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#059669")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#10b981")}
      >
        <DollarSign size={22} />
        Deposit
      </button>
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => navigate(action.to)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: action.color,
            color: "#fff",
            border: "none",
            borderRadius: 12,
            padding: "12px 24px",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            transition: "background 0.2s, box-shadow 0.2s",
            outline: "none",
          }}
        >
          {action.icon}
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
