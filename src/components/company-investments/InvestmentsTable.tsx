import React from "react";
import { Eye } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";

type Investment = {
  id: string;
  investor: string;
  email: string;
  shareName: string;
  amountInvested: number;
  sharesOwned: number;
  dateInvested: string;
  interestEarned?: number;
  nextPayout?: string | null;
  status: string;
};

type Props = {
  investments: Investment[];
  onView: (investment: Investment) => void;
};

const InvestmentsTable: React.FC<Props> = ({ investments, onView }) => {
  const columns: TableColumn[] = [
    {
      key: "investor",
      label: "Investor",
      align: "left",
      render: (value: string, row: Investment) => (
        <div>
          {value}{" "}
          <span style={{ color: "#94a3b8", fontSize: 12 }}>({row.email})</span>
        </div>
      ),
    },
    {
      key: "shareName",
      label: "Share Name",
      align: "left",
    },
    {
      key: "amountInvested",
      label: "Amount Invested",
      align: "right",
      render: (value: number) => `RWF ${value.toLocaleString()}`,
    },
    {
      key: "sharesOwned",
      label: "Shares Owned",
      align: "right",
    },
    {
      key: "dateInvested",
      label: "Date Invested",
      align: "left",
      render: (value: string) => new Date(value).toLocaleString(),
    },
    {
      key: "interestEarned",
      label: "Interest Earned",
      align: "right",
      render: (value: number | undefined) =>
        value ? `RWF ${value.toLocaleString()}` : "-",
    },
    {
      key: "nextPayout",
      label: "Next Payout",
      align: "left",
      render: (value: string | null) =>
        value ? new Date(value).toLocaleDateString() : "-",
    },
  ];

  const actions: TableAction[] = [
    {
      label: "View",
      onClick: onView,
      color: "#fff",
      backgroundColor: "#2563eb",
      icon: <Eye size={16} />,
    },
  ];

  return (
    <ReusableTable
      columns={columns}
      data={investments}
      actions={actions}
      emptyMessage="No investments found."
    />
  );
};

export default InvestmentsTable;
