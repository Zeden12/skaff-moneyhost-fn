import React from "react";
import { Search, Sun, ChevronDown, UserCircle } from "lucide-react";
import AgentProfileModal from "../admin-agent/AgentProfileModal";
import NotificationBell from "../admin-common/NotificationBell";
import NotificationDropdown from "../admin-common/NotificationDropdown";
import { mockNotifications, Notification } from "../../types/Notification";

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
  const [showProfile, setShowProfile] = React.useState(false);
  // Mock user info, replace with backend/user context
  const user = {
    id: "agent1",
    name: "Agent John",
    email: "agent@email.com",
    location: "Kigali, Rwanda",
    phone: "+250788123456",
    status: "enabled" as "enabled" | "disabled",
    balance: 1250000,
  };

  const [notifications, setNotifications] =
    React.useState<Notification[]>(mockNotifications);
  const agentNotifications = notifications.filter(
    (n) => n.target === "agent" || n.target === "all"
  );
  const [notifOpen, setNotifOpen] = React.useState(false);
  const unreadCount = agentNotifications.filter((n) => !n.read).length;
  // Ref for NotificationBell and NotificationDropdown (button)
  const notifBellButtonRef = React.useRef<HTMLButtonElement>(null);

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
        padding: "0 40px",
        height: 72,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "#d1d5db",
              margin: 0,
            }}
          >
            Hello, {user.name}
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            position: "relative",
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
          <div style={{ position: "relative", display: "inline-block" }}>
            <NotificationBell
              unreadCount={unreadCount}
              onClick={() => setNotifOpen((o) => !o)}
              ref={notifBellButtonRef}
            />
            {notifOpen && (
              <NotificationDropdown
                notifications={agentNotifications}
                onMarkRead={handleMarkRead}
                onDelete={handleDeleteNotification}
                onClose={() => setNotifOpen(false)}
                anchorRef={
                  notifBellButtonRef as React.RefObject<HTMLButtonElement>
                }
              />
            )}
          </div>
          {/* Agent Profile */}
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
            }}
            onMouseOver={() => setHovered("profile")}
            onMouseOut={() => setHovered(null)}
            onClick={() => setShowProfile((v) => !v)}
            tabIndex={0}
            aria-label="Open profile menu"
            role="button"
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: "#3b82f6",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UserCircle size={22} color="#fff" />
            </div>
            <span style={{ fontSize: 15, color: "#d1d5db" }}>{user.name}</span>
            <ChevronDown style={{ width: 18, height: 18, color: "#94a3b8" }} />
            {/* Profile Modal */}
            <AgentProfileModal
              agent={user}
              onClose={() => setShowProfile(false)}
              canChangePassword={true}
              open={showProfile}
              minimal={true}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
