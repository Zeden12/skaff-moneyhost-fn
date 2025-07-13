import React, { useState } from "react";
import WithdrawalApprovalModal from "../admin-common/WithdrawalApprovalModal";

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
  withdrawals: WithdrawalRequest[];
};

const PendingWithdrawalsPanel: React.FC<PendingWithdrawalsPanelProps> = ({
  title,
  withdrawals,
}) => {
  const [selectedWithdrawal, setSelectedWithdrawal] =
    useState<WithdrawalRequest | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);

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
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
      >
        <h3
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#fff",
            marginBottom: 16,
          }}
        >
          {title}
        </h3>

        {withdrawals.length === 0 ? (
          <div
            style={{ color: "#94a3b8", textAlign: "center", padding: "20px 0" }}
          >
            No pending withdrawals
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {withdrawals.slice(0, 5).map((withdrawal) => (
              <div
                key={withdrawal.id}
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: 16,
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
                  <div style={{ fontWeight: 600, color: "#fff", fontSize: 14 }}>
                    {withdrawal.userName}
                  </div>
                  <div
                    style={{ color: "#f59e0b", fontWeight: 600, fontSize: 14 }}
                  >
                    ${withdrawal.amount.toLocaleString()}
                  </div>
                </div>
                <div
                  style={{ color: "#94a3b8", fontSize: 12, marginBottom: 4 }}
                >
                  Agent: {withdrawal.agentName}
                </div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>
                  {new Date(withdrawal.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}

            {withdrawals.length > 5 && (
              <div style={{ textAlign: "center", marginTop: 8 }}>
                <span
                  style={{ color: "#60a5fa", fontSize: 14, cursor: "pointer" }}
                >
                  View all {withdrawals.length} withdrawals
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
