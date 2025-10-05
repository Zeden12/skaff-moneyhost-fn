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

import skaffLogo from "../../assets/images/skaff-logo.jpeg";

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

  // Collapse sidebar on small screens (like user sidebar)
  React.useEffect(() => {
    const check = () => setCollapsed(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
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
      {/* Hamburger for mobile (outside aside, only on mobile) */}
      {!mobileOpen && (
        <button
          className="fixed top-4 left-4 z-[1100] flex sm:hidden items-center justify-center w-10 h-10 bg-slate-800 text-white rounded-lg shadow-lg"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
      {/* Overlay background for mobile */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 sm:hidden transition-opacity duration-200 ${
          mobileOpen ? "block" : "hidden"
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={`
          bg-[#181c2f] border-r border-[#23263a] flex flex-col h-screen shadow-md transition-all duration-200 z-50
          ${
            collapsed
              ? "absolute top-0 left-0 w-16 sm:w-16 lg:w-16 xl:w-16 2xl:w-16"
              : "fixed top-0 left-0 w-40 sm:w-40 lg:w-40 xl:w-40 2xl:w-40"
          }
          sm:static sm:block
          m-0 p-0
          ${mobileOpen ? "block" : "hidden"} sm:block
        `}
        style={{ maxWidth: collapsed ? 64 : 200 }}
      >
        {/* Hamburger for mobile */}
        <button
          className="fixed top-4 left-4 z-[1100] flex sm:hidden items-center justify-center w-10 h-10 bg-slate-800 text-white rounded-lg shadow-lg"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        {/* Collapse/Expand Button (desktop only) */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute top-4 right-3 z-10 bg-[#23263a] border-none rounded-lg w-9 h-9 hidden sm:flex items-center justify-center cursor-pointer transition-all duration-200"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight style={{ color: "#94a3b8", width: 22, height: 22 }} />
          ) : (
            <ChevronLeft style={{ color: "#94a3b8", width: 22, height: 22 }} />
          )}
        </button>
        {/* Close button for mobile */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-3 z-10 bg-[#23263a] border-none rounded-lg w-9 h-9 flex items-center justify-center cursor-pointer transition-all duration-200 sm:hidden"
          title="Close sidebar"
        >
          <ChevronLeft style={{ color: "#94a3b8", width: 22, height: 22 }} />
        </button>
        {/* Logo */}
        <div
          className={`border-b border-[#23263a] flex items-center ${
            collapsed ? "justify-center px-0 py-6" : "justify-start px-6 py-6"
          }`}
        >
          {!collapsed && (
            <div className="flex items-center">
              <img
                src={skaffLogo}
                alt="Skaff Money Host Logo"
                className=" h-[60%] w-[60%] object-contain rounded-lg"
              />
            </div>
          )}
          {collapsed && <span className="text-white font-bold text-lg">S</span>}
        </div>
        {/* Main Menu */}
        <nav className="flex-1 pt-8 overflow-y-auto overflow-x-hidden">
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
                >
                  <item.icon size={22} className="mr-0" />
                  {!collapsed && <span className="ml-1">{item.label}</span>}
                  {/* Tooltip for collapsed mode */}
                  {collapsed && hovered === item.label && (
                    <span className="absolute left-[60px] top-1/2 -translate-y-1/2 bg-[#23263a] text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap shadow-md z-10">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Logout */}
        <div className="pt-6 border-t border-[#23263a] mt-auto">
          <ul className="flex flex-col gap-1 m-0 p-0 list-none">
            {/* Logout */}
            <li className="relative">
              <button
                onClick={handleLogout}
                className={
                  getMenuItemClass(false, hovered === "Log out") +
                  (hovered === "Log out" ? " text-red-500" : "") +
                  " w-full text-left bg-none border-none"
                }
                onMouseOver={() => setHovered("Log out")}
                onMouseOut={() => setHovered(null)}
              >
                <LogOut size={22} className="mr-0" />
                {!collapsed && <span className="ml-1">Log out</span>}
                {collapsed && hovered === "Log out" && (
                  <span className="absolute left-[60px] top-1/2 -translate-y-1/2 bg-[#23263a] text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap shadow-md z-10">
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
