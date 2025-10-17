import React from "react";
import { Search, Sun, ChevronDown, UserCircle } from "lucide-react";
import AgentProfileModal from "../admin-agent/AgentProfileModal";
import NotificationBell from "../admin-common/NotificationBell";
import NotificationDropdown from "../admin-common/NotificationDropdown";
import { mockNotifications, Notification } from "../../types/Notification";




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
    <header className="bg-[#181c2f] border-b border-slate-800 px-4 md:px-10 h-[72px] flex items-center w-full max-w-full">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <h1 className="text-lg md:text-xl font-medium text-slate-300 m-0">
            Hello, {user.name}
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-6 relative">
          <button
            className={`p-2.5 rounded-lg flex items-center justify-center h-10 w-10 transition-colors ${
              hovered === "sun" ? "bg-slate-800" : "bg-transparent"
            }`}
            onMouseOver={() => setHovered("sun")}
            onMouseOut={() => setHovered(null)}
          >
            <Sun className="w-[22px] h-[22px] text-slate-400" />
          </button>
          <button
            className={`p-2.5 rounded-lg flex items-center justify-center h-10 w-10 transition-colors ${
              hovered === "search" ? "bg-slate-800" : "bg-transparent"
            }`}
            onMouseOver={() => setHovered("search")}
            onMouseOut={() => setHovered(null)}
          >
            <Search className="w-[22px] h-[22px] text-slate-400" />
          </button>
          {/* Notifications */}
          <div className="relative inline-block">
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
            className={`flex items-center gap-2 md:gap-2.5 cursor-pointer rounded-lg px-2.5 py-1 transition-colors ${
              hovered === "profile" ? "bg-slate-800" : "bg-transparent"
            }`}
            onMouseOver={() => setHovered("profile")}
            onMouseOut={() => setHovered(null)}
            onClick={() => setShowProfile((v) => !v)}
            tabIndex={0}
            aria-label="Open profile menu"
            role="button"
          >
            <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center">
              <UserCircle size={22} color="#fff" />
            </div>
            <span className="text-[15px] text-slate-300">{user.name}</span>
            <ChevronDown className="w-[18px] h-[18px] text-slate-400" />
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
