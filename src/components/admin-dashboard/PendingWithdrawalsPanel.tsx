import React, { useState } from "react";
import WithdrawalApprovalModal from "../admin-common/WithdrawalApprovalModal";
import { useResponsive } from "../../hooks/useResponsive";
import { useQuery } from "@tanstack/react-query";
import { getAdminPendingWithdrawals } from "../../api/withdrawal";

type WithdrawalRequest = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  agentId: string;
  agentName: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

type PendingWithdrawalsPanelProps = {
  title: string;
};

const PendingWithdrawalsPanel: React.FC<PendingWithdrawalsPanelProps> = ({ title }) => {
  const [selectedWithdrawal, setSelectedWithdrawal] =
    useState<WithdrawalRequest | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const { isMobile, isTablet } = useResponsive();
  // Fetch pending withdrawals for admin
  const { data, isLoading, isError, error } = useQuery(
    ["admin-pending-withdrawals"],
    () => getAdminPendingWithdrawals(1, 10)
  );
  // actual list is in data.data: ApiResponse<any> => data.data
  const rawList = data?.data ?? [];
  const safeList: WithdrawalRequest[] = Array.isArray(rawList)
    ? rawList
    : [];

  const padding = isMobile ? 8 : isTablet ? 12 : 16;
  const headerFontSize = isMobile ? 12 : isTablet ? 14 : 16;
  const headerMargin = isMobile ? 8 : isTablet ? 10 : 12;
  const cardGap = isMobile ? 6 : isTablet ? 8 : 10;
  const cardPadding = isMobile ? 8 : isTablet ? 10 : 12;
  const cardFontSize = isMobile ? 11 : isTablet ? 12 : 13;

  const handleViewWithdrawal = (withdrawal: WithdrawalRequest) => {
    setSelectedWithdrawal(withdrawal);
    setShowApprovalModal(true);
  };

  const handleApprove = (withdrawalId: string) => {
    console.log("Withdrawal approved:", withdrawalId);
    // Here you would update the withdrawal status
  };

  const handleReject = (withdrawalId: string) => {
    console.log("Withdrawal rejected:", withdrawalId);
    // Here you would update the withdrawal status
  };

  const handleCloseModal = () => {
    setShowApprovalModal(false);
    setSelectedWithdrawal(null);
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
        <h3
          style={{
            fontSize: headerFontSize,
            fontWeight: 700,
            color: "#fff",
            marginBottom: headerMargin,
          }}
        >
          {title}
        </h3>

        {isLoading ? (
          <div style={{ color: "#94a3b8", textAlign: "center" }}>
            Loading pending withdrawals...
          </div>
        ) : isError ? (
          <div style={{ color: "#ef4444" }}>{String(error)}</div>
        ) : safeList.length === 0 ? (
          <div
            style={{
              color: "#94a3b8",
              textAlign: "center",
              padding: isMobile ? "10px 0" : "20px 0",
            }}
          >
            No pending withdrawals
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: cardGap }}
          >
            {safeList.slice(0, 5).map((withdrawal) => (
              <div
                key={withdrawal.id}
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: cardPadding,
                  border: "1px solid #334155",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "#2d3748")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = "#23263a")
                }
                onClick={() => handleViewWithdrawal(withdrawal)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#fff",
                      fontSize: cardFontSize,
                    }}
                  >
                    {withdrawal.userName}
                  </div>
                  <div
                    style={{
                      color: "#f59e0b",
                      fontWeight: 600,
                      fontSize: cardFontSize,
                    }}
                  >
                    ${withdrawal.amount.toLocaleString()}
                  </div>
                </div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: isMobile ? 10 : 12,
                    marginBottom: 4,
                  }}
                >
                  Agent: {withdrawal.agentName}
                </div>
                <div style={{ color: "#94a3b8", fontSize: isMobile ? 10 : 12 }}>
                  {new Date(withdrawal.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}

            {safeList.length > 5 && (
              <div style={{ textAlign: "center", marginTop: 8 }}>
                <span
                  style={{
                    color: "#60a5fa",
                    fontSize: cardFontSize,
                    cursor: "pointer",
                  }}
                >
                  View all {safeList.length} withdrawals
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Withdrawal Approval Modal */}
      {showApprovalModal && selectedWithdrawal && (
        <WithdrawalApprovalModal
          withdrawal={selectedWithdrawal}
          onApprove={handleApprove}
          onReject={handleReject}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PendingWithdrawalsPanel;
