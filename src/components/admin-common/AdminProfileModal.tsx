import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import EditProfileModal from "./EditProfileModal";
import { Admin } from "../../types/Admin";

type AdminProfileModalProps = {
  admin?: Admin;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

const AdminProfileModal: React.FC<AdminProfileModalProps> = ({
  onClose,
  canChangePassword = false,
  open = true,
  minimal = false,
}) => {
  console.log("Minimal prop:", minimal);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showChangePass, setShowChangePass] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  useEffect(() => {
    async function fetchAdmin() {
      setLoading(true);
      setError("");
      try {
        const user = await getCurrentUser();
        // Map User to Admin type, fill missing fields with defaults or empty strings
        const mappedAdmin: Admin = {
          _id: user.id || "",
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          name: user.name || "",
          email: user.email,
          phone: "", // Not present in User, set as empty or fetch elsewhere
          role: user.role || "admin",
          isVerified: false, // Not present in User, set default
          isEmailVerified: false, // Not present in User, set default
          isBanned: false, // Not present in User, set default
          createdAt: "", // Not present in User, set default
          updatedAt: "", // Not present in User, set default
          profileShareId: undefined,
          wallet: undefined,
        };
        setAdmin(mappedAdmin);
      } catch {
        setError("Failed to fetch admin profile.");
      } finally {
        setLoading(false);
      }
    }
    if (open) fetchAdmin();
  }, [open]);

  useEffect(() => {
    if (!open) {
      setShowChangePass(false);
    }
  }, [open]);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setSuccess(false);

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    // TODO: Implement actual password change API call
    setSuccess(true);
    setTimeout(() => {
      setShowChangePass(false);
      setPassword("");
      setConfirmPassword("");
      setSuccess(false);
    }, 2000);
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
          }}
        >
          <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 22 }}>
            Admin Profile
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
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
          {/* Loading State */}
          {loading && (
            <div
              style={{ color: "#94a3b8", textAlign: "center", padding: "40px" }}
            >
              Loading...
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div
              style={{ color: "#ef4444", textAlign: "center", padding: "40px" }}
            >
              {error}
            </div>
          )}

          {/* Profile Information */}
          {admin && !loading && (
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
                    {admin.name || `${admin.firstName} ${admin.lastName}`}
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
                    <div
                      style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}
                    >
                      {admin.phone}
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
                    }}
                  >
                    Role
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                    {admin.role}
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
                    Status
                  </div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>
                    {admin.isVerified ? "Verified" : "Not Verified"} •{" "}
                    {admin.isEmailVerified
                      ? "Email Verified"
                      : "Email Not Verified"}
                    {admin.isBanned && " • Banned"}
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
                      marginBottom: 12,
                    }}
                    onClick={() => setShowChangePass(true)}
                  >
                    Change Password
                  </button>
                )}
                
                {/* Logout Button */}
                <button
                  style={{
                    background: "#ef4444",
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
                  onClick={() => {
                    logout();
                    onClose();
                    navigate('/auth/login');
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Change Password Modal */}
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

              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 18 }}>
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
                    boxSizing: "border-box",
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
                    boxSizing: "border-box",
                  }}
                  required
                />

                {passwordError && (
                  <div
                    style={{
                      color: "#ef4444",
                      fontSize: 13,
                      marginBottom: 8,
                    }}
                  >
                    {passwordError}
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

        {/* Edit Profile Modal */}
        {showEditProfile && admin && (
          <EditProfileModal
            admin={admin}
            onClose={() => setShowEditProfile(false)}
            onSave={(updated) => {
              setAdmin(updated as Admin);
              setShowEditProfile(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AdminProfileModal;
