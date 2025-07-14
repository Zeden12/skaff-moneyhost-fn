import React from "react";
import { DeleteConfirmationOtpModal, OtpModal } from "../admin-common/OtpModal";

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

// Base button styles
const buttonBase = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s",
  marginRight: 8,
};

// Helper to detect mobile
function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 600);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  onViewProfile,
  onApprove,
  onDisable,
  onEnable,
  onDelete,
}) => {
  const isMobile = useIsMobile();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [userToDelete, setUserToDelete] = React.useState<User | null>(null);
  const [showOtpModal, setShowOtpModal] = React.useState(false);
  const [userToEnable, setUserToEnable] = React.useState<User | null>(null);
  const [otpError, setOtpError] = React.useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = React.useState(false);

  const handleEnableClick = (user: User) => {
    setUserToEnable(user);
    setShowOtpModal(true);
    setOtpError(undefined);
  };
  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    // Simulate OTP check (replace with real API call)
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtpModal(false);
        setOtpLoading(false);
        setOtpError(undefined);
        if (userToEnable) onEnable(userToEnable);
        setUserToEnable(null);
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 800);
  };
  const handleOtpClose = () => {
    setShowOtpModal(false);
    setUserToEnable(null);
    setOtpError(undefined);
    setOtpLoading(false);
  };

  const content = isMobile ? (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            background: "#1e293b",
            borderRadius: 12,
            padding: 20,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            border: "1px solid #334155",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontWeight: 600, color: "#fff", fontSize: 17 }}>
            {user.firstName} {user.lastName}
          </div>
          <div style={{ color: "#60a5fa", fontSize: 15 }}>{user.email}</div>
          <div
            style={{
              color: statusColors[user.status],
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
          </div>
          <div style={{ color: "#fff", fontSize: 15 }}>
            Balance:{" "}
            <span style={{ color: "#a78bfa" }}>
              ${user.balance.toLocaleString()}
            </span>
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              style={{
                ...buttonBase,
                background: "#3b82f6",
                color: "#fff",
              }}
              onClick={() => onViewProfile(user)}
            >
              View
            </button>
            {user.status === "pending" && (
              <button
                style={{
                  ...buttonBase,
                  background: "#10b981",
                  color: "#fff",
                }}
                onClick={() => onApprove(user)}
              >
                Approve
              </button>
            )}
            {user.status === "approved" && (
              <button
                style={{
                  ...buttonBase,
                  background: "#ef4444",
                  color: "#fff",
                }}
                onClick={() => onDisable(user)}
              >
                Disable
              </button>
            )}
            {user.status === "disabled" && (
              <button
                style={{
                  ...buttonBase,
                  background: "#10b981",
                  color: "#fff",
                }}
                onClick={() => handleEnableClick(user)}
              >
                Enable
              </button>
            )}
            <button
              style={{
                ...buttonBase,
                background: "#334155",
                color: "#fff",
              }}
              onClick={() => {
                setUserToDelete(user);
                setShowDeleteModal(true);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 700, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>Name</th>
            <th style={{ textAlign: "left", padding: 12 }}>Email</th>
            <th style={{ textAlign: "left", padding: 12 }}>Status</th>
            <th style={{ textAlign: "right", padding: 12 }}>Balance</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>
                {user.firstName} {user.lastName}
              </td>
              <td style={{ padding: 12 }}>{user.email}</td>
              <td style={{ padding: 12 }}>
                <span
                  style={{
                    color: statusColors[user.status],
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                >
                  {user.status}
                </span>
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                ${user.balance.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <div
                  style={{ display: "flex", gap: 8, justifyContent: "center" }}
                >
                  <button
                    style={{
                      ...buttonBase,
                      background: "#3b82f6",
                      color: "#fff",
                    }}
                    onClick={() => onViewProfile(user)}
                  >
                    View
                  </button>
                  {user.status === "pending" && (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#10b981",
                        color: "#fff",
                      }}
                      onClick={() => onApprove(user)}
                    >
                      Approve
                    </button>
                  )}
                  {user.status === "approved" && (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#ef4444",
                        color: "#fff",
                      }}
                      onClick={() => onDisable(user)}
                    >
                      Disable
                    </button>
                  )}
                  {user.status === "disabled" && (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#10b981",
                        color: "#fff",
                      }}
                      onClick={() => handleEnableClick(user)}
                    >
                      Enable
                    </button>
                  )}
                  <button
                    style={{
                      ...buttonBase,
                      background: "#334155",
                      color: "#fff",
                    }}
                    onClick={() => {
                      setUserToDelete(user);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      {content}
      {/* OTP Delete Modal */}
      {showDeleteModal && userToDelete && (
        <DeleteConfirmationOtpModal
          entityName={`user ${userToDelete.firstName} ${userToDelete.lastName}`}
          onConfirm={() => {
            onDelete(userToDelete);
            setShowDeleteModal(false);
            setUserToDelete(null);
          }}
          onClose={() => {
            setShowDeleteModal(false);
            setUserToDelete(null);
          }}
        />
      )}
      {/* OTP Modal for Enable */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          loading={otpLoading}
          error={otpError}
        />
      )}
    </>
  );
};

export default UserTable;
