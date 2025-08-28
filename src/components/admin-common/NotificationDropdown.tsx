import React, { useEffect, useRef, useLayoutEffect, useState } from "react";
import { Notification } from "../../types/Notification";
import { Trash2, Bell, Info, Scale, DollarSign } from "lucide-react";

interface NotificationDropdownProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
}

const typeIcon = (type: string) => {
  switch (type) {
    case "withdrawal_request":
      return <DollarSign size={20} color="#f59e42" />;
    case "appeal":
      return <Scale size={20} color="#a78bfa" />;
    case "info":
      return <Info size={20} color="#38bdf8" />;
    default:
      return <Bell size={20} color="#fbbf24" />;
  }
};

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  notifications,
  onMarkRead,
  onDelete,
  onClose,
  anchorRef,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number }>({
    top: 80,
    left: 0,
  });

  // Position the dropdown near the bell icon
  useLayoutEffect(() => {
    if (anchorRef.current && dropdownRef.current) {
      const dropdownRect = dropdownRef.current.getBoundingClientRect();
      const left = window.innerWidth - dropdownRect.width - 8; // 8px margin from right
      setPosition({
        top: anchorRef.current.getBoundingClientRect().bottom + 8,
        left,
      });
    }
  }, [anchorRef, notifications.length]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Close if clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose, anchorRef]);

  return (
    <div
      ref={dropdownRef}
      style={{
        position: "fixed",
        top: position.top,
        left: position.left,
        background: "rgba(30,41,59,0.98)",
        borderRadius: 10,
        boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
        minWidth: 320,
        zIndex: 4000,
        color: "#fff",
        border: "1px solid #334155",
        padding: 0,
        pointerEvents: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 16,
          borderBottom: "1px solid #334155",
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 16 }}>Notifications</span>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "#94a3b8",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
      </div>
      <div style={{ maxHeight: 340, overflowY: "auto" }}>
        {notifications.length === 0 ? (
          <div style={{ padding: 24, textAlign: "center", color: "#94a3b8" }}>
            No notifications
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                padding: 16,
                borderBottom: "1px solid #334155",
                background: notif.read ? "none" : "#1e293b",
                cursor: "pointer",
                position: "relative",
              }}
              onClick={() => onMarkRead(notif.id)}
            >
              <span style={{ fontSize: 22 }}>{typeIcon(notif.type)}</span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: notif.read ? 400 : 700,
                    color: notif.read ? "#94a3b8" : "#fff",
                  }}
                >
                  {notif.message}
                </div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                  {notif.actor && <span>{notif.actor} &middot; </span>}
                  {new Date(notif.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              {!notif.read && (
                <span
                  style={{
                    color: "#22d3ee",
                    fontSize: 12,
                    fontWeight: 700,
                    marginLeft: 8,
                  }}
                >
                  NEW
                </span>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(notif.id);
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#ef4444",
                  marginLeft: 8,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  padding: 2,
                }}
                title="Delete notification"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
