import React, { useState } from "react";
import OtpModal from "./OtpModal";

type WithdrawalRequest = {
  id: string;
  _id: string;
  userId?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  companyId?: {
    _id: string;
    name: string;
    email: string;
  };
  agentUserId: string;
  agentName: string;
  agentEmail: string;
  agentBranch?: string;
  agentLocation?: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
};

type WithdrawalApprovalModalProps = {
  withdrawal: WithdrawalRequest;
  onApprove: (withdrawalId: string) => void;
  onReject: (withdrawalId: string) => void;
  onClose: () => void;
};

const WithdrawalApprovalModal: React.FC<WithdrawalApprovalModalProps> = ({
  withdrawal,
  onApprove,
  onReject,
  onClose,
}) => {
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [action, setAction] = useState<"approve" | "reject" | null>(null);

  const handleAction = (actionType: "approve" | "reject") => {
    setAction(actionType);
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process the action
    console.log(`${action} withdrawal confirmed with OTP:`, otp);
    console.log("Withdrawal data:", withdrawal);

    const withdrawalId = withdrawal._id || withdrawal.id;

    if (action === "approve") {
      onApprove(withdrawalId);
    } else if (action === "reject") {
      onReject(withdrawalId);
    }

    setShowOtpModal(false);
    setAction(null);
    onClose();
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 32,
            minWidth: 400,
            color: "#fff",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
            Withdrawal Request
          </h2>

          <div style={{ marginBottom: 20 }}>
            {/* Display User or Company info based on type */}
            {withdrawal.userId ? (
              <>
                <div style={{ marginBottom: 8, padding: "4px 8px", background: "#1e40af", borderRadius: 4, fontSize: 12, fontWeight: 600, display: "inline-block" }}>
                  USER WITHDRAWAL
                </div>
                <div style={{ marginBottom: 12, marginTop: 8 }}>
                  <strong>User:</strong> {withdrawal.userId.firstName} {withdrawal.userId.lastName} ({withdrawal.userId.email})
                </div>
              </>
            ) : withdrawal.companyId ? (
              <>
                <div style={{ marginBottom: 8, padding: "4px 8px", background: "#7c3aed", borderRadius: 4, fontSize: 12, fontWeight: 600, display: "inline-block" }}>
                  COMPANY WITHDRAWAL
                </div>
                <div style={{ marginBottom: 12, marginTop: 8 }}>
                  <strong>Company:</strong> {withdrawal.companyId.name} ({withdrawal.companyId.email})
                </div>
              </>
            ) : null}
            
            <div style={{ marginBottom: 12 }}>
              <strong>Agent:</strong> {withdrawal.agentName} ({withdrawal.agentEmail})
            </div>
            {withdrawal.agentBranch && (
              <div style={{ marginBottom: 12 }}>
                <strong>Agent Branch:</strong> {withdrawal.agentBranch}
              </div>
            )}
            {withdrawal.agentLocation && (
              <div style={{ marginBottom: 12 }}>
                <strong>Agent Location:</strong> {withdrawal.agentLocation}
              </div>
            )}
            <div style={{ marginBottom: 12 }}>
              <strong>Amount:</strong> ${withdrawal.amount.toLocaleString()}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Status:</strong>
              <span
                style={{
                  color:
                    withdrawal.status === "pending"
                      ? "#f59e0b"
                      : withdrawal.status === "approved"
                      ? "#10b981"
                      : "#ef4444",
                  marginLeft: 8,
                  fontWeight: 600,
                }}
              >
                {withdrawal.status.charAt(0).toUpperCase() +
                  withdrawal.status.slice(1)}
              </span>
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Requested:</strong>{" "}
              {new Date(withdrawal.createdAt).toLocaleDateString()}
            </div>
          </div>

          {withdrawal.status === "pending" && (
            <div
              style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
            >
              <button
                onClick={() => handleAction("reject")}
                style={{
                  padding: "10px 20px",
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Reject
              </button>
              <button
                onClick={() => handleAction("approve")}
                style={{
                  padding: "10px 20px",
                  background: "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Approve
              </button>
            </div>
          )}
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
};

export default WithdrawalApprovalModal;
