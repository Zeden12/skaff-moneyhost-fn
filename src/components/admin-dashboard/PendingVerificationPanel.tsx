import React, { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import UserVerificationModal from "../admin-common/UserVerificationModal";

interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phoneNumber: string;
  verificationStatus: "pending" | "verified" | "rejected";
  documents: {
    id: string;
    type: string;
    status: "pending" | "approved" | "rejected";
    url: string;
  }[];
  createdAt: string;
}

interface PendingVerificationPanelProps {
  title: string;
  users: User[];
}

const PendingVerificationPanel: React.FC<PendingVerificationPanelProps> = ({
  title,
  users,
}) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setShowVerificationModal(true);
  };

  const handleVerify = (userId: string) => {
    console.log("User verified:", userId);
    // Here you would update the user verification status
  };

  const handleReject = (userId: string, reason: string) => {
    console.log("User rejected:", userId, "Reason:", reason);
    // Here you would update the user verification status
  };

  const handleCloseModal = () => {
    setShowVerificationModal(false);
    setSelectedUser(null);
  };

  return (
    <>
      <div
        style={{
          background: "var(--surface-3, #1e293b)",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <h3
            style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}
          >
            {title}
          </h3>
          <button
            style={{
              color: "#94a3b8",
              background: "transparent",
              border: "none",
              outline: "none",
              padding: 0,
              margin: 0,
              cursor: "pointer",
              borderRadius: 6,
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
          >
            <MoreHorizontal style={{ width: 18, height: 18 }} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", rowGap: 16 }}>
          {users.map((user, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: 12,
                borderRadius: 12,
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#334155")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
              onClick={() => handleUserClick(user)}
            >
              <div
                style={{ display: "flex", alignItems: "center", columnGap: 12 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    background: "#475569",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{ fontSize: 14, fontWeight: 500, color: "#fff" }}
                  >
                    {user.name.charAt(0)}
                  </span>
                </div>
                <span
                  style={{ color: "#d1d5db", fontSize: 14, fontWeight: 500 }}
                >
                  {user.name}
                </span>
              </div>
              <div
                style={{
                  width: 8,
                  height: 8,
                  background: "#facc15",
                  borderRadius: "50%",
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>

      {/* User Verification Modal */}
      {showVerificationModal && selectedUser && (
        <UserVerificationModal
          user={selectedUser}
          onVerify={handleVerify}
          onReject={handleReject}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PendingVerificationPanel;
