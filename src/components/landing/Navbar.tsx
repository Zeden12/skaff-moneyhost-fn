import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav
    style={{
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 32px",
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#0f172a",
      borderBottom: "1px solid #1e293b",
      boxSizing: "border-box",
      position: "relative",
      zIndex: 10,
    }}
  >
    <div
      style={{
        color: "#fff",
        fontWeight: 700,
        fontSize: 20,
        letterSpacing: 1,
        lineHeight: 1,
      }}
    >
      SKAFF MONEY HOST
    </div>
    <div style={{ display: "flex", alignItems: "center", columnGap: 16 }}>
      <Link
        to="/auth/login"
        style={{
          padding: "8px 24px",
          borderRadius: 8,
          color: "#fff",
          background: "transparent",
          fontWeight: 500,
          fontSize: 16,
          border: "none",
          outline: "none",
          cursor: "pointer",
          marginRight: 8,
          transition: "background 0.2s, color 0.2s",
          textDecoration: "none",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#1e293b")}
        onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
      >
        Log In
      </Link>
      <Link
        to="/auth/signup"
        style={{
          padding: "8px 24px",
          borderRadius: 8,
          background: "#fff",
          color: "#0f172a",
          fontWeight: 600,
          fontSize: 16,
          border: "none",
          outline: "none",
          cursor: "pointer",
          transition: "background 0.2s, color 0.2s",
          textDecoration: "none",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#e5e7eb")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
      >
        Sign up
      </Link>
    </div>
  </nav>
);

export default Navbar;