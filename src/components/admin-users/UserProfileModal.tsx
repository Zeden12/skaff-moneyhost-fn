import React, { useState, useEffect } from "react";
import OtpModal from "../admin-common/OtpModal";
import EditProfileModal from "../admin-common/EditProfileModal";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
  sellRequests?: number;
  soldShares?: number;
  phone?: string; // Added phone field
};

type UserProfileModalProps = {
  user: User;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

// Mock data for demonstration
const mockInvestments = [
  {
    id: "inv1",
    share: "Company A",
    amount: 1000,
    interest: 50,
    status: "active",
  },
  {
    id: "inv2",
    share: "Company B",
    amount: 2000,
    interest: 120,
    status: "active",
  },
];

// Mock sell requests data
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
    amount: 1000,
    status: "completed",
    date: "2024-06-01",
  },
  {
    id: "tx2",
    type: "withdrawal",
    amount: 500,
    status: "pending",
    date: "2024-06-10",
  },
];
const mockDocuments = [
  { id: "doc1", type: "ID Card", status: "approved", url: "#" },
  { id: "doc2", type: "Selfie", status: "pending", url: "#" },
];

// Mock users for transfer dropdown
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
    recipientId: "",
    amount: "",
  });
  const [showChangePass, setShowChangePass] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  useEffect(() => {
    if (!open) {
      setShowChangePass(false);
      setShowTransferModal(false);
    }
  }, [open]);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process transfer
    console.log("Transfer confirmed with OTP:", otp);
    console.log("Transfer data:", transferData);
    setShowOtpModal(false);
    setShowTransferModal(false);
    setTransferData({ recipientId: "", amount: "" });
    // You could show a success message here
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    // TODO: Integrate with backend
    setSuccess(true);
    setPassword("");
    setConfirmPassword("");
    setTimeout(() => setShowChangePass(false), 1200);
  };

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
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: 18,
          padding: 0,
          maxWidth: 520,
          width: "100%",
          minHeight: 520,
          maxHeight: "92vh",
          overflow: "hidden",
          border: "1.5px solid #334155",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "32px 40px 0 40px",
            borderBottom: "1.5px solid #334155",
            paddingBottom: 24,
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
              background: "none",
              color: "#94a3b8",
              cursor: "pointer",
              padding: 10,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s, color 0.2s",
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
            <svg width="24" height="24" viewBox="0 0 20 20">
              <path
                d="M10 8.586l4.95-4.95 1.414 1.414L11.414 10l4.95 4.95-1.414 1.414L10 11.414l-4.95 4.95-1.414-1.414L8.586 10l-4.95-4.95L5.05 3.636 10 8.586z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
        <div
          style={{
            padding: "40px 40px 0 40px",
            maxHeight: "calc(92vh - 120px)",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Profile Information */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 14,
              padding: 36,
              marginBottom: 32,
              border: "1.5px solid #334155",
              width: "100%",
              maxWidth: 420,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 700,
                margin: "0 0 18px 0",
                letterSpacing: 0.2,
              }}
            >
              Profile Information
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 22,
                width: "100%",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Name
                </div>
                <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                  {user.firstName} {user.lastName}
                </div>
              </div>
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Email
                </div>
                <div
                  style={{ color: "#60a5fa", fontSize: 16, fontWeight: 700 }}
                >
                  {user.email}
                </div>
              </div>
              {user.phone && (
                <div>
                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: 14,
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    Phone
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                    {user.phone}
                  </div>
                </div>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
                marginTop: 32,
                width: "100%",
                alignItems: "center",
              }}
            >
              <button
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px 32px",
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                  width: "100%",
                  maxWidth: 260,
                  boxShadow: "0 1px 4px rgba(60,60,120,0.10)",
                  marginBottom: 0,
                }}
                onClick={() => setShowEditProfile(true)}
              >
                Edit Profile
              </button>
              <button
                style={{
                  background: "#a78bfa",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px 32px",
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                  width: "100%",
                  maxWidth: 260,
                  boxShadow: "0 1px 4px rgba(60,60,120,0.10)",
                }}
                onClick={() => setShowChangePass(true)}
              >
                Change Password
              </button>
            </div>
            {showChangePass && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  background: "rgba(0,0,0,0.5)",
                  zIndex: 5000,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "#23263a",
                    borderRadius: 16,
                    padding: 32,
                    minWidth: 340,
                    color: "#fff",
                    maxWidth: 400,
                    boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
                    position: "relative",
                  }}
                >
                  <button
                    onClick={() => setShowChangePass(false)}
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
                  <h2
                    style={{ fontSize: 22, fontWeight: 700, marginBottom: 18 }}
                  >
                    Change Password
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setError("");
                      setSuccess(false);
                      if (password.length < 6) {
                        setError("Password must be at least 6 characters.");
                        return;
                      }
                      if (password !== confirmPassword) {
                        setError("Passwords do not match.");
                        return;
                      }
                      setSuccess(true);
                      setPassword("");
                      setConfirmPassword("");
                      setTimeout(() => setShowChangePass(false), 1200);
                    }}
                  >
                    <input
                      type="password"
                      placeholder="New password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        width: "100%",
                        padding: 12,
                        borderRadius: 8,
                        background: "#1e293b",
                        border: "1px solid #334155",
                        color: "#fff",
                        marginBottom: 10,
                        fontSize: 15,
                      }}
                      required
                    />
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      style={{
                        width: "100%",
                        padding: 12,
                        borderRadius: 8,
                        background: "#1e293b",
                        border: "1px solid #334155",
                        color: "#fff",
                        marginBottom: 10,
                        fontSize: 15,
                      }}
                      required
                    />
                    {error && (
                      <div
                        style={{
                          color: "#ef4444",
                          fontSize: 13,
                          marginBottom: 8,
                        }}
                      >
                        {error}
                      </div>
                    )}
                    {success && (
                      <div
                        style={{
                          color: "#10b981",
                          fontWeight: 600,
                          fontSize: 16,
                          marginBottom: 8,
                        }}
                      >
                        Password changed successfully!
                      </div>
                    )}
                    <button
                      type="submit"
                      style={{
                        background: "#2563eb",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "10px 18px",
                        fontWeight: 600,
                        fontSize: 15,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      Save Password
                    </button>
                  </form>
                </div>
              </div>
            )}
            {showEditProfile && (
              <EditProfileModal
                admin={user}
                onClose={() => setShowEditProfile(false)}
                onSave={(updated) => {
                  // TODO: Save logic (mock for now)
                  setShowEditProfile(false);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
