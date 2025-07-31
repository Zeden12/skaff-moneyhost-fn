import React from "react";
import {
  X,
  TrendingUp,
  TrendingDown,
  Wallet,
  User,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import EditProfileModal from "../admin-common/EditProfileModal";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location?: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
};

type UserProfileModalProps = {
  user: User;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  canChangePassword = true,
  open = true,
  minimal = false,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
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
              My Profile
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
                fontWeight: 500,
              }}
            >
              Manage your account settings and preferences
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
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <User size={16} />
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
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Mail size={16} />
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
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Phone size={16} />
                    Phone
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                    {user.phone}
                  </div>
                </div>
              )}
              {user.location && (
                <div>
                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: 14,
                      fontWeight: 500,
                      marginBottom: 4,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <MapPin size={16} />
                    Location
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                    {user.location}
                  </div>
                </div>
              )}
              <div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 4,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Wallet size={16} />
                  Account Balance
                </div>
                <div
                  style={{ color: "#10b981", fontSize: 18, fontWeight: 700 }}
                >
                  {formatCurrency(user.balance)}
                </div>
              </div>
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
              {canChangePassword && (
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
              )}
            </div>
            {showChangePass && (
              <div
                style={{
                  background: "#0f172a",
                  borderRadius: 12,
                  padding: 24,
                  marginTop: 24,
                  border: "1px solid #334155",
                  width: "100%",
                }}
              >
                <h4
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                    margin: "0 0 16px 0",
                  }}
                >
                  Change Password
                </h4>
                <form
                  onSubmit={handleChangePassword}
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                  <div>
                    <label
                      style={{
                        color: "#94a3b8",
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 6,
                        display: "block",
                      }}
                    >
                      New Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 8,
                        border: "1px solid #334155",
                        background: "#1e293b",
                        color: "#fff",
                        fontSize: 14,
                        outline: "none",
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        color: "#94a3b8",
                        fontSize: 12,
                        fontWeight: 500,
                        marginBottom: 6,
                        display: "block",
                      }}
                    >
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 8,
                        border: "1px solid #334155",
                        background: "#1e293b",
                        color: "#fff",
                        fontSize: 14,
                        outline: "none",
                      }}
                      required
                    />
                  </div>
                  {error && (
                    <div style={{ color: "#ef4444", fontSize: 12 }}>
                      {error}
                    </div>
                  )}
                  {success && (
                    <div style={{ color: "#10b981", fontSize: 12 }}>
                      Password changed successfully!
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 12 }}>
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
                        flex: 1,
                      }}
                    >
                      Save Password
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowChangePass(false)}
                      style={{
                        background: "#334155",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "10px 18px",
                        fontWeight: 600,
                        fontSize: 15,
                        cursor: "pointer",
                        flex: 1,
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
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
