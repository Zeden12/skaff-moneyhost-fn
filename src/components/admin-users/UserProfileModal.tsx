import React, { useState, useEffect } from "react";
import OtpModal from "../admin-common/OtpModal";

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
  const isAdmin = minimal && user.email === "admin@email.com";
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
            minWidth: 480,
            color: "#fff",
            maxHeight: "80vh",
            overflowY: "auto",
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
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
            {isAdmin ? "Admin Profile" : "Profile"}
          </h2>
          <div style={{ marginBottom: 16 }}>
            <div>
              <b>Name:</b> {user.firstName} {user.lastName}
            </div>
            <div>
              <b>Email:</b> {user.email}
            </div>
            {user.phone && (
              <div>
                <b>Phone:</b> {user.phone}
              </div>
            )}
            {canChangePassword && (
              <button
                style={{
                  marginTop: 18,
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
                onClick={() => setShowChangePass(true)}
              >
                Change Password
              </button>
            )}
            {showChangePass && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  background: "rgba(0,0,0,0.5)",
                  zIndex: 3000,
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
                  <form onSubmit={handleChangePassword}>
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
          </div>
          {/* Only show the rest if not minimal */}
          {!minimal && (
            <>
              {/* Transfer Button */}
              <button
                onClick={() => setShowTransferModal(true)}
                style={{
                  padding: "10px 20px",
                  background: "#3b82f6",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Transfer Funds
              </button>

              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  margin: "18px 0 8px 0",
                }}
              >
                Investments
              </h3>
              <table style={{ width: "100%", marginBottom: 12 }}>
                <thead>
                  <tr style={{ color: "#a78bfa" }}>
                    <th style={{ textAlign: "left", padding: 6 }}>Share</th>
                    <th style={{ textAlign: "right", padding: 6 }}>Amount</th>
                    <th style={{ textAlign: "right", padding: 6 }}>Interest</th>
                    <th style={{ textAlign: "center", padding: 6 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockInvestments.map((inv) => (
                    <tr key={inv.id}>
                      <td style={{ padding: 6 }}>{inv.share}</td>
                      <td style={{ padding: 6, textAlign: "right" }}>
                        ${inv.amount}
                      </td>
                      <td style={{ padding: 6, textAlign: "right" }}>
                        ${inv.interest}
                      </td>
                      <td style={{ padding: 6, textAlign: "center" }}>
                        {inv.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  margin: "18px 0 8px 0",
                }}
              >
                Sell Requests
              </h3>
              <table style={{ width: "100%", marginBottom: 12 }}>
                <thead>
                  <tr style={{ color: "#f59e0b" }}>
                    <th style={{ textAlign: "left", padding: 6 }}>Share</th>
                    <th style={{ textAlign: "right", padding: 6 }}>Shares</th>
                    <th style={{ textAlign: "right", padding: 6 }}>
                      Selling Price
                    </th>
                    <th style={{ textAlign: "right", padding: 6 }}>
                      Total Value
                    </th>
                    <th style={{ textAlign: "center", padding: 6 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSellRequests.map((req) => (
                    <tr key={req.id}>
                      <td style={{ padding: 6 }}>{req.shareName}</td>
                      <td style={{ padding: 6, textAlign: "right" }}>
                        {req.sharesToSell}
                      </td>
                      <td style={{ padding: 6, textAlign: "right" }}>
                        ${req.sellingPrice.toLocaleString()}
                      </td>
                      <td style={{ padding: 6, textAlign: "right" }}>
                        ${req.totalValue.toLocaleString()}
                      </td>
                      <td style={{ padding: 6, textAlign: "center" }}>
                        <span
                          style={{
                            color:
                              req.status === "approved"
                                ? "#10b981"
                                : req.status === "rejected"
                                ? "#ef4444"
                                : "#f59e0b",
                            fontWeight: 600,
                          }}
                        >
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>

      {/* Transfer Modal */}
      {showTransferModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1100,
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
              onClick={() => setShowTransferModal(false)}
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
              Transfer Funds
            </h2>
            <form onSubmit={handleTransfer}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 8 }}>
                  From: {user.firstName} {user.lastName} ($
                  {user.balance.toLocaleString()})
                </label>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 8 }}>To:</label>
                <select
                  value={transferData.recipientId}
                  onChange={(e) =>
                    setTransferData((prev) => ({
                      ...prev,
                      recipientId: e.target.value,
                    }))
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "1px solid #334155",
                    background: "#1e293b",
                    color: "#fff",
                    fontSize: 14,
                  }}
                >
                  <option value="">Select recipient</option>
                  {mockUsers
                    .filter((u) => u.id !== user.id)
                    .map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.email})
                      </option>
                    ))}
                </select>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", marginBottom: 8 }}>
                  Amount ($):
                </label>
                <input
                  type="number"
                  value={transferData.amount}
                  onChange={(e) =>
                    setTransferData((prev) => ({
                      ...prev,
                      amount: e.target.value,
                    }))
                  }
                  required
                  min="0.01"
                  max={user.balance}
                  step="0.01"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "1px solid #334155",
                    background: "#1e293b",
                    color: "#fff",
                    fontSize: 14,
                  }}
                />
              </div>
              <div
                style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
              >
                <button
                  type="button"
                  onClick={() => setShowTransferModal(false)}
                  style={{
                    padding: "8px 16px",
                    background: "#334155",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 16px",
                    background: "#3b82f6",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Transfer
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
        />
      )}
    </>
  );
};

export default UserProfileModal;
