import React, { useState, useEffect } from "react";
import OtpModal from "../admin-common/OtpModal";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  User,
  Building,
  Eye,
  X,
  Link,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import {
  parseProfileLink,
  getUserSuggestions,
  ProfileLinkData,
} from "../../utils/profileLinkUtils";
import { useResponsive } from "../../hooks/useResponsive";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
  sellRequests?: number;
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

const mockSellRequests = [
  {
    id: "sr1",
    shareName: "Company A",
    sharesToSell: 5,
    sellingPrice: 105000,
    totalValue: 525000,
    requestDate: "2024-06-15T10:30:00Z",
    status: "pending" as const,
  },
  {
    id: "sr2",
    shareName: "Company B",
    sharesToSell: 3,
    sellingPrice: 85000,
    totalValue: 255000,
    requestDate: "2024-06-14T14:20:00Z",
    status: "approved" as const,
  },
  {
    id: "sr3",
    shareName: "Company A",
    sharesToSell: 2,
    sellingPrice: 95000,
    totalValue: 190000,
    requestDate: "2024-06-13T09:15:00Z",
    status: "rejected" as const,
  },
];

const mockTransactions = [
  {
    id: "tx1",
    type: "investment",
    amount: 1000000,
    status: "completed",
    date: "2024-06-01T10:30:00Z",
    description: "Investment in Company A shares",
  },
  {
    id: "tx2",
    type: "withdrawal",
    amount: 500000,
    status: "pending",
    date: "2024-06-10T14:20:00Z",
    description: "Withdrawal request via Agent",
  },
  {
    id: "tx3",
    type: "transfer",
    amount: 250000,
    status: "completed",
    date: "2024-06-05T09:15:00Z",
    description: "Transfer to User B",
  },
];

