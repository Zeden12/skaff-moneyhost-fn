import React from "react";
import { Bell } from "lucide-react";

interface NotificationBellProps {
  unreadCount: number;
  onClick: () => void;
}

const NotificationBell = React.forwardRef<
  HTMLButtonElement,
  NotificationBellProps
>(({ unreadCount, onClick }, ref) => (
  <button
    ref={ref}
    onClick={onClick}
    style={{
      position: "relative",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: 8,
      color: "#fff",
      outline: "none",
    }}
    aria-label="Notifications"
  >
    <Bell size={24} />
    {unreadCount > 0 && (
      <span
        style={{
          position: "absolute",
          top: 4,
          right: 4,
          background: "#ef4444",
          color: "#fff",
          borderRadius: "50%",
          padding: "2px 6px",
          fontSize: 12,
          fontWeight: 700,
          minWidth: 18,
          textAlign: "center",
        }}
      >
        {unreadCount}
      </span>
    )}
  </button>
));

export default NotificationBell;
