import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import UserHeader from "../components/user-common/Header";
import UserSidebar from "../components/user-common/Sidebar";
import { Menu as MenuIcon } from "lucide-react";
import { ChevronUp } from "lucide-react";

// Scroll to top button handler
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const UserLayout: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <div className="flex">
        {/* Sidebar: overlay on mobile, fixed on sm+ */}
        <div className="z-50">
          <UserSidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            onCollapseChange={setSidebarCollapsed}
          />
        </div>
        {/* Main content: margin-left for sidebar only on sm+ */}
        <div
          className={`flex-1 flex flex-col w-full ml-0${
            sidebarCollapsed ? " sidebar-collapsed" : " sidebar-expanded"
          }`}
        >
          {/* Hamburger button for mobile */}
          <button
            className="sm:hidden fixed top-4 left-4 z-50 bg-[#23263a] border-none rounded-lg w-10 h-10 flex items-center justify-center cursor-pointer shadow-md"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            type="button"
          >
            <MenuIcon size={24} color="#fff" />
          </button>
          <UserHeader />
          <main className="flex-1 p-4 overflow-y-auto w-full">
            <Outlet />
          </main>
        </div>
      </div>
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            background: "#2563eb",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
            transition: "all 0.3s ease",
            zIndex: 1000,
          }}
        >
          <ChevronUp size={28} />
        </button>
      )}
    </div>
  );
};

export default UserLayout;
