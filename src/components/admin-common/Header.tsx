import React from "react";
import { ChevronDown, UserCircle } from "lucide-react";
import AdminProfileModal from "./AdminProfileModal";
import NovuInbox from "../common/NovuInbox";
import { useAuth } from "../../contexts/AuthContext";

const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [showProfile, setShowProfile] = React.useState(false);
  
  // Use AuthContext instead of separate React Query to prevent cache issues
  const { user, loading: isLoading } = useAuth();
  const isError = false; // AuthContext handles errors internally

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
          {/* Notifications */}
          <NovuInbox />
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
