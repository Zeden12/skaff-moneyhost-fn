import React from "react";
import { ChevronDown, UserCircle } from "lucide-react";
import AgentProfileModal from "../admin-agent/AgentProfileModal";
import NotificationBell from "../admin-common/NotificationBell";
import NotificationDropdown from "../admin-common/NotificationDropdown";
import { mockNotifications, Notification } from "../../types/Notification";
import { useQuery } from "@tanstack/react-query";
import { getCurrentAgent } from "../../api/agent";




const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [showProfile, setShowProfile] = React.useState(false);

  // Fetch current agent info from backend
  const {
    data: agent,
    isLoading: agentLoading,
    isError: agentError,
  } = useQuery<any, Error>({
    queryKey: ["currentAgent"],
    queryFn: () => getCurrentAgent(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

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
            {agentLoading
              ? "Loading..."
              : agentError
              ? "Failed to load agent"
              : agent
              ? `Hello, ${agent.firstName ?? agent.name ?? "Agent"}`
              : "Hello"}
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-6 relative">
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
            <span className="text-[15px] text-slate-300">
              {agentLoading
                ? ""
                : agentError
                ? ""
                : agent
                ? agent.firstName ?? agent.name ?? ""
                : ""}
            </span>
            <ChevronDown className="w-[18px] h-[18px] text-slate-400" />
            {/* Profile Modal */}
            {agent && (
              <AgentProfileModal
                agent={agent}
                onClose={() => setShowProfile(false)}
                canChangePassword={true}
                open={showProfile}
                minimal={true}
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
