import React, { useState } from "react";
import {
  Home,
  Clock,
  FileText,
  Flag,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [hovered, setHovered] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Menu items for sidebar
  const menuItems: MenuItem[] = [
    { icon: Home, label: "Dashboard", path: "/agent/dashboard" },
    { icon: Clock, label: "Pending", path: "/agent/pending" },
    { icon: FileText, label: "Logs", path: "/agent/logs" },
    { icon: Flag, label: "Appeal", path: "/agent/appeal" },
    { icon: BarChart3, label: "Reports", path: "/agent/reports" },
  ];

  // Tailwind class generator for menu items
  const getMenuItemClass = (active: boolean, hovered: boolean) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 min-h-[44px] text-[15px] font-medium no-underline cursor-pointer ${
      active || hovered
        ? "bg-slate-800 text-white"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`;

  // Logout handler
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* Hamburger for mobile */}
      <button
        className="fixed top-4 left-4 z-[1100] flex md:hidden items-center justify-center w-10 h-10 bg-slate-800 text-white rounded-lg shadow-lg"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      {/* Sidebar overlay for mobile */}
      <div
        className={`fixed inset-0 z-[1090] bg-black bg-opacity-40 transition-opacity duration-200 ${
          mobileOpen ? "block" : "hidden"
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={`fixed top-0 left-0 z-[1200] h-full flex flex-col bg-slate-900 border-r border-slate-800 shadow-lg transition-all duration-200
          ${
            collapsed
              ? "w-[60px] min-w-[60px] max-w-[60px]"
              : "w-[220px] min-w-[220px] max-w-[220px]"
          }
          ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
      >
        {/* Collapse/Expand Button (desktop only) */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className={`absolute top-4 right-[-18px] z-10 bg-slate-800 border-none rounded-lg w-9 h-9 hidden md:flex items-center justify-center cursor-pointer transition-all duration-200`}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="text-slate-400 w-6 h-6" />
          ) : (
            <ChevronLeft className="text-slate-400 w-6 h-6" />
          )}
        </button>
        {/* Logo */}
        <div
          className={`flex items-center border-b border-slate-800 ${
            collapsed ? "justify-center px-0" : "justify-start px-8"
          } py-8`}
        >
          {!collapsed && (
            <h2 className="text-white text-xl font-bold tracking-wide">
              Skaff Money Host
            </h2>
          )}
          {collapsed && <span className="text-white font-bold text-xl">S</span>}
        </div>
        {/* Main Menu */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-8">
          <ul className="flex flex-col gap-1 m-0 p-0 list-none">
            {menuItems.map((item, index) => (
              <li key={index} className="relative">
                <Link
                  to={item.path}
                  className={getMenuItemClass(
                    location.pathname === item.path,
                    hovered === item.label
                  )}
                  onMouseOver={() => setHovered(item.label)}
                  onMouseOut={() => setHovered(null)}
                  onClick={() => setMobileOpen(false)}
                >
                  <item.icon className="w-5 h-5 mr-0" />
                  {!collapsed && <span className="ml-1">{item.label}</span>}
                  {/* Tooltip for collapsed mode */}
                  {collapsed && hovered === item.label && (
                    <span className="absolute left-[60px] top-1/2 -translate-y-1/2 bg-slate-800 text-white px-3 py-1 rounded text-sm font-medium whitespace-nowrap shadow-lg z-10">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Bottom Menu */}
        <div className="w-full border-t border-slate-800 pt-6 mt-auto">
          <ul className="flex flex-col gap-1 m-0 p-0 list-none">
            <li className="relative">
              <button
                onClick={handleLogout}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left transition-colors duration-200 min-h-[44px] text-[15px] font-medium border-none bg-transparent ${
                  hovered === "Log out"
                    ? "bg-slate-800 text-red-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-red-400"
                }`}
                onMouseOver={() => setHovered("Log out")}
                onMouseOut={() => setHovered(null)}
              >
                <LogOut className="w-5 h-5 mr-0" />
                {!collapsed && <span className="ml-1">Log out</span>}
                {/* Tooltip for collapsed mode */}
                {collapsed && hovered === "Log out" && (
                  <span className="absolute left-[60px] top-1/2 -translate-y-1/2 bg-slate-800 text-red-400 px-3 py-1 rounded text-sm font-medium whitespace-nowrap shadow-lg z-10">
                    Log out
                  </span>
                )}
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
