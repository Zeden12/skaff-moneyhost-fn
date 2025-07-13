import React from "react";
import {
  Home,
  Clock,
  CheckCircle,
  FileText,
  Flag,
  Settings as SettingsIcon,
  LogOut,
  Shield,
} from "lucide-react";

const navStyle = { display: "flex", alignItems: "center", gap: 12 };
const isActive = (path: string) => window.location.pathname === path;

const Sidebar: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  return (
    <aside
      style={{
        width: 240,
        background: "#181c2f",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px 0 0 0",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 40 }}>
        SKAFF MONEY HOST
      </div>
      {/* Main Nav */}
      <nav
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <a
          href="/agent/dashboard"
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            background: isActive("/agent/dashboard") ? "#23263a" : "none",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 600,
            marginBottom: 4,
            ...navStyle,
          }}
        >
          <Home size={18} color="#fff" />
          Dashboard
        </a>
        <a
          href="/agent/pending"
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            background: isActive("/agent/pending") ? "#23263a" : "none",
            color: isActive("/agent/pending") ? "#fff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: 600,
            ...navStyle,
          }}
        >
          <Clock
            size={18}
            color={isActive("/agent/pending") ? "#fff" : "#94a3b8"}
          />
          Pending
        </a>
        <a
          href="/agent/logs"
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            background: isActive("/agent/logs") ? "#23263a" : "none",
            color: isActive("/agent/logs") ? "#fff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: 600,
            ...navStyle,
          }}
        >
          <FileText
            size={18}
            color={isActive("/agent/logs") ? "#fff" : "#94a3b8"}
          />
          Logs
        </a>
        <a
          href="/agent/appeal"
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            background: isActive("/agent/appeal") ? "#23263a" : "none",
            color: isActive("/agent/appeal") ? "#fff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: 600,
            ...navStyle,
          }}
        >
          <Flag
            size={18}
            color={isActive("/agent/appeal") ? "#fff" : "#94a3b8"}
          />
          Appeal
        </a>
      </nav>
      <div style={{ flex: 1 }} />
      {/* Bottom Menu */}
      <div
        style={{
          width: "100%",
          padding: "24px 0 0 0",
          borderTop: "1.5px solid #23263a",
          marginTop: "auto",
        }}
      >
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          <li style={{ position: "relative" }}>
            <a
              href="/logout"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "10px 18px",
                borderRadius: 10,
                background: hovered === "Log out" ? "#23263a" : "none",
                color: hovered === "Log out" ? "#ef4444" : "#94a3b8",
                fontWeight: 500,
                fontSize: 15,
                textDecoration: "none",
                cursor: "pointer",
                minHeight: 44,
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseOver={() => setHovered("Log out")}
              onMouseOut={() => setHovered(null)}
            >
              <LogOut style={{ width: 22, height: 22, marginRight: 0 }} />
              <span style={{ marginLeft: 2 }}>Log out</span>
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
