import React from "react";
import { Bell, Search, Sun, ChevronDown } from "lucide-react";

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
            Hello, Admin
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
            <button
              style={
                hovered === "bell" ? iconButtonHoverStyle : iconButtonStyle
              }
              onMouseOver={() => setHovered("bell")}
              onMouseOut={() => setHovered(null)}
            >
              <Bell style={{ width: 22, height: 22, color: "#94a3b8" }} />
              <span
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 10,
                  height: 10,
                  background: "#ef4444",
                  borderRadius: "50%",
                  border: "2px solid #181c2f",
                }}
              ></span>
            </button>
          </div>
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
              <span style={{ fontSize: 16, fontWeight: 500, color: "#fff" }}>
                A
              </span>
            </div>
            <span style={{ fontSize: 15, color: "#d1d5db" }}>Admin</span>
            <ChevronDown style={{ width: 18, height: 18, color: "#94a3b8" }} />
            {/* Profile Dropdown/Modal */}
            {showProfile && (
              <div
                style={{
                  position: "absolute",
                  top: 48,
                  right: 0,
                  background: "#23263a",
                  borderRadius: 12,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
                  minWidth: 200,
                  padding: 20,
                  zIndex: 100,
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 10,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 16 }}>Admin</div>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>
                  admin@email.com
                </div>
                <button
                  style={{
                    marginTop: 10,
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: "pointer",
                    width: "100%",
                  }}
                  onClick={() => alert("Logout (placeholder)")}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
