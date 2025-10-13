import React, { useState } from "react";
import { Clock, CheckCircle, XCircle } from "lucide-react";
import SellRequestOtpModal from "../admin-common/SellRequestOtpModal";
import { useResponsive } from "../../hooks/useResponsive";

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
  holdingPeriod: number;
}

interface PendingSellRequestsPanelProps {
  title: string;
  requests: SellRequest[];
  onApprove?: (requestId: string) => void;
  onReject?: (requestId: string) => void;
}

const PendingSellRequestsPanel: React.FC<PendingSellRequestsPanelProps> = ({
  title,
  requests,
  onApprove,
  onReject,
}) => {
  const { isMobile, isTablet } = useResponsive();
  const pendingRequests = requests.filter((req) => req.status === "pending");

  // OTP Modal state
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpAction, setOtpAction] = useState<"approve" | "reject">("approve");
  const [selectedRequest, setSelectedRequest] = useState<SellRequest | null>(
    null
  );
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  // Responsive values
  const padding = isMobile ? 6 : isTablet ? 10 : 12;
  const headerFontSize = isMobile ? 11 : isTablet ? 13 : 14;
  const headerMargin = isMobile ? 6 : isTablet ? 10 : 12;
  const cardGap = isMobile ? 4 : isTablet ? 6 : 8;
  const cardPadding = isMobile ? 6 : isTablet ? 8 : 10;
  const cardFontSize = isMobile ? 10 : isTablet ? 11 : 12;
  const buttonFontSize = isMobile ? 8 : isTablet ? 9 : 10;
  const buttonPadding = isMobile ? "2px 5px" : isTablet ? "3px 6px" : "4px 8px";
  const iconSize = isMobile ? 8 : isTablet ? 9 : 10;

  // Handlers for OTP actions
  const handleApproveClick = (request: SellRequest) => {
    setSelectedRequest(request);
    setOtpAction("approve");
    setShowOtpModal(true);
    setOtpError(undefined);
  };

  const handleRejectClick = (request: SellRequest) => {
    setSelectedRequest(request);
    setOtpAction("reject");
    setShowOtpModal(true);
    setOtpError(undefined);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    // Simulate OTP verification (replace with real API call)
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtpModal(false);
        setOtpLoading(false);
        setOtpError(undefined);
        if (selectedRequest) {
          if (otpAction === "approve") {
            onApprove?.(selectedRequest.id);
          } else {
            onReject?.(selectedRequest.id);
          }
        }
        setSelectedRequest(null);
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 800);
  };

  const handleOtpClose = () => {
    setShowOtpModal(false);
    setSelectedRequest(null);
    setOtpError(undefined);
    setOtpLoading(false);
  };

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 8,
        padding,
        border: "1px solid #334155",
        height: "fit-content",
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#f59e0b",
            fontSize: cardFontSize,
            fontWeight: 600,
          }}
        >
          <Clock size={iconSize + 2} />
          {pendingRequests.length} Pending
        </div>
      </div>

      {pendingRequests.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: cardFontSize,
            padding: isMobile ? "10px 0" : "20px 0",
          }}
        >
          No pending sell requests
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: cardGap }}>
          {pendingRequests.slice(0, 5).map((request) => (
            <div
              key={request.id}
              style={{
                background: "#23263a",
                borderRadius: 8,
                padding: cardPadding,
                border: "1px solid #334155",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 8,
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#fff",
                      fontSize: cardFontSize + 1,
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    {request.userName}
                  </div>
                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: cardFontSize,
                      marginBottom: 4,
                    }}
                  >
                    {request.userEmail}
                  </div>
                  <div
                    style={{
                      color: "#60a5fa",
                      fontSize: cardFontSize,
                      fontWeight: 500,
                    }}
                  >
                    {request.shareName} - {request.sharesToSell} shares
                  </div>
                </div>
                <div
                  style={{
                    textAlign: "right",
                    color: "#f59e0b",
                    fontSize: cardFontSize + 1,
                    fontWeight: 600,
                  }}
                >
                  {`RWF ${request.totalValue.toLocaleString()}`}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 12,
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: cardFontSize - 1,
                  }}
                >
                  {new Date(request.requestDate).toLocaleDateString()}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => handleApproveClick(request)}
                    style={{
                      padding: buttonPadding,
                      borderRadius: 6,
                      border: "none",
                      background: "#10b981",
                      color: "#fff",
                      fontSize: buttonFontSize,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <CheckCircle size={iconSize} />
                    Approve
                  </button>
                  <button
                    onClick={() => handleRejectClick(request)}
                    style={{
                      padding: buttonPadding,
                      borderRadius: 6,
                      border: "none",
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: buttonFontSize,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <XCircle size={iconSize} />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}

          {pendingRequests.length > 5 && (
            <div
              style={{
                textAlign: "center",
                color: "#60a5fa",
                fontSize: cardFontSize,
                fontWeight: 500,
                cursor: "pointer",
                padding: isMobile ? "4px 0" : "8px 0",
              }}
            >
              View all {pendingRequests.length} pending requests
            </div>
          )}
        </div>
      )}

      {/* OTP Modal for Approve/Reject Actions */}
      {showOtpModal && selectedRequest && (
        <SellRequestOtpModal
          action={otpAction}
          requestId={selectedRequest.id}
          userName={selectedRequest.userName}
          shareName={selectedRequest.shareName}
          totalValue={selectedRequest.totalValue}
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          loading={otpLoading}
          error={otpError}
        />
      )}
    </div>
  );
};

export default PendingSellRequestsPanel;