const mockUsers = [
  { id: "2", name: "Alice Smith", email: "alice@example.com" },
  { id: "3", name: "Bob Brown", email: "bob@example.com" },
  { id: "4", name: "Maria Garcia", email: "maria.garcia@example.com" },
  { id: "5", name: "David Kim", email: "david.kim@example.com" },
];

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  canChangePassword = false,
  open = true,
  minimal = false,
}) => {
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [transferData, setTransferData] = useState({
    profileLink: "",
    amount: "",
    note: "",
  });
  const [parsedRecipient, setParsedRecipient] =
    useState<ProfileLinkData | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<
    Array<{ id: string; name: string; email: string }>
  >([]);
  const [activeTab, setActiveTab] = useState<
    "overview" | "shares" | "sellRequests" | "transactions"
  >("overview");

  const { isMobile, isTablet } = useResponsive();

  useEffect(() => {
    if (!open) {
      setShowTransferModal(false);
    }
  }, [open]);

  const handleProfileLinkChange = (value: string) => {
    setTransferData({ ...transferData, profileLink: value });

    if (value.trim()) {
      const parsed = parseProfileLink(value);
      setParsedRecipient(parsed);

      // Show suggestions
      const userSuggestions = getUserSuggestions(value);
      setSuggestions(userSuggestions);
      setShowSuggestions(userSuggestions.length > 0);
    } else {
      setParsedRecipient(null);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const fullProfileLink = `https://platform.com/profile/${user.id}`;
    setTransferData({ ...transferData, profileLink: fullProfileLink });
    setParsedRecipient({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      isValid: true,
    });
    setShowSuggestions(false);
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    if (!parsedRecipient?.isValid) {
      alert("Please enter a valid profile link");
      return;
    }

    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    console.log("Transfer confirmed with OTP:", otp);
    console.log("Transfer data:", transferData);
    console.log("Recipient:", parsedRecipient);
    setShowOtpModal(false);
    setShowTransferModal(false);
    setTransferData({ profileLink: "", amount: "", note: "" });
    setParsedRecipient(null);
    // Show success message
    alert(`Transfer completed successfully to ${parsedRecipient?.userName}!`);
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
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 4000,
        padding: isMobile ? 4 : 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: isMobile ? 0 : 18,
          padding: 0,
          maxWidth: isMobile ? "100vw" : 900,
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
                fontSize: 24,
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
            { key: "sellRequests", label: "Sell Requests" },
            { key: "transactions", label: "Transactions" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              style={{
                background: "transparent",
                border: "none",
                color: activeTab === tab.key ? "#fff" : "#94a3b8",
                padding: isMobile ? "10px 10px" : "16px 24px",
                fontSize: isMobile ? 12 : 14,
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
                    fontSize: 18,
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
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Name
                    </div>
                    <div
                      style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}
                    >
                      {user.firstName} {user.lastName}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Email
                    </div>
                    <div
                      style={{
                        color: "#60a5fa",
                        fontSize: 16,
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
                          fontSize: 12,
                          fontWeight: 500,
                          marginBottom: 4,
                        }}
                      >
                        Phone
                      </div>
                      <div
                        style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}
                      >
                        {user.phone}
                      </div>
                    </div>
                  )}
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 12,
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
                          fontSize: 12,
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
                    fontSize: 18,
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
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Current Balance
                    </div>
                    <div
                      style={{ color: "#fff", fontSize: 18, fontWeight: 700 }}
                    >
                      {formatCurrency(user.balance)}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Total Invested
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 18,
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
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Current Value
                    </div>
                    <div
                      style={{
                        color: "#3b82f6",
                        fontSize: 18,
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
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 4,
                      }}
                    >
                      Total Profit
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 18,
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
                    fontSize: 14,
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
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {mockUserShares.map((share) => (
                    <div key={share.id} style={{ background: "#23263a", borderRadius: 12, padding: 12, border: "1px solid #334155", marginBottom: 6 }}>
                      <div style={{ color: "#fff", fontWeight: 600 }}>{share.company}</div>
                      <div style={{ color: "#cbd5e1" }}>Shares Owned: {share.owned}</div>
                      <div style={{ color: "#cbd5e1" }}>Invested: {formatCurrency(share.invested)}</div>
                      <div style={{ color: "#3b82f6", fontWeight: 600 }}>Current Value: {formatCurrency(share.currentValue)}</div>
                      <div style={{ color: "#10b981", fontWeight: 600 }}>Profit: +{formatCurrency(share.profit)}</div>
                      <div style={{ color: "#cbd5e1" }}>Interest: {share.interest}%</div>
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
                            fontSize: 12,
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
                            fontSize: 12,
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
                            fontSize: 12,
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
                            fontSize: 12,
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
                            fontSize: 12,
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
                            }}
                          >
                            {share.company}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {share.owned}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {formatCurrency(share.invested)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#3b82f6",
                              fontWeight: 600,
                            }}
                          >
                            {formatCurrency(share.currentValue)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#10b981",
                              fontWeight: 600,
                            }}
                          >
                            +{formatCurrency(share.profit)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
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

          {activeTab === "sellRequests" && (
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: 700,
                  margin: "0 0 18px 0",
                }}
              >
                Sell Requests
              </h3>
              {isMobile ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {mockSellRequests.map((request) => (
                    <div key={request.id} style={{ background: "#23263a", borderRadius: 12, padding: 12, border: "1px solid #334155", marginBottom: 6 }}>
                      <div style={{ color: "#fff", fontWeight: 600 }}>{request.shareName}</div>
                      <div style={{ color: "#cbd5e1" }}>Shares to Sell: {request.sharesToSell}</div>
                      <div style={{ color: "#cbd5e1" }}>Selling Price: {formatCurrency(request.sellingPrice)}</div>
                      <div style={{ color: "#3b82f6", fontWeight: 600 }}>Total Value: {formatCurrency(request.totalValue)}</div>
                      <div style={{ color: "#cbd5e1" }}>Request Date: {formatDate(request.requestDate)}</div>
                      <div style={{ color: getStatusColor(request.status), fontWeight: 600 }}>Status: {request.status}</div>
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
                            fontSize: 12,
                            textTransform: "uppercase",
                          }}
                        >
                          Share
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
                          Shares to Sell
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
                          Selling Price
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
                          Total Value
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
                          Request Date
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
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockSellRequests.map((request) => (
                        <tr
                          key={request.id}
                          style={{
                            borderBottom: "1px solid #334155",
                          }}
                        >
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#fff",
                              fontWeight: 600,
                            }}
                          >
                            {request.shareName}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {request.sharesToSell}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {formatCurrency(request.sellingPrice)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#3b82f6",
                              fontWeight: 600,
                            }}
                          >
                            {formatCurrency(request.totalValue)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {formatDate(request.requestDate)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                            }}
                          >
                            <span
                              style={{
                                background: `${getStatusColor(request.status)}20`,
                                color: getStatusColor(request.status),
                                padding: "4px 8px",
                                borderRadius: 6,
                                fontSize: 12,
                                fontWeight: 500,
                                textTransform: "capitalize",
                              }}
                            >
                              {request.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "transactions" && (
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: 700,
                  margin: "0 0 18px 0",
                }}
              >
                Transaction History
              </h3>
              {isMobile ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {mockTransactions.map((transaction) => (
                    <div key={transaction.id} style={{ background: "#23263a", borderRadius: 12, padding: 12, border: "1px solid #334155", marginBottom: 6 }}>
                      <div style={{ color: "#fff", fontWeight: 600 }}>{transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</div>
                      <div style={{ color: "#cbd5e1" }}>Amount: {formatCurrency(transaction.amount)}</div>
                      <div style={{ color: "#cbd5e1" }}>Description: {transaction.description}</div>
                      <div style={{ color: "#cbd5e1" }}>Date: {formatDate(transaction.date)}</div>
                      <div style={{ color: getStatusColor(transaction.status), fontWeight: 600 }}>Status: {transaction.status}</div>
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
                            fontSize: 12,
                            textTransform: "uppercase",
                          }}
                        >
                          Type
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
                          Amount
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
                          Description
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
                          Date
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
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockTransactions.map((transaction) => (
                        <tr
                          key={transaction.id}
                          style={{
                            borderBottom: "1px solid #334155",
                          }}
                        >
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#fff",
                              fontWeight: 600,
                            }}
                          >
                            {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {formatCurrency(transaction.amount)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {transaction.description}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                              color: "#cbd5e1",
                            }}
                          >
                            {formatDate(transaction.date)}
                          </td>
                          <td
                            style={{
                              padding: isMobile ? "6px 6px" : "12px 16px",
                            }}
                          >
                            <span
                              style={{
                                background: `${getStatusColor(
                                  transaction.status
                                )}20`,
                                color: getStatusColor(transaction.status),
                                padding: "4px 8px",
                                borderRadius: 6,
                                fontSize: 12,
                                fontWeight: 500,
                                textTransform: "capitalize",
                              }}
                            >
                              {transaction.status}
                            </span>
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
                  Recipient Profile Link
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    value={transferData.profileLink}
                    onChange={(e) => handleProfileLinkChange(e.target.value)}
                    placeholder="Enter profile link"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: `1px solid ${
                        parsedRecipient?.isValid === false &&
                        transferData.profileLink.trim()
                          ? "#ef4444"
                          : parsedRecipient?.isValid === true
                          ? "#10b981"
                          : "#334155"
                      }`,
                      background: "#0f172a",
                      color: "#fff",
                      fontSize: 14,
                      outline: "none",
                      paddingLeft: 40,
                    }}
                    required
                  />
                  <Link
                    size={18}
                    style={{
                      position: "absolute",
                      left: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                    }}
                  />
                  {parsedRecipient?.isValid === true && (
                    <CheckCircle
                      size={18}
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#10b981",
                      }}
                    />
                  )}
                  {parsedRecipient?.isValid === false &&
                    transferData.profileLink.trim() && (
                      <AlertCircle
                        size={18}
                        style={{
                          position: "absolute",
                          right: 12,
                          top: "50%",
                          transform: "translateY(-50%)",
                          color: "#ef4444",
                        }}
                      />
                    )}
                </div>

                {/* Recipient Info Display */}
                {parsedRecipient?.isValid && (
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
                        {parsedRecipient.userName}
                      </div>
                      <div style={{ color: "#94a3b8", fontSize: 12 }}>
                        {parsedRecipient.userEmail}
                      </div>
                    </div>
                  </div>
                )}

                {/* Suggestions Dropdown */}
                {showSuggestions && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      right: 0,
                      background: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: 8,
                      maxHeight: 200,
                      overflowY: "auto",
                      zIndex: 1000,
                      marginTop: 4,
                    }}
                  >
                    {suggestions.map((user) => (
                      <div
                        key={user.id}
                        onClick={() => handleSuggestionClick(user)}
                        style={{
                          padding: "12px 16px",
                          cursor: "pointer",
                          borderBottom: "1px solid #334155",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#334155";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                        }}
                      >
                        <User size={16} color="#60a5fa" />
                        <div>
                          <div style={{ color: "#fff", fontSize: 14 }}>
                            {user.name}
                          </div>
                          <div style={{ color: "#94a3b8", fontSize: 12 }}>
                            {user.email}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Amount
                </label>
                <input
                  type="number"
                  min="1"
                  max={user.balance}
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
