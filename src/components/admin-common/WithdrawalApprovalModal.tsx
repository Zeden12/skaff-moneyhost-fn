import React, { useState } from "react";
import OtpModal from "./OtpModal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { approveWithdrawalAdmin, rejectWithdrawalAdmin } from "../../api/withdrawal";
import { toast } from "sonner";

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
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const handleAction = async (actionType: "approve" | "reject") => {
    setAction(actionType);
    setLoading(true);
    setOtpError(undefined);
    
    try {
      await generateOtp("withdrawal");
      setShowOtpModal(true);
      toast.success("OTP sent successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to generate OTP");
      setOtpError("Failed to generate OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpConfirm = async (otp: string) => {
    if (!action) return;
    
    setOtpLoading(true);
    setOtpError(undefined);
    
    const withdrawalId = withdrawal._id || withdrawal.id;

    try {
      // Verify OTP first
      await verifyOtp("withdrawal", otp);
      
      // Process the action based on type
      if (action === "approve") {
        await approveWithdrawalAdmin(withdrawalId, otp);
        toast.success("Withdrawal approved successfully");
        onApprove(withdrawalId);
      } else if (action === "reject") {
        await rejectWithdrawalAdmin(withdrawalId, otp);
        toast.success("Withdrawal rejected successfully");
        onReject(withdrawalId);
      }

      // Close modals and reset state
      setShowOtpModal(false);
      setAction(null);
      onClose();
      onClose();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Operation failed";
      toast.error(errorMessage);
      setOtpError(errorMessage);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpClose = () => {
    setShowOtpModal(false);
    setAction(null);
    setOtpError(undefined);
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
                disabled={loading}
                style={{
                  padding: "10px 20px",
                  background: loading ? "#6b7280" : "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading && action === "reject" ? "Processing..." : "Reject"}
              </button>
              <button
                onClick={() => handleAction("approve")}
                disabled={loading}
                style={{
                  padding: "10px 20px",
                  background: loading ? "#6b7280" : "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading && action === "approve" ? "Processing..." : "Approve"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          loading={otpLoading}
          error={otpError}
          title={`${action === "approve" ? "Approve" : "Reject"} Withdrawal`}
          message={`Please enter the OTP to ${action} the withdrawal of RWF ${withdrawal.amount.toLocaleString()} for ${
            withdrawal.userId 
              ? `${withdrawal.userId.firstName} ${withdrawal.userId.lastName}` 
              : withdrawal.companyId?.name || "Unknown"
          }`}
        />
      )}
    </>
  );
};

export default WithdrawalApprovalModal;
