import React from "react";
import type { FullUser } from "../../types/User";
import type { TableColumn, TableAction } from "../../types/Table";
import ReusableTable from "../common/ReusableTable";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";
import { Eye, Power, Trash2, UserCheck } from "lucide-react";

type UserTableProps = {
  users: FullUser[];
  onViewProfile: (user: FullUser) => void;
  onApprove: (user: FullUser) => void;
  onDisable: (user: FullUser) => void;
  onEnable: (user: FullUser) => void;
  onDelete: (user: FullUser) => void;
  onBan: (user: FullUser) => void;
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
  const [selectedUser, setSelectedUser] = React.useState<FullUser | null>(null);

  const columns: TableColumn<FullUser>[] = [
    { key: "firstName", label: "First Name", align: "left" },
    { key: "lastName", label: "Last Name", align: "left" },
    { key: "email", label: "Email", align: "left" },
    { key: "phone", label: "Phone", align: "left" },
    // { key: "role", label: "Role", align: "left" },
    {
      key: "isVerified",
      label: "Verified",
      align: "left",
      render: (v) => (v ? "Yes" : "No"),
    },
    // {
    //   key: "isEmailVerified",
    //   label: "Email Verified",
    //   align: "left",
    //   render: (v) => (v ? "Yes" : "No"),
    // },
    // {
    //   key: "isBanned",
    //   label: "Banned",
    //   align: "left",
    //   render: (v) => (v ? "Yes" : "No"),
    // },
    // { key: "createdAt", label: "Created At", align: "left" },
    // { key: "updatedAt", label: "Updated At", align: "left" },
    { key: "profileShareId", label: "Profile Share ID", align: "left" },
    { key: "wallet", label: "Wallet", align: "left" },
    // {
    //   key: "emailVerificationToken",
    //   label: "Email Verification Token",
    //   align: "left",
    // },
    // {
    //   key: "emailVerificationTokenExpires",
    //   label: "Email Verification Token Expires",
    //   align: "left",
    // },
  ];

  const getTableActions = (user: FullUser): TableAction[] => {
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
        actions={(user: FullUser) => getTableActions(user)}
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
