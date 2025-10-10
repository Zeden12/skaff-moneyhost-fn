import React from "react";
import { Eye, Power, Trash2 } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

type Investment = {
  id: string;
  name: string;
  investor: string;
  value: number;
  status: "enabled" | "disabled";
  date: string;
  returns: number;
};

type InvestmentsTableProps = {
  investments: Investment[];
  onViewProfile: (investment: Investment) => void;
  onEnable: (investment: Investment) => void;
  onDisable: (investment: Investment) => void;
  onDelete: (investment: Investment) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

const InvestmentsTable: React.FC<InvestmentsTableProps> = ({
  investments,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedInvestment, setSelectedInvestment] =
    React.useState<Investment | null>(null);

  const columns: TableColumn<Investment>[] = [
    {
      key: "name",
      label: "Name",
      align: "left",
    },
    {
      key: "investor",
      label: "Investor",
      align: "left",
    },
    {
      key: "value",
      label: "Value",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "RWF 0" : `RWF ${num.toLocaleString()}`;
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
    {
      key: "date",
      label: "Date",
      align: "left",
    },
    {
      key: "returns",
      label: "Returns",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return isNaN(num) ? "RWF 0" : `RWF ${num.toLocaleString()}`;
      },
    },
  ];

  const tableActions: TableAction<Investment>[] = [
    {
      label: "View",
      onClick: (investment: Investment) => onViewProfile(investment),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    {
      label: (investment: Investment) =>
        investment.status === "enabled" ? "Disable" : "Enable",
      onClick: (investment: Investment) =>
        investment.status === "enabled"
          ? onDisable(investment)
          : onEnable(investment),
      backgroundColor: (investment: Investment) =>
        investment.status === "enabled" ? "#ef4444" : "#10b981",
      icon: <Power size={10} />,
    },
    {
      label: "Delete",
      onClick: (investment: Investment) => {
        setSelectedInvestment(investment);
        setShowDeleteModal(true);
      },
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    },
  ];

  const handleConfirmDelete = (reason: string, otp: string) => {
    if (selectedInvestment) {
      console.log(
        "Deleting investment:",
        selectedInvestment.name,
        "Reason:",
        reason,
        "OTP:",
        otp
      );
      onDelete(selectedInvestment);
      setShowDeleteModal(false);
      setSelectedInvestment(null);
    }
  };

  return (
    <>
      <div className="w-full overflow-x-auto">
        <ReusableTable
          title="Investments"
          columns={columns}
          data={investments}
          actions={tableActions}
          emptyMessage="No investments found"
          showSearch={true}
          searchPlaceholder="Search investments..."
          compact={true}
        />
      </div>

      {showDeleteModal && selectedInvestment && (
        <DeleteWithReasonOtpModal
          entityName={selectedInvestment.name}
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedInvestment(null);
          }}
        />
      )}
    </>
  );
};

export default InvestmentsTable;
