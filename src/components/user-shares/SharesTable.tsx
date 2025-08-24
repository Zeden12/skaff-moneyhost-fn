import React from "react";
import { Eye, ShoppingCart } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";

type Plan = { duration: string; rate: number };
type Share = {
  id: string;
  company: string;
  available: number;
  price: number;
  plans: Plan[];
};

const SharesTable: React.FC<{
  data: Share[];
  onInvest?: (share: Share & { selectedPlan: Plan }) => void;
  onView?: (share: Share) => void;
}> = ({ data = [], onInvest, onView }) => {
  const [selectedPlans, setSelectedPlans] = React.useState<
    Record<string, Plan>
  >({});

  const columns: TableColumn[] = [
    {
      key: "company",
      label: "Company",
      align: "left",
    },
    {
      key: "available",
      label: "Available",
      align: "left",
    },
    {
      key: "price",
      label: "Price/Share",
      align: "left",
      render: (value: number) => `${value.toLocaleString()} RWF`,
    },
    {
      key: "plans",
      label: "Investment Plan",
      align: "right",
      render: (plans: Plan[], row: Share) => (
        <select
          value={
            selectedPlans[row.id]
              ? `${selectedPlans[row.id].duration}-${
                  selectedPlans[row.id].rate
                }`
              : ""
          }
          onChange={(e) => {
            const [duration, rate] = e.target.value.split("-");
            setSelectedPlans((prev) => ({
              ...prev,
              [row.id]: { duration, rate: parseFloat(rate) },
            }));
          }}
          style={{
            padding: "6px 12px",
            borderRadius: 4,
            border: "1px solid #334155",
            background: "#23263a",
            color: "#fff",
            fontSize: 11,
            outline: "none",
          }}
        >
          <option value="">Select Plan</option>
          {plans.map((plan, idx) => (
            <option key={idx} value={`${plan.duration}-${plan.rate}`}>
              {plan.duration} ({plan.rate}%)
            </option>
          ))}
        </select>
      ),
    },
  ];

  const tableActions: TableAction[] = [
    ...(onView
      ? [
          {
            label: "View",
            onClick: (share: Share) => onView(share),
            backgroundColor: "#3b82f6",
            icon: <Eye size={10} />,
          },
        ]
      : []),
    ...(onInvest
      ? [
          {
            label: "Invest",
            onClick: (share: Share) => {
              const selectedPlan = selectedPlans[share.id];
              if (selectedPlan) {
                onInvest({ ...share, selectedPlan });
              }
            },
            backgroundColor: "#10b981",
            icon: <ShoppingCart size={10} />,
          },
        ]
      : []),
  ];

  return (
    <ReusableTable
      title="Available Shares"
      columns={columns}
      data={data}
      actions={tableActions}
      emptyMessage="No shares available"
      showSearch={true}
      searchPlaceholder="Search shares..."
      compact={true}
    />
  );
};

export default SharesTable;
