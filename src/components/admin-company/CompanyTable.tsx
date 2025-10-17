import React from "react";
import { Eye, Edit, Trash2 } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";

import type { AdminCompany } from "../../types/AdminCompany";

type Company = AdminCompany;

type CompanyTableProps = {
  companies: AdminCompany[];
  onViewProfile: (company: AdminCompany) => void;
  onEdit: (company: AdminCompany) => void;
  onDelete: (company: AdminCompany) => void;
};

const CompanyTable: React.FC<CompanyTableProps> = ({
  companies,
  onViewProfile,
  onEdit,
  onDelete,
}) => {

  const columns: TableColumn<Company>[] = [
    {
      key: "name",
      label: "Name",
      align: "left",
    },
    {
      key: "email",
      label: "Email",
      align: "left",
    },
    {
      key: "availableShares",
      label: "Available Shares",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "0" : num.toLocaleString();
      },
    },
    {
      key: "shares",
      label: "Total Shares",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "0" : num.toLocaleString();
      },
    },
  ];

  const tableActions: TableAction<Company>[] = [
    {
      label: "View",
      onClick: (company: Company) => onViewProfile(company),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    {
      label: "Edit",
      onClick: (company: Company) => onEdit(company),
      backgroundColor: "#f59e0b",
      icon: <Edit size={10} />,
    },
    {
      label: "Delete",
      onClick: (company: Company) => onDelete(company),
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    },
  ];

  return (
    <ReusableTable
      title="Companies"
      columns={columns}
      data={companies}
      actions={tableActions}
      emptyMessage="No companies found"
      showSearch={true}
      searchPlaceholder="Search companies..."
      compact={true}
    />
  );
};

export default CompanyTable;
