import React from "react";
import { Notification } from "../../types/Notification";
import { Trash2, Bell, Info, Scale, DollarSign } from "lucide-react";

interface NotificationDropdownProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  anchorRef?: React.RefObject<HTMLElement>;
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
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        right: 0,
        background: "#23263a",
        borderRadius: 10,
        boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
        minWidth: 320,
        zIndex: 2000,
        color: "#fff",
        border: "1px solid #334155",
        padding: 0,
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
