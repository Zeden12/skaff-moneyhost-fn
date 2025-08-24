import React from "react";
import { Eye, Power, Trash2, DollarSign } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";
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

  const columns: TableColumn[] = [
    {
      key: "company",
      label: "Company",
      align: "left",
    },
    {
      key: "availableShares",
      label: "Available",
      align: "right",
      render: (value: number) => value.toLocaleString(),
    },
    {
      key: "totalShares",
      label: "Total",
      align: "right",
      render: (value: number) => value.toLocaleString(),
    },
    {
      key: "costPerShare",
      label: "Cost/Share",
      align: "right",
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (status: string) => (
        <span
          style={{
            color: statusColors[status],
            fontWeight: 600,
            fontSize: 12,
          }}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      ),
    },
    {
      key: "plans",
      label: "Plans",
      align: "left",
      render: (plans: Plan[]) => (
        <div style={{ fontSize: 11, color: "#9ca3af" }}>
          {plans.slice(0, 2).map((plan, index) => (
            <div key={index}>
              {plan.duration}: {plan.rate}%
            </div>
          ))}
          {plans.length > 2 && <div>+{plans.length - 2} more</div>}
        </div>
      ),
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      align: "right",
      render: (price?: number) =>
        price ? (
          `$${price.toFixed(2)}`
        ) : (
          <span style={{ color: "#6b7280" }}>Not set</span>
        ),
    },
  ];

  const tableActions: TableAction[] = [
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
