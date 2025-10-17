import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser, User } from "../../api/auth";
import { Search, Sun, ChevronDown, UserCircle } from "lucide-react";
import AdminProfileModal from "./AdminProfileModal";
import NotificationBell from "./NotificationBell";
import NotificationDropdown from "./NotificationDropdown";
import { mockNotifications, Notification } from "../../types/Notification";

const iconButtonStyle = {
  padding: 8,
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
  const {
    data: user,
    isLoading,
    isError,
  } = useQuery<User, Error>({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes - cache data for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    refetchOnMount: false, // Don't refetch on component mount if data exists
  });

  const [notifications, setNotifications] =
    React.useState<Notification[]>(mockNotifications);
  const adminNotifications = notifications.filter(
    (n) => n.target === "admin" || n.target === "all"
  );
  const [notifOpen, setNotifOpen] = React.useState(false);
  const unreadCount = adminNotifications.filter((n) => !n.read).length;
  // Use only notifBellButtonRef for both NotificationBell and NotificationDropdown
  const notifBellButtonRef = React.useRef<HTMLButtonElement>(
    null
  ) as React.RefObject<HTMLButtonElement>;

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
        padding: "0 32px",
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
              fontSize: 20,
              fontWeight: 500,
              color: "#d1d5db",
              margin: 0,
            }}
          >
            {isLoading
              ? "Loading..."
              : isError
              ? "Error"
              : `Hello, ${user?.firstName || "Admin"}`}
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
          <NotificationBell
            unreadCount={unreadCount}
            onClick={() => setNotifOpen((o) => !o)}
            ref={notifBellButtonRef}
          />
          {notifOpen && (
            <NotificationDropdown
              notifications={adminNotifications}
              onMarkRead={handleMarkRead}
              onDelete={handleDeleteNotification}
              onClose={() => setNotifOpen(false)}
              anchorRef={notifBellButtonRef}
            />
          )}
          {/* Admin Profile */}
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
                background: "#ef4444",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UserCircle size={22} color="#fff" />
            </div>
            <span style={{ fontSize: 14, color: "#d1d5db" }}>
              {user?.name || user?.firstName || "Admin"}
            </span>
            <ChevronDown style={{ width: 18, height: 18, color: "#94a3b8" }} />
            {/* Profile Modal */}
            <AdminProfileModal
              admin={
                user
                  ? {
                      _id: user.id || "",
                      firstName: user.firstName || "",
                      lastName: user.lastName || "",
                      name: user.name || "",
                      email: user.email,
                      phone: "",
                      role: user.role || "admin",
                      isVerified: false,
                      isEmailVerified: false,
                      isBanned: false,
                      createdAt: "",
                      updatedAt: "",
                      profileShareId: undefined,
                      wallet: undefined,
                      balance: user.balance,
                    }
                  : undefined
              }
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
