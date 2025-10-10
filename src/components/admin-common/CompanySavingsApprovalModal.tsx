import React, { useState } from "react";
import { toast } from "sonner";
import {
  approveCompanySavingsWithdrawal,
  rejectCompanySavingsWithdrawal,
  formatCompanySavingsCurrency,
  AdminCompanySavingsWithdrawal,
} from "../../api/admin/company-savings";

type CompanySavingsApprovalModalProps = {
  withdrawal: AdminCompanySavingsWithdrawal;
  onApprove: (withdrawalId: string) => void;
  onReject: (withdrawalId: string) => void;
  onClose: () => void;
};

const CompanySavingsApprovalModal: React.FC<CompanySavingsApprovalModalProps> = ({
  withdrawal,
  onApprove,
  onReject,
  onClose,
}) => {
  const [action, setAction] = useState<"approve" | "reject" | null>(null);
  const [loading, setLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  const handleApprove = async () => {
    setAction("approve");
    setLoading(true);
    
    try {
      await approveCompanySavingsWithdrawal(withdrawal._id);
      toast.success("Company savings withdrawal approved successfully!");
      onApprove(withdrawal._id);
      onClose();
    } catch (error: any) {
      console.error("Failed to approve company savings withdrawal:", error);
      toast.error(
        error.response?.data?.message || 
        "Failed to approve withdrawal. Please try again."
      );
    } finally {
      setLoading(false);
      setAction(null);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }

    setAction("reject");
    setLoading(true);
    
    try {
      await rejectCompanySavingsWithdrawal(withdrawal._id, rejectionReason.trim());
      toast.success("Company savings withdrawal rejected successfully!");
      onReject(withdrawal._id);
      onClose();
    } catch (error: any) {
      console.error("Failed to reject company savings withdrawal:", error);
      toast.error(
        error.response?.data?.message || 
        "Failed to reject withdrawal. Please try again."
      );
    } finally {
      setLoading(false);
      setAction(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.6)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 32,
          minWidth: 500,
          maxWidth: 600,
          width: "100%",
          color: "#fff",
          position: "relative",
          border: "1px solid #334155",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            color: "#94a3b8",
            fontSize: 24,
            cursor: "pointer",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 6,
            transition: "all 0.2s",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#334155";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "none";
            e.currentTarget.style.color = "#94a3b8";
          }}
        >
          ×
        </button>

        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h2
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#fff",
              margin: 0,
              marginBottom: 8,
            }}
          >
            Company Savings Withdrawal Request
          </h2>
          <div
            style={{
              display: "inline-block",
              padding: "4px 8px",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              background: "#7c3aed",
              color: "#fff",
            }}
          >
            COMPANY SAVINGS
          </div>
        </div>

        {/* Withdrawal Details */}
        <div
          style={{
            background: "#0f172a",
            borderRadius: 8,
            padding: 20,
            marginBottom: 24,
            border: "1px solid #334155",
          }}
        >
          <div style={{ display: "grid", gap: 16 }}>
            {/* Company Information */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Company
              </label>
              <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>
                {withdrawal.companyId.name}
              </div>
              <div style={{ color: "#94a3b8", fontSize: 14 }}>
                {withdrawal.companyId.email}
              </div>
              {withdrawal.companyId.location && (
                <div style={{ color: "#64748b", fontSize: 14 }}>
                  📍 {withdrawal.companyId.location}
                </div>
              )}
            </div>

            {/* Amount */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Withdrawal Amount
              </label>
              <div
                style={{
                  color: "#10b981",
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {formatCompanySavingsCurrency(withdrawal.amount)}
              </div>
            </div>

            {/* Current Savings Balance */}
            {withdrawal.companyId.savingsBalance !== undefined && (
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#94a3b8",
                    marginBottom: 4,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Current Savings Balance
                </label>
                <div style={{ color: "#3b82f6", fontSize: 18, fontWeight: 600 }}>
                  {formatCompanySavingsCurrency(withdrawal.companyId.savingsBalance)}
                </div>
              </div>
            )}

            {/* Description/Reason */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Withdrawal Reason
              </label>
              <div
                style={{
                  color: "#e2e8f0",
                  fontSize: 14,
                  lineHeight: 1.5,
                  background: "#334155",
                  padding: 12,
                  borderRadius: 6,
                }}
              >
                {withdrawal.description || "No reason provided"}
              </div>
            </div>

            {/* Request Date */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Requested Date
              </label>
              <div style={{ color: "#cbd5e1", fontSize: 14 }}>
                {formatDate(withdrawal.createdAt)}
              </div>
            </div>

            {/* Agent Information (if available) */}
            {withdrawal.agentUserId && (
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#94a3b8",
                    marginBottom: 4,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Requested By
                </label>
                <div style={{ color: "#e2e8f0", fontSize: 14 }}>
                  {withdrawal.agentUserId.firstName} {withdrawal.agentUserId.lastName}
                </div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>
                  {withdrawal.agentUserId.email}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rejection Form */}
        {showRejectForm && (
          <div
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: 8,
              padding: 16,
              marginBottom: 24,
            }}
          >
            <label
              style={{
                display: "block",
                fontSize: 14,
                fontWeight: 600,
                color: "#991b1b",
                marginBottom: 8,
              }}
            >
              Reason for Rejection *
            </label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Please provide a clear reason for rejecting this withdrawal request..."
              rows={3}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 6,
                border: "1px solid #fca5a5",
                background: "#fff",
                color: "#374151",
                fontSize: 14,
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              background: "transparent",
              border: "1px solid #475569",
              color: "#94a3b8",
              borderRadius: 8,
              padding: "10px 20px",
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.5 : 1,
              transition: "all 0.2s",
            }}
          >
            Cancel
          </button>

          {!showRejectForm ? (
            <>
              <button
                onClick={() => setShowRejectForm(true)}
                disabled={loading}
                style={{
                  background: "#dc2626",
                  border: "none",
                  color: "#fff",
                  borderRadius: 8,
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                  transition: "all 0.2s",
                }}
              >
                {action === "reject" && loading ? "Rejecting..." : "Reject"}
              </button>
              <button
                onClick={handleApprove}
                disabled={loading}
                style={{
                  background: "#059669",
                  border: "none",
                  color: "#fff",
                  borderRadius: 8,
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                  transition: "all 0.2s",
                }}
              >
                {action === "approve" && loading ? "Approving..." : "Approve Withdrawal"}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setShowRejectForm(false);
                  setRejectionReason("");
                }}
                disabled={loading}
                style={{
                  background: "transparent",
                  border: "1px solid #6b7280",
                  color: "#9ca3af",
                  borderRadius: 8,
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                }}
              >
                Cancel Rejection
              </button>
              <button
                onClick={handleReject}
                disabled={loading || !rejectionReason.trim()}
                style={{
                  background: "#dc2626",
                  border: "none",
                  color: "#fff",
                  borderRadius: 8,
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: loading || !rejectionReason.trim() ? "not-allowed" : "pointer",
                  opacity: loading || !rejectionReason.trim() ? 0.5 : 1,
                  transition: "all 0.2s",
                }}
              >
                {action === "reject" && loading ? "Rejecting..." : "Confirm Rejection"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanySavingsApprovalModal;