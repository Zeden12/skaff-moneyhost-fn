import React, { useState } from "react";
import {
  Home,
  BarChart2,
  PieChart,
  DollarSign,
  Repeat,
  Star,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import skaffLogo from "../../assets/images/skaff-logo.jpeg";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  path?: string;
  visible?: boolean;
}

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  onCollapseChange?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  open = true,
  onClose,
  onCollapseChange,
}) => {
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

  // Collapse sidebar on small screens
  React.useEffect(() => {
    const check = () => setCollapsed(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  React.useEffect(() => {
    if (onCollapseChange) onCollapseChange(collapsed);
  }, [collapsed, onCollapseChange]);

  // TODO: Add logic for VIP Room visibility
  const menuItems: MenuItem[] = [
    { icon: Home, label: "Dashboard", path: "/user/dashboard" },
    {
      icon: TrendingUp,
      label: "Investment Opportunities",
      path: "/user/investments",
    },
    { icon: BarChart2, label: "Shares", path: "/user/shares" },
    { icon: DollarSign, label: "Wallet", path: "/user/wallet" },
    { icon: Repeat, label: "Transfer Funds", path: "/user/transfer" },
    { icon: PieChart, label: "Appeal", path: "/user/appeal" },
    { icon: Star, label: "VIP Room", path: "/user/vip-room", visible: true },
  ];

  const getMenuItemClass = (active: boolean, hovered: boolean) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg min-h-[44px] font-medium text-sm no-underline cursor-pointer transition-colors duration-200 select-none ` +
    (active || hovered
      ? "bg-[#23263a] text-white"
      : "text-slate-400 hover:bg-[#23263a] hover:text-white");

  // Overlay for mobile
  return (
    <>
      {/* Overlay background for mobile */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 sm:hidden transition-opacity duration-200 ${
          open ? "block" : "hidden"
        }`}
        onClick={onClose}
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
          ${open ? "block" : "hidden"}
        `}
        style={{ maxWidth: collapsed ? 64 : 200 }}
      >
        {/* Collapse/Expand Button (desktop only) */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute top-4 left-3 z-10 bg-[#23263a] border-none rounded-lg w-9 h-9 hidden sm:flex items-center justify-center cursor-pointer transition-all duration-200"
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
          onClick={onClose}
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
            {menuItems
              .filter((item) => item.visible !== false)
              .map((item, index) => (
                <li key={index} className="relative">
                  {item.path ? (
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
                  ) : null}
                </li>
              ))}
          </ul>
        </nav>
        {/* Bottom Menu */}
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
