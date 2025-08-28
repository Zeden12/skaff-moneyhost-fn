import React from "react";
import { Eye } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";

export interface Investment {
  id: string;
  investor: string;
  email: string;
  shareName: string;
  amountInvested: number;
  sharesOwned: number;
  dateInvested: string;
  interestEarned: number;
  nextPayout: string | null;
  status: string;
}

type Props = {
  investments: Investment[];
  onView: (investment: Investment) => void;
};

const InvestmentsTable: React.FC<Props> = ({ investments, onView }) => {
  const columns: TableColumn<Investment>[] = [
    {
      key: "investor",
      label: "Investor",
      align: "left",
      render: (value: React.ReactNode, row: Investment) => {
        const name = typeof value === "string" ? value : String(value);
        return (
          <div>
            {name}{" "}
            <span style={{ color: "#94a3b8", fontSize: 12 }}>
              ({row.email})
            </span>
          </div>
        );
      },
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
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return `RWF ${isNaN(num) ? "-" : num.toLocaleString()}`;
      },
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
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? "-" : date.toLocaleString();
      },
    },
    {
      key: "interestEarned",
      label: "Interest Earned",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return num ? `RWF ${num.toLocaleString()}` : "-";
      },
    },
    {
      key: "nextPayout",
      label: "Next Payout",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        if (!dateStr || dateStr === "null") return "-";
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
      },
    },
  ];

  const actions: TableAction<Investment>[] = [
    {
      label: "View",
      onClick: onView,
      color: "#fff",
      backgroundColor: "#2563eb",
      icon: <Eye size={16} />,
    },
  ];

  return (
    <ReusableTable<Investment>
      columns={columns}
      data={investments}
      actions={actions}
      emptyMessage="No investments found."
    />
  );
};

export default InvestmentsTable;
