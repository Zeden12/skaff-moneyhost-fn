import React from "react";
// import { Eye, Trash2 } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn } from "../../types/Table";

import { CompanyShare } from "../../types/CompanyShare";

type SharesTableProps = {
  shares: CompanyShare[];
  onView: (share: CompanyShare) => void;
  onDelete: (share: CompanyShare) => void;
};

const SharesTable: React.FC<SharesTableProps> = ({
  shares,
}) => {
  const columns: TableColumn<CompanyShare>[] = [
    {
      key: "name",
      label: "Share Name",
      align: "left",
    },
    {
      key: "pricePerShare",
      label: "Price Per Share",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return `${isNaN(num) ? "0" : num.toLocaleString()} RWF`;
      },
    },
    {
      key: "interestRate",
      label: "Interest Rate",
      align: "center",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return `${isNaN(num) ? "0" : num}%`;
      },
    },
    {
      key: "totalShares",
      label: "Total Shares",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "0" : num.toLocaleString();
      },
    },
    {
      key: "availableShares",
      label: "Available",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "0" : num.toLocaleString();
      },
    },
    // {
    //   key: "investors",
    //   label: "Investors",
    //   align: "center",
    // },
    {
      key: "createdAt",
      label: "Created",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
      },
    },
  ];

  // const tableActions: TableAction<CompanyShare>[] = [
  //   {
  //     label: "View",
  //     onClick: (share: CompanyShare) => onView(share),
  //     backgroundColor: "#3b82f6",
  //     icon: <Eye size={10} />,
  //   },
  //   {
  //     label: "Delete",
  //     onClick: (share: CompanyShare) => onDelete(share),
  //     backgroundColor: "#ef4444",
  //     icon: <Trash2 size={10} />,
  //   },
  // ];

  return (
    <ReusableTable
      title="Company Shares"
      columns={columns}
      data={shares}
      // actions={tableActions}
      emptyMessage="No shares created yet"
      showSearch={true}
      searchPlaceholder="Search shares..."
      compact={true}
    />
  );
};

export default SharesTable;
