import React from "react";
import { useNavigate } from "react-router-dom";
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
    <div style={{ display: "flex", gap: 24, marginBottom: 24 }}>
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
            padding: "16px 32px",
            fontWeight: 700,
            fontSize: 17,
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
