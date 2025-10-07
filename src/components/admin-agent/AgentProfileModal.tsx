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
      className="fixed inset-0 z-[100] flex items-center justify-center  bg-opacity-10 p-4 bg-transparent"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-lg w-full max-w-3xl max-h-[90vh] overflow-hidden border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-700">
          <div>
            <h2 className="text-white text-xl md:text-2xl font-bold mb-1">
              {minimal ? "Agent Profile" : "Agent Profile & Balance"}
            </h2>
            <p className="text-slate-400 text-xs md:text-sm m-0">
              {agent.name} ({agent.email})
            </p>
          </div>
          <button
            onClick={onClose}
            className="bg-none text-slate-400 hover:bg-slate-700 hover:text-white cursor-pointer p-2 rounded flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path
                d="M10 8.586l4.95-4.95 1.414 1.414L11.414 10l4.95 4.95-1.414 1.414L10 11.414l-4.95 4.95-1.414-1.414L8.586 10l-4.95-4.95L5.05 3.636 10 8.586z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <div className="px-6 pt-6 pb-0 max-h-[calc(90vh-100px)] overflow-y-auto">
          {/* Profile Information */}
          <div className="bg-slate-800 rounded-lg p-4 mb-6 border border-slate-700">
            <h3 className="text-white text-base font-semibold mb-4">
              Profile Information
            </h3>
            <div className="flex flex-col gap-5 w-full">
              <div>
                <div className="text-slate-400 text-xs font-medium mb-1">
                  Name
                </div>
                <div className="text-white text-sm font-bold">{agent.name}</div>
              </div>
              <div>
                <div className="text-slate-400 text-xs font-medium mb-1">
                  Email
                </div>
                <div className="text-blue-400 text-sm font-bold">
                  {agent.email}
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-xs font-medium mb-1">
                  Location
                </div>
                <div className="text-purple-400 text-sm font-semibold">
                  {agent.location}
                </div>
              </div>
              {minimal && agent.phone && (
                <div>
                  <div className="text-slate-400 text-xs font-medium mb-1">
                    Phone
                  </div>
                  <div className="text-white text-sm font-bold">
                    {agent.phone}
                  </div>
                </div>
              )}
            </div>
            <div
              className={
                minimal
                  ? "flex flex-row gap-3 mt-4 justify-end"
                  : "flex flex-col gap-0 mt-0"
              }
            >
              {minimal && (
                <button
                  className="bg-blue-600 text-white rounded px-4 py-2 font-semibold text-xs md:text-sm hover:bg-blue-500"
                  onClick={() => setShowEditProfile(true)}
                >
                  Edit Profile
                </button>
              )}
              {canChangePassword && (
                <button
                  className="bg-blue-600 text-white rounded px-4 py-2 font-semibold text-xs md:text-sm hover:bg-blue-500"
                  onClick={() => setShowChangePass(true)}
                >
                  Change Password
                </button>
              )}
            </div>
            {showChangePass && (
              <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-slate-800 rounded-xl p-8 min-w-[340px] max-w-[400px] w-full text-white shadow-lg relative">
                  <button
                    onClick={() => setShowChangePass(false)}
                    className="absolute top-2 right-2 text-slate-400 hover:text-white p-2 rounded"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <path
                        d="M10 8.586l4.95-4.95 1.414 1.414L11.414 10l4.95 4.95-1.414 1.414L10 11.414l-4.95 4.95-1.414-1.414L8.586 10l-4.95-4.95L5.05 3.636 10 8.586z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                  <form
                    onSubmit={handleChangePassword}
                    className="flex flex-col gap-3"
                  >
                    <label className="text-xs text-slate-400 font-medium">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="bg-slate-700 text-white rounded px-3 py-2 text-xs md:text-sm outline-none border border-slate-600 focus:border-blue-500"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={6}
                      required
                      placeholder="Enter new password"
                    />
                    <label className="text-xs text-slate-400 font-medium">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="bg-slate-700 text-white rounded px-3 py-2 text-xs md:text-sm outline-none border border-slate-600 focus:border-blue-500"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      minLength={6}
                      required
                      placeholder="Confirm new password"
                    />
                    {error && (
                      <div className="text-red-500 text-xs mt-1">{error}</div>
                    )}
                    {success && (
                      <div className="text-green-500 text-xs mt-1">
                        Password changed successfully!
                      </div>
                    )}
                    <button
                      type="submit"
                      className="bg-blue-600 text-white rounded px-4 py-2 font-semibold text-xs md:text-sm hover:bg-blue-500 w-full mt-2"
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
