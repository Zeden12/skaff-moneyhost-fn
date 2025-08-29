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
  daysRemaining: number; // include days remaining for table display
};

const SharesTable: React.FC<{
  data: Share[];
  onInvest?: (share: Share & { selectedPlan: Plan }) => void;
  onView?: (share: Share) => void;
}> = ({ data = [], onInvest, onView }) => {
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
      key: "daysRemaining",
      label: "Days Remaining",
      align: "center",
      render: (value: number) => value,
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
            onClick: (share: Share) => onInvest(share),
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
