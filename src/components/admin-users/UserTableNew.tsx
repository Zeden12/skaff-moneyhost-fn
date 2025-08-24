import React from "react";
import { Eye, UserCheck, Power, Trash2 } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
  sellRequests?: number;
  soldShares?: number;
};

type UserTableProps = {
  users: User[];
  onViewProfile: (user: User) => void;
  onApprove: (user: User) => void;
  onDisable: (user: User) => void;
  onEnable: (user: User) => void;
  onDelete: (user: User) => void;
};

const statusColors: Record<string, string> = {
  pending: "#f59e0b",
  approved: "#10b981",
  disabled: "#ef4444",
};

const UserTable: React.FC<UserTableProps> = ({
  users,
  onViewProfile,
  onApprove,
  onDisable,
  onEnable,
  onDelete,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);

  const columns: TableColumn[] = [
    {
      key: "firstName",
      label: "Name",
      align: "left",
      render: (firstName: string, user: User) =>
        `${firstName} ${user.lastName}`,
    },
    {
      key: "email",
      label: "Email",
      align: "left",
    },
    {
      key: "balance",
      label: "Balance",
      align: "left",
      render: (balance: number) => `$${balance.toFixed(2)}`,
    },
    {
      key: "sellRequests",
      label: "Sell Requests",
      align: "left",
      render: (value: number | undefined) => value || 0,
    },
    {
      key: "soldShares",
      label: "Sold Shares",
      align: "left",
      render: (value: number | undefined) => value || 0,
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
  ];

  const getTableActions = (user: User): TableAction[] => {
    const actions: TableAction[] = [
      {
        label: "View",
        onClick: () => onViewProfile(user),
        backgroundColor: "#3b82f6",
        icon: <Eye size={10} />,
      },
    ];

    // Add Approve action for pending users
    if (user.status === "pending") {
      actions.push({
        label: "Approve",
        onClick: () => onApprove(user),
        backgroundColor: "#10b981",
        icon: <UserCheck size={10} />,
      });
    }

    // Add Enable/Disable action for approved/disabled users
    if (user.status === "approved" || user.status === "disabled") {
      actions.push({
        label: user.status === "approved" ? "Disable" : "Enable",
        onClick: () =>
          user.status === "approved" ? onDisable(user) : onEnable(user),
        backgroundColor: user.status === "approved" ? "#ef4444" : "#10b981",
        icon: <Power size={10} />,
      });
    }

    // Add Delete action
    actions.push({
      label: "Delete",
      onClick: () => {
        setSelectedUser(user);
        setShowDeleteModal(true);
      },
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    });

    return actions;
  };

  const handleConfirmDelete = (reason: string, otp: string) => {
    if (selectedUser) {
      console.log(
        "Deleting user:",
        selectedUser.email,
        "Reason:",
        reason,
        "OTP:",
        otp
      );
      onDelete(selectedUser);
      setShowDeleteModal(false);
      setSelectedUser(null);
    }
  };

  return (
    <>
      <ReusableTable
        title="Users"
        columns={columns}
        data={users}
        actions={(user: User) => getTableActions(user)}
        emptyMessage="No users found"
        showSearch={true}
        searchPlaceholder="Search users..."
        compact={true}
      />

      {showDeleteModal && selectedUser && (
        <DeleteWithReasonOtpModal
          entityName={`${selectedUser.firstName} ${selectedUser.lastName}`}
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedUser(null);
          }}
        />
      )}
    </>
  );
};

export default UserTable;
