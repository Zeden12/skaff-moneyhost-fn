import React, { useState } from "react";
import { Check, X, Clock, User, DollarSign, Calendar } from "lucide-react";
import { OtpModal } from "../admin-common/OtpModal";

interface SellRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  shareId: string;
  shareName: string;
  sharesToSell: number;
  currentPrice: number;
  sellingPrice: number;
  totalValue: number;
  requestDate: string;
  status: "pending" | "approved" | "rejected";
  holdingPeriod: number; // in months
}

interface SellRequestsTableProps {
  requests: SellRequest[];
  onApprove: (requestId: string) => void;
  onReject: (requestId: string) => void;
}

const SellRequestsTable: React.FC<SellRequestsTableProps> = ({
  requests,
  onApprove,
  onReject,
}) => {
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<SellRequest | null>(
    null
  );
  const [action, setAction] = useState<"approve" | "reject" | null>(null);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleAction = (
    request: SellRequest,
    actionType: "approve" | "reject"
  ) => {
    setSelectedRequest(request);
    setAction(actionType);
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

        if (selectedRequest && action) {
          if (action === "approve") {
            onApprove(selectedRequest.id);
          } else {
            onReject(selectedRequest.id);
          }
        }

        setSelectedRequest(null);
        setAction(null);
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 800);
  };

  const handleOtpClose = () => {
    setShowOtpModal(false);
    setSelectedRequest(null);
    setAction(null);
    setOtpError(undefined);
    setOtpLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "#f59e0b";
      case "approved":
        return "#10b981";
      case "rejected":
        return "#ef4444";
      default:
        return "#94a3b8";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={16} />;
      case "approved":
        return <Check size={16} />;
      case "rejected":
        return <X size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const isEligibleForSelling = (holdingPeriod: number) => {
    return holdingPeriod >= 3; // 3 months minimum
  };

  return (
    <>
      <div style={{ width: "100%", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #334155" }}>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                User
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Share
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Shares to Sell
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Selling Price
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Total Value
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Holding Period
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Status
              </th>
              <th
                style={{
                  textAlign: "center",
                  padding: "16px 12px",
                  color: "#94a3b8",
                  fontWeight: 600,
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr
                key={request.id}
                style={{ borderBottom: "1px solid #334155" }}
              >
                <td style={{ padding: "16px 12px" }}>
                  <div>
                    <div
                      style={{
                        color: "#fff",
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {request.userName}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 14 }}>
                      {request.userEmail}
                    </div>
                  </div>
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div style={{ color: "#fff", fontWeight: 600 }}>
                    {request.shareName}
                  </div>
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div style={{ color: "#fff", fontWeight: 600 }}>
                    {request.sharesToSell.toLocaleString()}
                  </div>
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div style={{ color: "#fff", fontWeight: 600 }}>
                    {request.sellingPrice.toLocaleString()} Rwf
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: 12 }}>
                    Current: {request.currentPrice.toLocaleString()} Rwf
                  </div>
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div
                    style={{ color: "#10b981", fontWeight: 600, fontSize: 16 }}
                  >
                    {request.totalValue.toLocaleString()} Rwf
                  </div>
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <Calendar size={16} color="#94a3b8" />
                    <span style={{ color: "#fff", fontWeight: 600 }}>
                      {request.holdingPeriod} months
                    </span>
                  </div>
                  {!isEligibleForSelling(request.holdingPeriod) && (
                    <div
                      style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}
                    >
                      Minimum 3 months required
                    </div>
                  )}
                </td>
                <td style={{ padding: "16px 12px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: getStatusColor(request.status),
                      fontWeight: 600,
                    }}
                  >
                    {getStatusIcon(request.status)}
                    {request.status.charAt(0).toUpperCase() +
                      request.status.slice(1)}
                  </div>
                </td>
                <td style={{ padding: "16px 12px", textAlign: "center" }}>
                  {request.status === "pending" && (
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        justifyContent: "center",
                      }}
                    >
                      <button
                        onClick={() => handleAction(request, "approve")}
                        disabled={!isEligibleForSelling(request.holdingPeriod)}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 6,
                          background: isEligibleForSelling(
                            request.holdingPeriod
                          )
                            ? "#10b981"
                            : "#334155",
                          border: "none",
                          color: "#fff",
                          fontWeight: 600,
                          cursor: isEligibleForSelling(request.holdingPeriod)
                            ? "pointer"
                            : "not-allowed",
                          fontSize: 14,
                        }}
                        title={
                          !isEligibleForSelling(request.holdingPeriod)
                            ? "Minimum 3 months holding required"
                            : "Approve sale"
                        }
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={() => handleAction(request, "reject")}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 6,
                          background: "#ef4444",
                          border: "none",
                          color: "#fff",
                          fontWeight: 600,
                          cursor: "pointer",
                          fontSize: 14,
                        }}
                        title="Reject sale"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* OTP Modal */}
      {showOtpModal && selectedRequest && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          error={otpError}
          loading={otpLoading}
          title={`Confirm ${action === "approve" ? "Approval" : "Rejection"}`}
          message={`Enter OTP to ${
            action === "approve" ? "approve" : "reject"
          } the sale request from ${selectedRequest.userName} for ${
            selectedRequest.sharesToSell
          } shares of ${selectedRequest.shareName}.`}
        />
      )}
    </>
  );
};

export default SellRequestsTable;
