import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/admin-common/Header";
import Sidebar from "../components/admin-common/Sidebar";
import { ChevronUp } from "lucide-react";

const AdminLayout: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sidebar width for large screens
  const sidebarWidth = collapsed ? "lg:ml-16" : "lg:ml-56";
  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <div className="flex">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <div
          className={`flex-1 flex flex-col transition-all duration-200 ${sidebarWidth} ml-0`}
        >
          <Header />
          <main className="flex-1 p-6 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-blue-700 hover:bg-blue-900 border-none text-white flex items-center justify-center shadow-lg z-[1200] transition-all duration-300"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
};

export default AdminLayout;
