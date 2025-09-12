import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, DollarSign, Repeat } from "lucide-react";

const actions = [
  {
    label: "Buy Shares",
    icon: <ShoppingCart />,
    to: "/user/shares",
    color: "#2563eb",
  },
  {
    label: "Sell Shares",
    icon: <DollarSign />,
    to: "/user/shares?tab=my",
    color: "#3b82f6",
  },
  {
    label: "Transfer Funds",
    icon: <Repeat />,
    to: "/user/transfer",
    color: "#a78bfa",
  },
];

const QuickActions = ({ compact = false }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-2 sm:gap-4 my-2 items-stretch">
      <button
        onClick={() => navigate("/user/wallet")}
        className="flex items-center justify-center font-semibold text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg px-2 py-2 sm:px-4 sm:py-3 shadow transition-all duration-200 w-full sm:w-auto mb-2 sm:mb-0 text-sm sm:text-base"
      >
        <DollarSign size={compact ? 16 : 22} className="mr-2" />
        Deposit
      </button>
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => navigate(action.to)}
          className="flex items-center justify-center font-semibold text-white rounded-lg px-2 py-2 sm:px-4 sm:py-3 shadow transition-all duration-200 w-full sm:w-auto mb-2 sm:mb-0 text-sm sm:text-base"
          style={{ background: action.color }}
        >
          {React.cloneElement(action.icon, {
            size: compact ? 16 : 22,
            className: "mr-2",
          })}
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
