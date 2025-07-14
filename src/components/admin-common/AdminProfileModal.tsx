import React from "react";
import EditProfileModal from "./EditProfileModal";

type Admin = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

type AdminProfileModalProps = {
  admin: Admin;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

const AdminProfileModal: React.FC<AdminProfileModalProps> = ({
  admin,
  onClose,
  canChangePassword = false,
  open = true,
  minimal = false,
}) => {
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
              Admin Profile
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 14,
                margin: 0,
              }}
            >
              {admin.name} ({admin.email})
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
                margin: "0 0 16px 0",
              }}
            >
              Profile Information
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 16,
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
                <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>
                  {admin.name}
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
                  style={{ color: "#60a5fa", fontSize: 16, fontWeight: 600 }}
                >
                  {admin.email}
                </div>
              </div>
              {admin.phone && (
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
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>
                    {admin.phone}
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
                admin={admin}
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

export default AdminProfileModal;
