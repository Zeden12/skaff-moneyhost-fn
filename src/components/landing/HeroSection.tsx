import React from "react";
import { Link } from "react-router-dom";
import phoneImage from "../../assets/images/Phone_image.png";

const HeroSection = () => (
  <section
    style={{
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "64px 32px 64px 32px",
      boxSizing: "border-box",
      gap: 64,
    }}
  >
    <div style={{ flex: 1, marginBottom: 0 }}>
      <h1
        style={{
          fontSize: 44,
          fontWeight: 700,
          color: "#fff",
          marginBottom: 24,
          lineHeight: 1.15,
        }}
      >
        Invest smart,
        <br />
        Go with your choice,
        <br />
        Withdraw easily.
      </h1>
      <p
        style={{
          color: "#d1d5db",
          marginBottom: 32,
          maxWidth: 400,
          fontSize: 18,
          lineHeight: 1.5,
        }}
      >
        Skaff Money Host helps you grow your money through verified share
        investments and local agent withdrawals.
      </p>
      <div style={{ display: "flex", flexDirection: "row", columnGap: 16 }}>
        <Link
          to="/auth/signup"
          style={{
            padding: "12px 32px",
            borderRadius: 12,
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
          Get Started
        </Link>
        <Link
          to="/auth/login"
          style={{
            padding: "12px 32px",
            borderRadius: 12,
            background: "#1e293b",
            color: "#fff",
            fontWeight: 500,
            fontSize: 16,
            border: "none",
            outline: "none",
            cursor: "pointer",
            transition: "background 0.2s, color 0.2s",
            textDecoration: "none",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#334155")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#1e293b")}
        >
          Log In
        </Link>
      </div>
    </div>
    <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
      <img
        src={phoneImage}
        alt="Skaff Money Host App Screenshot"
        style={{
          width: 260,
          height: 384,
          objectFit: "cover",
          borderRadius: 32,
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          background: "#1e293b",
        }}
      />
    </div>
  </section>
);

export default HeroSection;