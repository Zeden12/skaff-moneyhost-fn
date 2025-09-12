import React from "react";
import { Eye, ShoppingCart } from "lucide-react";
import TailwindTable from "../common/TailwindTable";
import { TableColumn, TableAction } from "../../types/Table";

import { Plan } from "../../types/UserShare";
import { ShareOpportunity } from "../../types/ShareOpportunity";

interface SharesTableProps {
  data: ShareOpportunity[];
  onInvest?: (share: ShareOpportunity) => void;
  onView?: (share: ShareOpportunity) => void;
}

const SharesTable: React.FC<SharesTableProps> = ({
  data = [],
  onInvest,
  onView,
}) => {
  const [selectedPlans, setSelectedPlans] = React.useState<
    Record<string, Plan>
  >({});

  const columns: TableColumn<ShareOpportunity>[] = [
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
      render: (value: React.ReactNode) => {
        const price = typeof value === "number" ? value : Number(value);
        return `${price.toLocaleString()} RWF`;
      },
    },
    {
      key: "plans",
      label: "Investment Plan",
      align: "right",
      render: (_: React.ReactNode, row: ShareOpportunity) => (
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
          className="px-3 py-1 rounded border border-[#334155] bg-[#23263a] text-white text-xs focus:outline-none"
        >
          <option value="">Select Plan</option>
          {(row.plans as Plan[]).map((plan, idx) => (
            <option key={idx} value={`${plan.duration}-${plan.rate}`}>
              {plan.duration} ({plan.rate}%)
            </option>
          ))}
        </select>
      ),
    },
  ];

  // ...existing code...

  // ...existing code...

  const actions = (
    share: ShareOpportunity
  ): TableAction<ShareOpportunity>[] => [
    {
      label: "View",
      onClick: () => {
        if (onView) onView(share);
      },
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    {
      label: "Invest",
      onClick: () => {
        const selectedPlan = selectedPlans[share.id];
        if (selectedPlan) {
          const idx = share.plans.findIndex(
            (plan) =>
              plan.duration === selectedPlan.duration &&
              plan.rate === selectedPlan.rate
          );
          if (onInvest) onInvest({ ...share, selectedPlanIdx: idx });
        }
      },
      backgroundColor: "#10b981",
      icon: <ShoppingCart size={10} />,
    },
  ];

  return (
    <TailwindTable
      title="Available Shares"
      columns={columns}
      data={data}
      actions={actions}
      emptyMessage="No shares available"
      showSearch={true}
      searchPlaceholder="Search shares..."
      compact={true}
    />
  );
};

export default SharesTable;
