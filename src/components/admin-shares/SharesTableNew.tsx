import React from "react";
import { Eye, Power, Trash2, DollarSign } from "lucide-react";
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
  status: "enabled" | "disabled";
  sellingPrice?: number;
};

type SharesTableProps = {
  shares: Share[];
  onViewProfile: (share: Share) => void;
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
      align: "right",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) =>
        typeof value === "number" ? value.toLocaleString() : value,
    },
    {
      key: "totalShares",
      label: "Total",
      align: "right",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) =>
        typeof value === "number" ? value.toLocaleString() : value,
    },
    {
      key: "costPerShare",
      label: "Cost/Share",
      align: "right",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) =>
        typeof value === "number" ? `$${value.toFixed(2)}` : value,
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) => {
        if (typeof value === "string") {
          return (
            <span
              style={{
                color: statusColors[value],
                fontWeight: 600,
                fontSize: 12,
              }}
            >
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </span>
          );
        }
        return value;
      },
    },
    {
      key: "plans",
      label: "Plans",
      align: "left",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) => {
        if (Array.isArray(value)) {
          return (
            <div style={{ fontSize: 11, color: "#9ca3af" }}>
              {value.slice(0, 2).map((plan: Plan, index: number) => (
                <span key={index}>
                  {plan.duration}m @ {plan.rate}%
                  {index < value.length - 1 ? ", " : ""}
                </span>
              ))}
            </div>
          );
        }
        return value;
      },
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      align: "right",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (value: React.ReactNode, _row: Share) => {
        if (typeof value === "number") {
          return `$${value.toFixed(2)}`;
        }
        return <span style={{ color: "#6b7280" }}>Not set</span>;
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
    {
      label: (share: Share) =>
        share.status === "enabled" ? "Disable" : "Enable",
      onClick: (share: Share) =>
        share.status === "enabled" ? onDisable(share) : onEnable(share),
      backgroundColor: (share: Share) =>
        share.status === "enabled" ? "#ef4444" : "#10b981",
      icon: <Power size={10} />,
    },
    ...(onSetSellingPrice
      ? [
          {
            label: "Set Price",
            onClick: (share: Share) => onSetSellingPrice!(share),
            backgroundColor: "#f59e0b",
            icon: <DollarSign size={10} />,
          },
        ]
      : []),
    {
      label: "Delete",
      onClick: (share: Share) => {
        setSelectedShare(share);
        setShowDeleteModal(true);
      },
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    },
  ];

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
