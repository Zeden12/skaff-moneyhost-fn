import React, { useState } from "react";
import { Check, X, Clock, Calendar } from "lucide-react";
import { OtpModal } from "../admin-common/OtpModal";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";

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

  const isEligibleForSelling = (holdingPeriod: number) => {
    return holdingPeriod >= 3; // 3 months minimum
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

  const columns: TableColumn<SellRequest>[] = [
    {
      key: "userName",
      label: "User",
      align: "left",
      render: (value: React.ReactNode, request: SellRequest) => {
        const userName = typeof value === "string" ? value : String(value);
        return (
          <div>
            <div style={{ color: "#fff", fontWeight: 600, marginBottom: 4 }}>
              {userName}
            </div>
            <div style={{ color: "#94a3b8", fontSize: 14 }}>
              {request.userEmail}
            </div>
          </div>
        );
      },
    },
    {
      key: "shareName",
      label: "Share",
      align: "left",
      render: (value: React.ReactNode) => {
        const shareName = typeof value === "string" ? value : String(value);
        return (
          <div style={{ color: "#fff", fontWeight: 600 }}>{shareName}</div>
        );
      },
    },
    {
      key: "sharesToSell",
      label: "Shares to Sell",
      align: "left",
      render: (value: React.ReactNode) => {
        const sharesToSell = typeof value === "number" ? value : Number(value);
        return (
          <div style={{ color: "#fff", fontWeight: 600 }}>
            {isNaN(sharesToSell) ? "0" : sharesToSell.toLocaleString()}
          </div>
        );
      },
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      align: "left",
      render: (value: React.ReactNode, request: SellRequest) => {
        const sellingPrice = typeof value === "number" ? value : Number(value);
        return (
          <div>
            <div style={{ color: "#fff", fontWeight: 600 }}>
              {isNaN(sellingPrice) ? "0" : sellingPrice.toLocaleString()} Rwf
            </div>
            <div style={{ color: "94a3b8", fontSize: 12 }}>
              Current: {request.currentPrice.toLocaleString()} Rwf
            </div>
          </div>
        );
      },
    },
    {
      key: "totalValue",
      label: "Total Value",
      align: "left",
      render: (value: React.ReactNode) => {
        const totalValue = typeof value === "number" ? value : Number(value);
        return (
          <div style={{ color: "#10b981", fontWeight: 600, fontSize: 16 }}>
            {isNaN(totalValue) ? "0" : totalValue.toLocaleString()} Rwf
          </div>
        );
      },
    },
    {
      key: "holdingPeriod",
      label: "Holding Period",
      align: "left",
      render: (value: React.ReactNode) => {
        const holdingPeriod = typeof value === "number" ? value : Number(value);
        return (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Calendar size={16} color="#94a3b8" />
              <span style={{ color: "#fff", fontWeight: 600 }}>
                {isNaN(holdingPeriod) ? "0" : holdingPeriod} months
              </span>
            </div>
            {!isEligibleForSelling(holdingPeriod) && (
              <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                Minimum 3 months required
              </div>
            )}
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: getStatusColor(status),
              fontWeight: 600,
            }}
          >
            {getStatusIcon(status)}
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </div>
        );
      },
    },
  ];

  const tableActions = (request: SellRequest): TableAction<SellRequest>[] => {
    const actions: TableAction<SellRequest>[] = [];

    if (request.status === "pending") {
      if (isEligibleForSelling(request.holdingPeriod)) {
        actions.push({
          label: "Approve",
          onClick: () => handleAction(request, "approve"),
          backgroundColor: "#10b981",
          icon: <Check size={10} />,
        });
      }

      actions.push({
        label: "Reject",
        onClick: () => handleAction(request, "reject"),
        backgroundColor: "#ef4444",
        icon: <X size={10} />,
      });
    }

    return actions;
  };

  return (
    <>
      <ReusableTable
        title="Sell Requests"
        columns={columns}
        data={requests}
        actions={tableActions}
        emptyMessage="No sell requests found"
        showSearch={true}
        searchPlaceholder="Search sell requests..."
        compact={true}
      />

      {/* OTP Modal */}
      {showOtpModal && selectedRequest && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          error={otpError}
          loading={otpLoading}
        />
      )}
    </>
  );
};

export default SellRequestsTable;
