import React from "react";
import type { FullUser } from "../../types/User";
import type { TableColumn } from "../../types/Table";
import ReusableTable from "../common/ReusableTable";
import { Eye, Power, UserCheck, Trash2 } from "lucide-react";
import ConfirmModal from "../admin-common/ConfirmModal";

type UserTableProps = {
  users: FullUser[];
  onViewProfile: (user: FullUser) => void;
  onApprove: (user: FullUser) => void;
  onBan: (user: FullUser) => void;
  onUnban: (user: FullUser) => void;
  onDelete: (user: FullUser) => void;
};

const UserTable: React.FC<UserTableProps> = ({
  users,
  onViewProfile,
  onApprove,
  onBan,
  onUnban,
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
    { key: "status", label: "Actions", align: "left", render: (_, user: FullUser) => (
      <div className="flex gap-2">
        <button
          onClick={() => onViewProfile(user)}
          className="rounded px-2 py-1 text-xs font-medium flex items-center gap-1"
          style={{ backgroundColor: "#3b82f6", color: "#fff", cursor: "pointer" }}
        >
          <Eye size={10} />
          View
        </button>
        {!user.isVerified ? (
          <button
            onClick={() => onApprove(user)}
            className="rounded px-2 py-1 text-xs font-medium flex items-center gap-1"
            style={{ backgroundColor: "#10b981", color: "#fff", cursor: "pointer" }}
          >
            <UserCheck size={10} />
            Approve
          </button>
        ) : (
          <button
            onClick={() => user.isBanned ? onUnban(user) : onBan(user)}
            className="rounded px-2 py-1 text-xs font-medium flex items-center gap-1"
            style={{ backgroundColor: user.isBanned ? "#ef4444" : "#10b981", color: "#fff", cursor: "pointer" }}
          >
            <Power size={10} />
            {user.isBanned ? "Unban" : "Ban"}
          </button>
        )}
        <button
          onClick={() => {
            setSelectedUser(user);
            setShowDeleteModal(true);
          }}
          className="rounded px-2 py-1 text-xs font-medium flex items-center gap-1"
          style={{ backgroundColor: "#dc2626", color: "#fff", cursor: "pointer" }}
        >
          <Trash2 size={10} />
          Delete
        </button>
      </div>
    ) },
  ];

  const handleConfirmDelete = () => {
    if (selectedUser) {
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
        emptyMessage="No users found"
        showSearch={true}
        searchPlaceholder="Search users..."
        compact={true}
      />

      {showDeleteModal && selectedUser && (
        <ConfirmModal
          isOpen={showDeleteModal}
          title="Delete User"
          message={`Are you sure you want to delete ${selectedUser.firstName} ${selectedUser.lastName}? This action cannot be undone.`}
          confirmText="Delete"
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
