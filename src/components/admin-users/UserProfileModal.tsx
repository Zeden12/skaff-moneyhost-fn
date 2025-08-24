import React, { useState, useEffect } from "react";
import OtpModal from "../admin-common/OtpModal";
import { User, X } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
  soldShares?: number;
  phone?: string;
};

type UserProfileModalProps = {
  user: User;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

// Enhanced mock data for user details
const mockUserShares = [
  {
    id: "ms1",
    company: "Company A",
    owned: 40,
    invested: 2080000,
    interest: 5,
    currentValue: 2184000,
    profit: 104000,
  },
  {
    id: "ms2",
    company: "Company B",
    owned: 25,
    invested: 1050000,
    interest: 4,
    currentValue: 1092000,
    profit: 42000,
  },
  {
    id: "ms3",
    company: "Company C",
    owned: 15,
    invested: 945000,
    interest: 6,
    currentValue: 1001700,
    profit: 56700,
  },
];

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  // canChangePassword = false,
  open = true,
  // minimal = false,
}) => {
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [transferData, setTransferData] = useState({ amount: "", note: "" });
  const [transferError, setTransferError] = useState("");

  const [activeTab, setActiveTab] = useState<"overview" | "shares">("overview");

  const { isMobile, isTablet } = useResponsive();

  useEffect(() => {
    if (!open) {
      setShowTransferModal(false);
    }
  }, [open]);

  // Removed profile link logic, always use current user

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setTransferError("");
    const amountNum = parseFloat(transferData.amount);
    if (!transferData.amount || isNaN(amountNum) || amountNum <= 0) {
      setTransferError("Please enter a valid amount greater than zero.");
      return;
    }
    // Generate OTP before showing modal
    fetch("{{base_url}}/api/otp/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, action: "transfer_funds" }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setShowOtpModal(true);
        } else {
          setTransferError(
            data.message || "Failed to generate OTP. Please try again."
          );
        }
      })
      .catch(() => {
        setTransferError("Failed to generate OTP. Please try again.");
      });
  };

  const handleOtpConfirm = (otp: string) => {
    // First verify OTP
    fetch("{{base_url}}/api/otp/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, otp, action: "transfer_funds" }),
    })
      .then((res) => res.json())
      .then((otpRes) => {
        if (otpRes.success) {
          // Proceed with transfer if OTP is valid
          fetch("{{base_url}}/api/wallet/admin/add-funds/user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: user.id,
              amount: transferData.amount,
              note: transferData.note,
              otp,
            }),
          })
            .then((res) => res.json())
            .then((data) => {
              setShowOtpModal(false);
              setShowTransferModal(false);
              setTransferData({ amount: "", note: "" });
              alert(
                `Transfer completed successfully to ${user.firstName} ${user.lastName}!`
              );
            })
            .catch(() => {
              setShowOtpModal(false);
              alert("Transfer failed. Please try again.");
            });
        } else {
          setShowOtpModal(false);
          alert("OTP verification failed. Please try again.");
        }
      })
      .catch(() => {
        setShowOtpModal(false);
        alert("OTP verification failed. Please try again.");
      });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    const statusColors = {
      pending: "#f59e0b",
      approved: "#10b981",
      rejected: "#ef4444",
      completed: "#10b981",
    };
    return statusColors[status as keyof typeof statusColors] || "#94a3b8";
  };

  const totalInvested = mockUserShares.reduce(
    (sum, share) => sum + share.invested,
    0
  );
  const totalCurrentValue = mockUserShares.reduce(
    (sum, share) => sum + share.currentValue,
    0
  );
  const totalProfit = mockUserShares.reduce(
    (sum, share) => sum + share.profit,
    0
  );

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 4000,
        padding: isMobile ? 4 : 15,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: isMobile ? 0 : 18,
          padding: 0,
          maxWidth: isMobile ? "100vw" : 600,
          width: "100%",
          minHeight: isMobile ? undefined : 600,
          maxHeight: isMobile ? "100vh" : "92vh",
          overflow: "hidden",
          border: "1.5px solid #334155",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isMobile ? "16px 10px 0 10px" : "32px 40px 0 40px",
            borderBottom: "1.5px solid #334155",
            paddingBottom: isMobile ? 10 : 24,
          }}
        >
          <div>
            <h2
              style={{
                color: "#fff",
                fontSize: 20,
                fontWeight: 800,
                margin: 0,
                marginBottom: 4,
                letterSpacing: 0.5,
              }}
            >
              User Profile
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
                fontWeight: 500,
              }}
            >
              {user.firstName} {user.lastName} ({user.email})
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#94a3b8",
              fontSize: 24,
              cursor: "pointer",
              padding: 4,
              borderRadius: 4,
            }}
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid #334155",
            padding: isMobile ? "0 10px" : "0 40px",
            overflowX: isMobile ? "auto" : undefined,
          }}
        >
          {[
            { key: "overview", label: "Overview" },
            { key: "shares", label: "Shares" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              style={{
                background: "transparent",
                border: "none",
                color: activeTab === tab.key ? "#fff" : "#94a3b8",
                padding: isMobile ? "10px 10px" : "16px 24px",
                fontSize: isMobile ? 10 : 12,
                fontWeight: 600,
                cursor: "pointer",
                borderBottom:
                  activeTab === tab.key ? "2px solid #3b82f6" : "none",
                transition: "all 0.2s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          style={{
            padding: isMobile ? "16px 10px 16px 10px" : "32px 40px 40px 40px",
            maxHeight: isMobile ? "calc(100vh - 120px)" : "calc(92vh - 180px)",
            overflowY: "auto",
          }}
        >
          {activeTab === "overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Profile Information */}
              <div
                style={{
                  background: "#23263a",
                  borderRadius: 14,
                  padding: 24,
                  border: "1.5px solid #334155",
                }}
              >
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 15,
                    fontWeight: 700,
                    margin: "0 0 18px 0",
                  }}
                >
                  Profile Information
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile
                      ? "1fr"
                      : "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Name
                    </div>
                    <div
                      style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}
                    >
                      {user.firstName} {user.lastName}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Email
                    </div>
                    <div
                      style={{
                        color: "#60a5fa",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {user.email}
                    </div>
                  </div>
                  {user.phone && (
                    <div>
                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: 13,
                          fontWeight: 500,
                          marginBottom: 4,
                        }}
                      >
                        Phone
                      </div>
                      <div
                        style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}
                      >
                        {user.phone}
                      </div>
                    </div>
                  )}
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Status
                    </div>
                    <div>
                      <span
                        style={{
                          background: `${getStatusColor(user.status)}20`,
                          color: getStatusColor(user.status),
                          padding: "4px 8px",
                          borderRadius: 6,
                          fontSize: 10,
                          fontWeight: 500,
                          textTransform: "capitalize",
                        }}
                      >
                        {user.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Overview */}
              <div
                style={{
                  background: "#23263a",
                  borderRadius: 14,
                  padding: 24,
                  border: "1.5px solid #334155",
                }}
              >
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 15,
                    fontWeight: 700,
                    margin: "0 0 18px 0",
                  }}
                >
                  Financial Overview
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile
                      ? "1fr"
                      : "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Current Balance
                    </div>
                    <div
                      style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}
                    >
                      {formatCurrency(user.balance)}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Total Invested
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {formatCurrency(totalInvested)}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Current Value
                    </div>
                    <div
                      style={{
                        color: "#3b82f6",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {formatCurrency(totalCurrentValue)}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Total Profit
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      +{formatCurrency(totalProfit)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "12px 24px",
                    fontWeight: 600,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                  onClick={() => setShowTransferModal(true)}
                >
                  Transfer Funds
                </button>
              </div>
            </div>
          )}

          {activeTab === "shares" && (
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: 700,
                  margin: "0 0 18px 0",
                }}
              >
                User Shares
              </h3>
              {isMobile ? (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 10 }}
                >
                  {mockUserShares.map((share) => (
                    <div
                      key={share.id}
                      style={{
                        background: "#23263a",
                        borderRadius: 12,
                        padding: 12,
                        border: "1px solid #334155",
                        marginBottom: 6,
                      }}
                    >
                      <div style={{ color: "#fff", fontWeight: 600 }}>
                        {share.company}
                      </div>
                      <div style={{ color: "#cbd5e1" }}>
                        Shares Owned: {share.owned}
                      </div>
                      <div style={{ color: "#cbd5e1" }}>
                        Invested: {formatCurrency(share.invested)}
                      </div>
                      <div style={{ color: "#3b82f6", fontWeight: 600 }}>
                        Current Value: {formatCurrency(share.currentValue)}
                      </div>
                      <div style={{ color: "#10b981", fontWeight: 600 }}>
                        Profit: +{formatCurrency(share.profit)}
                      </div>
                      <div style={{ color: "#cbd5e1" }}>
                        Interest: {share.interest}%
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    background: "#23263a",
                    borderRadius: 12,
                    padding: 24,
                    border: "1px solid #334155",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: isMobile ? 11 : 14,
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          borderBottom: "1px solid #334155",
                        }}
                      >
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          Company
                        </th>
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          Shares Owned
                        </th>
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          Invested Amount
                        </th>
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 12,
                            textTransform: "uppercase",
                          }}
                        >
                          Current Value
                        </th>
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          Profit
                        </th>
                        <th
                          style={{
                            padding: isMobile ? "6px 6px" : "12px 16px",
                            textAlign: "left",
                            color: "#94a3b8",
                            fontWeight: 500,
                            fontSize: 10,
                            textTransform: "uppercase",
                          }}
                        >
                          Interest %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUserShares.map((share) => (
                        <tr
                          key={share.id}
                          style={{
                            borderBottom: "1px solid #334155",
                          }}
                        >
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#fff",
                              fontWeight: 600,
                              fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            {share.company}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                               fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            {share.owned}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                               fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            {formatCurrency(share.invested)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#3b82f6",
                              fontWeight: 600,
                               fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            {formatCurrency(share.currentValue)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#10b981",
                              fontWeight: 600,
                               fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            +{formatCurrency(share.profit)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                               fontSize: isMobile ? 8 : 10,
                            }}
                          >
                            {share.interest}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Transfer Funds Modal */}
      {showTransferModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 5000,
          }}
          onClick={() => setShowTransferModal(false)}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              maxWidth: 400,
              width: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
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
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#fff",
                  margin: 0,
                }}
              >
                Transfer Funds to User
              </h3>
              <button
                onClick={() => setShowTransferModal(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  padding: 4,
                  borderRadius: 4,
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleTransfer}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Recipient
                </label>
                <div
                  style={{
                    background: "#10b98120",
                    border: "1px solid #10b98140",
                    borderRadius: 8,
                    padding: "12px 16px",
                    marginTop: 8,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <User size={16} color="#10b981" />
                  <div>
                    <div
                      style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}
                    >
                      {user.firstName} {user.lastName}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>
                      {user.email}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Amount
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  max="1000"
                  value={transferData.amount}
                  onChange={(e) =>
                    setTransferData({ ...transferData, amount: e.target.value })
                  }
                  placeholder="Enter amount"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: "1px solid #334155",
                    background: "#0f172a",
                    color: "#fff",
                    fontSize: 14,
                    outline: "none",
                  }}
                  required
                />
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Note (Optional)
                </label>
                <textarea
                  value={transferData.note}
                  onChange={(e) =>
                    setTransferData({ ...transferData, note: e.target.value })
                  }
                  placeholder="Add a note..."
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: "1px solid #334155",
                    background: "#0f172a",
                    color: "#fff",
                    fontSize: 14,
                    outline: "none",
                    resize: "vertical",
                    minHeight: 80,
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button
                  type="submit"
                  style={{
                    background: "#3b82f6",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px 24px",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                    flex: 1,
                  }}
                >
                  Transfer Funds
                </button>
                {transferError && (
                  <div
                    style={{
                      color: "#ef4444",
                      marginTop: 8,
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {transferError}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setShowTransferModal(false)}
                  style={{
                    background: "#334155",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px 24px",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                    flex: 1,
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
          title="Confirm Transfer"
          message="Enter the OTP to confirm the transfer"
        />
      )}
    </div>
  );
};

export default UserProfileModal;
