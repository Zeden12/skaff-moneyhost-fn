import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  FileText,
  Wallet,
  Share2,
  TrendingUp,
  Shield,
  LogOut,
  Building,
  UserCog,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import skaffLogo from "../../assets/images/skaff-logo.jpeg";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  path?: string;
}

const Sidebar: React.FC<{
  collapsed?: boolean;
  setCollapsed?: (c: boolean) => void;
}> = ({ collapsed = false, setCollapsed = () => {} }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [hovered, setHovered] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Responsive: open/close sidebar on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const menuItems: MenuItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: Users, label: "Users", path: "/admin/users" },
    { icon: Building, label: "Companies", path: "/admin/companies" },
    { icon: UserCog, label: "Agents", path: "/admin/agents" },
    { icon: Share2, label: "Shares", path: "/admin/shares" },
    { icon: TrendingUp, label: "Investors", path: "/admin/investors" },
    {
      icon: TrendingUp,
      label: "Investment Management",
      path: "/admin/investment-management",
    },
    { icon: Wallet, label: "Wallet", path: "/admin/wallet" },
    { icon: Shield, label: "Appeal", path: "/admin/appeal" },
    { icon: FileText, label: "Logs", path: "/admin/logs" },
  ];

  // Sidebar width
  const sidebarWidth = collapsed ? "w-16" : "w-56";

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-[1100] bg-blue-700 text-white rounded-md p-2 shadow-md"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
      >
        <ChevronRight size={24} />
      </button>

      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/40 z-[1090] transition-opacity duration-200 ${
          sidebarOpen ? "block" : "hidden"
        } lg:hidden`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-[#181c2f] border-r border-[#23263a] shadow-lg z-[1100] flex flex-col transition-all duration-200
            ${sidebarWidth}
            ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            } lg:translate-x-0
          `}
      >
        {/* Collapse/Expand Button (desktop only) */}
        <button
          className="hidden lg:flex absolute top-4 right-[-18px] z-20 bg-[#23263a] border-none rounded-lg w-9 h-9 items-center justify-center cursor-pointer transition-all"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="text-slate-400 w-5 h-5" />
          ) : (
            <ChevronLeft className="text-slate-400 w-5 h-5" />
          )}
        </button>

        {/* Logo */}
        <div
          className={`flex items-center border-b border-[#23263a] ${
            collapsed ? "justify-center px-0" : "justify-start px-8"
          } py-8`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2">
              <img
                src={skaffLogo}
                alt="Skaff Money Host Logo"
                className="h-[60%] w-[60%] object-contain rounded-lg"
              />
            </div>
          )}
          {collapsed && <span className="text-white font-bold text-xl">S</span>}
        </div>

        {/* Main Menu */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-8">
          <ul className="flex flex-col gap-1">
            {menuItems.map((item, index) => (
              <li key={index} className="relative">
                {item.path ? (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors font-medium text-base
                        ${
                          location.pathname === item.path
                            ? "bg-[#23263a] text-white"
                            : "text-slate-400 hover:bg-[#23263a] hover:text-white"
                        }
                        ${collapsed ? "justify-center" : ""}
                      `}
                    onMouseOver={() => setHovered(item.label)}
                    onMouseOut={() => setHovered(null)}
                  >
                    <item.icon className="w-5 h-5" />
                    {!collapsed && <span>{item.label}</span>}
                    {/* Tooltip for collapsed mode */}
                    {collapsed && hovered === item.label && (
                      <span className="absolute left-16 top-1/2 -translate-y-1/2 bg-[#23263a] text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap shadow-lg z-10">
                        {item.label}
                      </span>
                    )}
                  </Link>
                ) : (
                  <a
                    href="#"
                    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors font-medium text-base
                        text-slate-400 hover:bg-[#23263a] hover:text-white
                        ${collapsed ? "justify-center" : ""}
                      `}
                    onMouseOver={() => setHovered(item.label)}
                    onMouseOut={() => setHovered(null)}
                  >
                    <item.icon className="w-5 h-5" />
                    {!collapsed && <span>{item.label}</span>}
                    {collapsed && hovered === item.label && (
                      <span className="absolute left-16 top-1/2 -translate-y-1/2 bg-[#23263a] text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap shadow-lg z-10">
                        {item.label}
                      </span>
                    )}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-[#23263a] mt-auto py-6">
          <ul className="flex flex-col gap-1">
            <li className="relative">
              <button
                onClick={handleLogout}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors font-medium text-base w-full text-left
                    text-slate-400 hover:bg-[#23263a] hover:text-red-500
                    ${collapsed ? "justify-center" : ""}
                  `}
                onMouseOver={() => setHovered("Log out")}
                onMouseOut={() => setHovered(null)}
              >
                <LogOut className="w-5 h-5" />
                {!collapsed && <span>Log out</span>}
                {collapsed && hovered === "Log out" && (
                  <span className="absolute left-16 top-1/2 -translate-y-1/2 bg-[#23263a] text-white px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap shadow-lg z-10">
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
