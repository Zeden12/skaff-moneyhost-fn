import React from "react";
import { Eye, Power, Trash2 } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

import type { AdminCompany } from "../../types/AdminCompany";

type Company = AdminCompany;

type CompanyTableProps = {
  companies: AdminCompany[];
  onViewProfile: (company: AdminCompany) => void;
  onEnable: (company: AdminCompany) => void;
  onDisable: (company: AdminCompany) => void;
  onDelete: (company: AdminCompany) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

const CompanyTable: React.FC<CompanyTableProps> = ({
  companies,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedCompany, setSelectedCompany] =
    React.useState<AdminCompany | null>(null);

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
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <span
            style={{
              color: statusColors[status],
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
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
      label: (company: Company) =>
        company.status === "enabled" ? "Disable" : "Enable",
      onClick: (company: Company) =>
        company.status === "enabled" ? onDisable(company) : onEnable(company),
      backgroundColor: (company: Company) =>
        company.status === "enabled" ? "#ef4444" : "#10b981",
      icon: <Power size={10} />,
    },
    {
      label: "Delete",
      onClick: (company: Company) => {
        setSelectedCompany(company);
        setShowDeleteModal(true);
      },
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    },
  ];

  const handleConfirmDelete = (reason: string, otp: string) => {
    if (selectedCompany) {
      console.log(
        "Deleting company:",
        selectedCompany.name,
        "Reason:",
        reason,
        "OTP:",
        otp
      );
      onDelete(selectedCompany);
      setShowDeleteModal(false);
      setSelectedCompany(null);
    }
  };

  return (
    <>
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

      {showDeleteModal && selectedCompany && (
        <DeleteWithReasonOtpModal
          entityName={selectedCompany.name}
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedCompany(null);
          }}
        />
      )}
    </>
  );
};

export default CompanyTable;
