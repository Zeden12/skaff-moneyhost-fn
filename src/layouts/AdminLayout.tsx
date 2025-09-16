import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/admin-common/Header";
import Sidebar from "../components/admin-common/Sidebar";
import { ChevronUp } from "lucide-react";

//admin sidebar and header layout
const AdminLayout: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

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

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#fff" }}>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ 
          flex: 1, 
          display: "flex", 
          flexDirection: "column", 
          marginLeft: "220px",
          transition: "margin-left 0.2s"
        }}>
          <Header />
          <main style={{ flex: 1, padding: 24, overflowY: "auto" }}>
            <Outlet />
          </main>
        </div>
      </div>

      {/* Scroll to top button */}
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
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#1e40af";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#2563eb";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
};

export default AdminLayout;
