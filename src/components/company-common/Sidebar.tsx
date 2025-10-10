import React, { useState } from "react";
import {
  LayoutDashboard,
  Wallet,
  BarChart2,
  FileText,
  List,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Calendar,
  TrendingUp,
  PiggyBank,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import skaffLogo from "../../assets/images/skaff-logo.jpeg";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/company/dashboard" },
  { icon: BarChart2, label: "Shares", path: "/company/shares" },
  { icon: TrendingUp, label: "Investments", path: "/company/investments" },
  { icon: Wallet, label: "Wallet", path: "/company/wallet" },
  { icon: PiggyBank, label: "Savings", path: "/company/savings" },
  {
    icon: Calendar,
    label: "Interest Payouts",
    path: "/company/interest-payouts",
  },
  { icon: FileText, label: "Logs", path: "/company/logs" },
  { icon: List, label: "Reports", path: "/company/reports" },
];

const SIDEBAR_WIDTH = 280;
const SIDEBAR_COLLAPSED = 80;

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [hovered, setHovered] = useState<string | null>(null);
  const [collapsed, setCollapsed] = React.useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  React.useEffect(() => {
    const check = () => setCollapsed(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const getMenuItemStyle = (active: boolean, hovered: boolean) => ({
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "10px 18px",
    borderRadius: 10,
    background: active ? "#23263a" : hovered ? "#23263a" : "none",
    color: active ? "#fff" : hovered ? "#fff" : "#94a3b8",
    fontWeight: 500,
    fontSize: 15,
    textDecoration: "none",
    cursor: "pointer",
    transition: "background 0.2s, color 0.2s",
    minHeight: 44,
  });

  return (
    <aside
      style={{
        width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH,
        minWidth: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH,
        maxWidth: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH,
        boxSizing: "border-box",
        background: "#181c2f",
        borderRight: "1.5px solid #23263a",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        boxShadow: "2px 0 8px 0 rgba(0,0,0,0.04)",
        transition: "width 0.2s",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
      }}
    >
      {/* Collapse/Expand Button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        style={{
          position: "absolute",
          top: 18,
          right: collapsed ? 12 : -18,
          zIndex: 2,
          background: "#23263a",
          border: "none",
          borderRadius: 8,
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "right 0.2s",
        }}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight style={{ color: "#94a3b8", width: 22, height: 22 }} />
        ) : (
          <ChevronLeft style={{ color: "#94a3b8", width: 22, height: 22 }} />
        )}
      </button>
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "32px 0 28px 0" : "32px 0 28px 32px",
          borderBottom: "1.5px solid #23263a",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
        }}
      >
        {!collapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img
              src={skaffLogo}
              alt="Skaff Money Host Logo"
              style={{
                height: 28,
                width: 28,
                objectFit: "contain",
                borderRadius: 6,
                marginRight: 4,
              }}
            />
            <h2
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: 0.5,
                margin: 0,
              }}
            >
              Skaff Money Host
            </h2>
          </div>
        )}
        {collapsed && (
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 20 }}>
            S
          </span>
        )}
      </div>
      {/* Main Menu */}
      <nav
        style={{
          flex: 1,
          padding: collapsed ? "32px 0 0 0" : "32px 0 0 0",
          overflowY: "auto",
          overflowX: "hidden",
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
          {menuItems.map((item, index) => (
            <li key={index} style={{ position: "relative" }}>
              <Link
                to={item.path}
                style={getMenuItemStyle(
                  location.pathname === item.path,
                  hovered === item.label
                )}
                onMouseOver={() => setHovered(item.label)}
                onMouseOut={() => setHovered(null)}
              >
                <item.icon style={{ width: 22, height: 22, marginRight: 0 }} />
                {!collapsed && (
                  <span style={{ marginLeft: 2 }}>{item.label}</span>
                )}
                {/* Tooltip for collapsed mode */}
                {collapsed && hovered === item.label && (
                  <span
                    style={{
                      position: "absolute",
                      left: 60,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "#23263a",
                      color: "#fff",
                      padding: "4px 12px",
                      borderRadius: 6,
                      fontSize: 14,
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      zIndex: 10,
                    }}
                  >
                    {item.label}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* Bottom Menu */}
      <div
        style={{
          padding: "32px 0 0 0",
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
          {/* Logout */}
          <li style={{ position: "relative" }}>
            <button
              style={{
                ...getMenuItemStyle(false, hovered === "Log out"),
                color: hovered === "Log out" ? "#ef4444" : "#94a3b8",
                background: "none",
                border: "none",
                cursor: "pointer",
                width: "100%",
                textAlign: "left",
              }}
              onMouseOver={() => setHovered("Log out")}
              onMouseOut={() => setHovered(null)}
              onClick={handleLogout}
            >
              <LogOut style={{ width: 22, height: 22, marginRight: 0 }} />
              {!collapsed && <span style={{ marginLeft: 2 }}>Log out</span>}
              {collapsed && hovered === "Log out" && (
                <span
                  style={{
                    position: "absolute",
                    left: 60,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "#23263a",
                    color: "#fff",
                    padding: "4px 12px",
                    borderRadius: 6,
                    fontSize: 14,
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    zIndex: 10,
                  }}
                >
                  Log out
                </span>
              )}
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
