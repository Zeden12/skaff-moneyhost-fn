import React from "react";
import { Eye, Power, Trash2, DollarSign, Calendar } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

type Plan = {
  duration: string;
  rate: number;
};

type Share = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  plans: Plan[];
  sellingPrice?: number;
  status: "enabled" | "disabled";
  interestRate: number;
};

type SharesTableProps = {
  shares: Share[];
  onViewProfile: (share: Share) => void;
  onViewPlans?: (share: Share) => void;
  onEnable: (share: Share) => void;
  onDisable: (share: Share) => void;
  onDelete: (share: Share) => void;
  onSetSellingPrice?: (share: Share) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

const SharesTable: React.FC<SharesTableProps> = ({
  shares,
  onViewProfile,
  onViewPlans,
  onEnable,
  onDisable,
  onDelete,
  onSetSellingPrice,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedShare, setSelectedShare] = React.useState<Share | null>(null);

  const columns: TableColumn<Share>[] = [
    {
      key: "company",
      label: "Company",
      align: "left",
    },
    {
      key: "availableShares",
      label: "Available",
      align: "left",
      render: (value: React.ReactNode, share: Share) => {
        const availableShares =
          typeof value === "number" ? value : Number(value);
        return `${isNaN(availableShares) ? "0" : availableShares}/${
          share.totalShares
        }`;
      },
    },
    {
      key: "totalShares",
      label: "Total Shares",
      align: "left",
      render: (value: React.ReactNode) => {
        const totalShares = typeof value === "number" ? value : Number(value);
        return isNaN(totalShares) ? "0" : totalShares.toLocaleString();
      },
    },
    {
      key: "costPerShare",
      label: "Cost/Share",
      align: "left",
      render: (value: React.ReactNode) => {
        const cost = typeof value === "number" ? value : Number(value);
        return isNaN(cost) ? "$0.00" : `$${cost.toFixed(2)}`;
      },
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      align: "left",
      render: (value: React.ReactNode) => {
        const price = typeof value === "number" ? value : Number(value);
        return isNaN(price) ? "Not set" : `$${price.toFixed(2)}`;
      },
    },
    {
      key: "plans",
      label: "Plans",
      align: "left",
      render: (value: React.ReactNode) => {
        const plans = Array.isArray(value) ? value : [];
        return `${plans.length} plan(s)`;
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

  const tableActions: TableAction<Share>[] = [
    {
      label: "View",
      onClick: (share: Share) => onViewProfile(share),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
  ];

  // Add View Plans action if callback is provided
  if (onViewPlans) {
    tableActions.push({
      label: "Plans",
      onClick: (share: Share) => onViewPlans(share),
      backgroundColor: "#8b5cf6",
      icon: <Calendar size={10} />,
    });
  }

  // Add Enable/Disable action
  tableActions.push({
    label: (share: Share) =>
      share.status === "enabled" ? "Disable" : "Enable",
    onClick: (share: Share) =>
      share.status === "enabled" ? onDisable(share) : onEnable(share),
    backgroundColor: (share: Share) =>
      share.status === "enabled" ? "#ef4444" : "#10b981",
    icon: <Power size={10} />,
  });

  // Add Set Price action if callback is provided
  if (onSetSellingPrice) {
    tableActions.push({
      label: "Set Price",
      onClick: (share: Share) => onSetSellingPrice(share),
      backgroundColor: "#f59e0b",
      icon: <DollarSign size={10} />,
    });
  }

  // Add Delete action
  tableActions.push({
    label: "Delete",
    onClick: (share: Share) => {
      setSelectedShare(share);
      setShowDeleteModal(true);
    },
    backgroundColor: "#dc2626",
    icon: <Trash2 size={10} />,
  });

  const handleConfirmDelete = (reason: string, otp: string) => {
    if (selectedShare) {
      console.log(
        "Deleting share:",
        selectedShare.company,
        "Reason:",
        reason,
        "OTP:",
        otp
      );
      onDelete(selectedShare);
      setShowDeleteModal(false);
      setSelectedShare(null);
    }
  };

  return (
    <>
      <ReusableTable
        title="Shares"
        columns={columns}
        data={shares}
        actions={tableActions}
        emptyMessage="No shares found"
        showSearch={true}
        searchPlaceholder="Search shares..."
        compact={true}
      />

      {showDeleteModal && selectedShare && (
        <DeleteWithReasonOtpModal
          entityName={selectedShare.company}
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedShare(null);
          }}
        />
      )}
    </>
  );
};

export default SharesTable;
