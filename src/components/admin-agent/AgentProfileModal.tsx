import React from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import EditProfileModal from "../admin-common/EditProfileModal";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
  balance?: number;
  phone?: string; // Added phone to the type
};

type AgentProfileModalProps = {
  agent: Agent;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

const AgentProfileModal: React.FC<AgentProfileModalProps> = ({
  agent,
  onClose,
  canChangePassword = false,
  open = true,
  minimal = false,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Mock balance data (in real app, this would come from the backend)
  const balanceData = {
    currentBalance: agent.balance || 0,
    totalDeposits: (agent.balance || 0) + 500000,
    totalWithdrawals: 300000,
    todayDeposits: 150000,
    todayWithdrawals: 75000,
  };

  const [showChangePass, setShowChangePass] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false);
  const [showEditProfile, setShowEditProfile] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      setShowChangePass(false);
    }
  }, [open]);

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
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 0,
          maxWidth: 800,
          width: "100%",
          maxHeight: "90vh",
          overflow: "hidden",
          border: "1px solid #334155",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 24px 0 24px",
            borderBottom: "1px solid #334155",
            paddingBottom: 20,
          }}
        >
          <div>
            <h2
              style={{
                color: "#fff",
                fontSize: 24,
                fontWeight: 700,
                margin: 0,
                marginBottom: 4,
              }}
            >
              {minimal ? "Agent Profile" : "Agent Profile & Balance"}
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
              }}
            >
              {agent.name} ({agent.email})
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              color: "#94a3b8",
              cursor: "pointer",
              padding: 8,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path
                d="M10 8.586l4.95-4.95 1.414 1.414L11.414 10l4.95 4.95-1.414 1.414L10 11.414l-4.95 4.95-1.414-1.414L8.586 10l-4.95-4.95L5.05 3.636 10 8.586z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <div
          style={{
            padding: "24px 24px 0 24px",
            maxHeight: "calc(90vh - 100px)",
            overflowY: "auto",
          }}
        >
          {/* Profile Information */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              marginBottom: 24,
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 600,
                margin: "0 0 18px 0",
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
                  {agent.name}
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
                  {agent.email}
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
                  Location
                </div>
                <div
                  style={{ color: "#a78bfa", fontSize: 16, fontWeight: 600 }}
                >
                  {agent.location}
                </div>
              </div>
              {minimal && agent.phone && (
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
                    {agent.phone}
                  </div>
                </div>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: minimal ? "row" : "column",
                gap: minimal ? 12 : 0,
                marginTop: minimal ? 18 : 0,
                justifyContent: minimal ? "flex-end" : undefined,
              }}
            >
              {minimal && (
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                  onClick={() => setShowEditProfile(true)}
                >
                  Edit Profile
                </button>
              )}
              {canChangePassword && (
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                  onClick={() => setShowChangePass(true)}
                >
                  Change Password
                </button>
              )}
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
            {showEditProfile && (
              <EditProfileModal
                agent={agent}
                onClose={() => setShowEditProfile(false)}
                onSave={(updated) => {
                  // TODO: Save logic (mock for now)
                  console.log("Profile updated:", updated);
                  setShowEditProfile(false);
                }}
              />
            )}
          </div>

          {/* Only show the rest if not minimal */}
          {!minimal && (
            <>
              {/* Balance Information */}
              <div
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: 20,
                  marginBottom: 24,
                  border: "1px solid #334155",
                }}
              >
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: 600,
                    margin: "0 0 16px 0",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Wallet size={20} />
                  Balance Information
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      background: "#1e293b",
                      borderRadius: 6,
                      padding: 16,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 14,
                        fontWeight: 500,
                        marginBottom: 8,
                      }}
                    >
                      Served Users
                    </div>
                    <div
                      style={{
                        color: "#fff",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {120}{" "}
                      {/* mock value, replace with real data if available */}
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#1e293b",
                      borderRadius: 6,
                      padding: 16,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 14,
                        fontWeight: 500,
                        marginBottom: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <TrendingUp size={16} />
                      Total Deposits
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {formatCurrency(balanceData.totalDeposits)}
                    </div>
                    <div
                      style={{
                        color: "#10b981",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      +{formatCurrency(balanceData.todayDeposits)} today
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#1e293b",
                      borderRadius: 6,
                      padding: 16,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        color: "#94a3b8",
                        fontSize: 14,
                        fontWeight: 500,
                        marginBottom: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <TrendingDown size={16} />
                      Total Withdrawals
                    </div>
                    <div
                      style={{
                        color: "#ef4444",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {formatCurrency(balanceData.totalWithdrawals)}
                    </div>
                    <div
                      style={{
                        color: "#ef4444",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      +{formatCurrency(balanceData.todayWithdrawals)} today
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: 20,
                  border: "1px solid #334155",
                }}
              >
                <h3
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: 600,
                    margin: "0 0 16px 0",
                  }}
                >
                  Today's Summary
                </h3>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 16,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#10b981",
                      }}
                    />
                    <span style={{ color: "#94a3b8", fontSize: 14 }}>
                      Deposits: {formatCurrency(balanceData.totalDeposits)}
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#ef4444",
                      }}
                    />
                    <span style={{ color: "#94a3b8", fontSize: 14 }}>
                      Withdrawals:{" "}
                      {formatCurrency(balanceData.totalWithdrawals)}
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#3b82f6",
                      }}
                    />
                    <span style={{ color: "#94a3b8", fontSize: 14 }}>
                      Balance: {formatCurrency(balanceData.currentBalance)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentProfileModal;
