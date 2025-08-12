import React from "react";
import { Eye, Trash2 } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";

type Share = {
  id: string;
  name: string;
  pricePerShare: number;
  interestRate: number;
  totalShares: number;
  availableShares: number;
  investors: number;
  createdAt: string;
};

type SharesTableProps = {
  shares: Share[];
  onView: (share: Share) => void;
  onDelete: (share: Share) => void;
};

const SharesTable: React.FC<SharesTableProps> = ({
  shares,
  onView,
  onDelete,
}) => {
  const columns: TableColumn[] = [
    {
      key: "name",
      label: "Share Name",
      align: "left",
    },
    {
      key: "pricePerShare",
      label: "Price Per Share",
      align: "right",
      render: (value: number) => `${value.toLocaleString()} RWF`,
    },
    {
      key: "interestRate",
      label: "Interest Rate",
      align: "center",
      render: (value: number) => `${value}%`,
    },
    {
      key: "totalShares",
      label: "Total Shares",
      align: "right",
      render: (value: number) => value.toLocaleString(),
    },
    {
      key: "availableShares",
      label: "Available",
      align: "right",
      render: (value: number) => value.toLocaleString(),
    },
    {
      key: "investors",
      label: "Investors",
      align: "center",
    },
    {
      key: "createdAt",
      label: "Created",
      align: "left",
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  const tableActions: TableAction[] = [
    {
      label: "View",
      onClick: (share: Share) => onView(share),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    {
      label: "Delete",
      onClick: (share: Share) => onDelete(share),
      backgroundColor: "#ef4444",
      icon: <Trash2 size={10} />,
    },
  ];

  return (
    <ReusableTable
      title="Company Shares"
      columns={columns}
      data={shares}
      actions={tableActions}
      emptyMessage="No shares created yet"
      showSearch={true}
      searchPlaceholder="Search shares..."
      compact={true}
    />
  );
};

export default SharesTable;
