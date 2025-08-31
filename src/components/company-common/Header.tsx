import React from "react";
import { Search, Sun, ChevronDown, UserCircle } from "lucide-react";
import NotificationBell from "../admin-common/NotificationBell";
import NotificationDropdown from "../admin-common/NotificationDropdown";
import { mockNotifications, Notification } from "../../types/Notification";
import EditProfileModal from "../admin-common/EditProfileModal";
import { Admin } from "../../types/Admin";

const iconButtonStyle = {
  padding: 10,
  borderRadius: 10,
  background: "none",
  border: "none",
  cursor: "pointer",
  transition: "background 0.2s",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 40,
  width: 40,
};
const iconButtonHoverStyle = {
  ...iconButtonStyle,
  background: "#23263a",
};

const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  // Mock company info
  const company: Admin = {
    _id: "company1",
    firstName: "Company",
    lastName: "A",
    name: "Company A",
    email: "company@email.com",
    phone: "+1234567890",
    role: "company",
    isVerified: true,
    isEmailVerified: true,
    isBanned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    profileShareId: "share123",
    wallet: "wallet123",
    // Custom company fields
  };
  const [notifications, setNotifications] =
    React.useState<Notification[]>(mockNotifications);
  const companyNotifications = notifications.filter(
    (n) => n.target === "user" || n.target === "all"
  );
  const [notifOpen, setNotifOpen] = React.useState(false);
  const unreadCount = companyNotifications.filter((n) => !n.read).length;
  const notifBellRef = React.useRef<HTMLButtonElement>(null);
  const [showProfileModal, setShowProfileModal] = React.useState(false);
  const [showEditProfile, setShowEditProfile] = React.useState(false);
  const [showChangePass, setShowChangePass] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };
  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <header
      style={{
        background: "#181c2f",
        borderBottom: "1.5px solid #23263a",
        padding: "0 24px",
        height: 72,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        width: "100%",
        minWidth: 0,
        overflowX: "hidden",
        zIndex: 2100, // <-- ensure header is above sidebar/content
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          minWidth: 0,
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "#d1d5db",
              margin: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: 220,
            }}
          >
            Hello, {company.name}
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            position: "relative",
            minWidth: 0,
          }}
        >
          <button
            style={hovered === "sun" ? iconButtonHoverStyle : iconButtonStyle}
            onMouseOver={() => setHovered("sun")}
            onMouseOut={() => setHovered(null)}
          >
            <Sun style={{ width: 22, height: 22, color: "#94a3b8" }} />
          </button>
          <button
            style={
              hovered === "search" ? iconButtonHoverStyle : iconButtonStyle
            }
            onMouseOver={() => setHovered("search")}
            onMouseOut={() => setHovered(null)}
          >
            <Search style={{ width: 22, height: 22, color: "#94a3b8" }} />
          </button>
          {/* Notifications */}
          <NotificationBell
            unreadCount={unreadCount}
            onClick={() => setNotifOpen((o) => !o)}
            ref={notifBellRef}
          />
          {notifOpen && (
            <NotificationDropdown
              notifications={companyNotifications}
              onMarkRead={handleMarkRead}
              onDelete={handleDeleteNotification}
              onClose={() => setNotifOpen(false)}
              anchorRef={notifBellRef}
            />
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              borderRadius: 10,
              padding: "4px 10px 4px 8px",
              transition: "background 0.2s",
              background: hovered === "profile" ? "#23263a" : "none",
              position: "relative",
              minWidth: 0,
            }}
            onMouseOver={() => setHovered("profile")}
            onMouseOut={() => setHovered(null)}
            onClick={() => setShowProfileModal(true)}
            tabIndex={0}
            aria-label="Open profile menu"
            role="button"
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: "#22d3ee",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UserCircle size={22} color="#fff" />
            </div>
            <span
              style={{
                fontSize: 15,
                color: "#d1d5db",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 120,
              }}
            >
              {company.name}
            </span>
            <ChevronDown style={{ width: 18, height: 18, color: "#94a3b8" }} />
          </div>
          {showProfileModal && (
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
              onClick={() => setShowProfileModal(false)}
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
                      Company Profile
                    </h2>
                    <p
                      style={{
                        color: "#94a3b8",
                        fontSize: 14,
                        margin: 0,
                        fontWeight: 500,
                      }}
                    >
                      {company.name} ({company.email})
                    </p>
                  </div>
                  <button
                    onClick={() => setShowProfileModal(false)}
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
                        <div
                          style={{
                            color: "#fff",
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          {company.name}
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
                          style={{
                            color: "#60a5fa",
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          {company.email}
                        </div>
                      </div>
                      {company.phone && (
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
                            style={{
                              color: "#fff",
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            {company.phone}
                          </div>
                        </div>
                      )}
                      {company.registrationNumber && (
                        <div>
                          <div
                            style={{
                              color: "#94a3b8",
                              fontSize: 14,
                              fontWeight: 500,
                              marginBottom: 4,
                            }}
                          >
                            Registration Number
                          </div>
                          <div
                            style={{
                              color: "#fff",
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            {company.registrationNumber}
                          </div>
                        </div>
                      )}
                      {company.address && (
                        <div>
                          <div
                            style={{
                              color: "#94a3b8",
                              fontSize: 14,
                              fontWeight: 500,
                              marginBottom: 4,
                            }}
                          >
                            Address
                          </div>
                          <div
                            style={{
                              color: "#fff",
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            {company.address}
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
                            style={{
                              fontSize: 22,
                              fontWeight: 700,
                              marginBottom: 18,
                            }}
                          >
                            Change Password
                          </h2>
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              setError("");
                              setSuccess(false);
                              if (password.length < 6) {
                                setError(
                                  "Password must be at least 6 characters."
                                );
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
                              onChange={(e) =>
                                setConfirmPassword(e.target.value)
                              }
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
                        admin={company}
                        onClose={() => setShowEditProfile(false)}
                        // eslint-disable-next-line @typescript-eslint/no-unused-vars
                        onSave={(__updated) => {
                          // TODO: Save logic (mock for now)
                          setShowEditProfile(false);
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
