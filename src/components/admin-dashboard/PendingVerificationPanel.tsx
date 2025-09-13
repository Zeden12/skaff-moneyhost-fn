import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchPendingVerificationUsers,
  PendingUser,
} from "../../api/pendingVerification";
import { MoreHorizontal } from "lucide-react";
import UserVerificationModal from "../admin-common/UserVerificationModal";
import { useResponsive } from "../../hooks/useResponsive";

interface PendingVerificationPanelProps {
  title: string;
}

const PendingVerificationPanel: React.FC<PendingVerificationPanelProps> = ({
  title,
}) => {
  const [selectedUser, setSelectedUser] = useState<PendingUser | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const { isMobile, isTablet } = useResponsive();

  const queryClient = useQueryClient();
  const {
    data: users = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["pending-verification-users"],
    queryFn: fetchPendingVerificationUsers,
  });
  // Ensure users is always an array for safe mapping
  const safeUsers = Array.isArray(users) ? users : [];

  const padding = isMobile ? 6 : isTablet ? 10 : 12;
  const headerFontSize = isMobile ? 11 : isTablet ? 13 : 14;
  const headerMargin = isMobile ? 6 : isTablet ? 10 : 12;
  const avatarSize = isMobile ? 18 : isTablet ? 22 : 24;
  const userFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const gap = isMobile ? 4 : isTablet ? 6 : 8;

  // Handle when a user is clicked to open verification modal
  const handleUserClick = (user: PendingUser) => {
    setSelectedUser(user);
    setShowVerificationModal(true);
  };

  const handleVerify = async () => {
    // After OTP confirmation, invalidate and refetch pending users
    await queryClient.invalidateQueries(["pending-verification-users"]);
    setShowVerificationModal(false);
    setSelectedUser(null);
  };

  const handleReject = async () => {
    // After OTP confirmation, invalidate and refetch pending users
    await queryClient.invalidateQueries(["pending-verification-users"]);
    setShowVerificationModal(false);
    setSelectedUser(null);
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
          borderRadius: 8,
          padding,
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
            marginBottom: headerMargin,
          }}
        >
          <h3
            style={{
              color: "#fff",
              fontSize: headerFontSize,
              fontWeight: 600,
              margin: 0,
            }}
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
              width: isMobile ? 20 : 24,
              height: isMobile ? 20 : 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
          >
            <MoreHorizontal
              style={{ width: isMobile ? 14 : 18, height: isMobile ? 14 : 18 }}
            />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", rowGap: gap }}>
          {isLoading ? (
            <div style={{ color: "#94a3b8" }}>
              Loading pending verification requests...
            </div>
          ) : isError ? (
            <div style={{ color: "#ef4444" }}>{String(error)}</div>
          ) : safeUsers.length === 0 ? (
            <div style={{ color: "#94a3b8", textAlign: "center" }}>
              No pending verification requests
            </div>
          ) : (
            safeUsers.map((user, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: isMobile ? 8 : 12,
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
                  style={{
                    display: "flex",
                    alignItems: "center",
                    columnGap: isMobile ? 8 : 12,
                  }}
                >
                  <div
                    style={{
                      width: avatarSize,
                      height: avatarSize,
                      background: "#475569",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: isMobile ? 11 : 14,
                        fontWeight: 500,
                        color: "#fff",
                      }}
                    >
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span
                      style={{
                        color: "#d1d5db",
                        fontSize: userFontSize,
                        fontWeight: 500,
                      }}
                    >
                      {user.name}
                    </span>
                    <span
                      style={{ color: "#94a3b8", fontSize: userFontSize - 1 }}
                    >
                      {user.email}
                    </span>
                    <span
                      style={{ color: "#94a3b8", fontSize: userFontSize - 2 }}
                    >
                      {user.phoneNumber}
                    </span>
                    <span
                      style={{ color: "#facc15", fontSize: userFontSize - 2 }}
                    >
                      Status: {user.verificationStatus}
                    </span>
                    <span
                      style={{ color: "#94a3b8", fontSize: userFontSize - 3 }}
                    >
                      Joined: {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    width: isMobile ? 6 : 8,
                    height: isMobile ? 6 : 8,
                    background: "#facc15",
                    borderRadius: "50%",
                  }}
                ></div>
              </div>
            ))
          )}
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
