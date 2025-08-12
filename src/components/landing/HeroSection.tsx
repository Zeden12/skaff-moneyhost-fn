import React from "react";
import { Link } from "react-router-dom";
import phoneImage from "../../assets/images/Phone_image.png";
import { useResponsive } from "../../hooks/useResponsive";

const HeroSection = () => {
  const { isMobile, isTablet } = useResponsive();
  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1000,
        margin: "0 auto",
        display: "flex",
        flexDirection: isMobile || isTablet ? "column" : "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: isMobile
          ? "24px 12px 20px 12px"
          : isTablet
          ? "32px 20px 24px 20px"
          : "40px 24px 40px 24px",
        boxSizing: "border-box",
        gap: isMobile ? 20 : isTablet ? 32 : 48,
        overflowX: "hidden",
      }}
    >
      <div style={{ flex: 1, marginBottom: isMobile || isTablet ? 32 : 0 }}>
        <h1
          style={{
            fontSize: isMobile ? 24 : isTablet ? 30 : 36,
            fontWeight: 700,
            color: "#fff",
            marginBottom: isMobile ? 12 : 18,
            lineHeight: 1.15,
            textAlign: isMobile ? "center" : "left",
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
            marginBottom: isMobile ? 16 : 24,
            maxWidth: 350,
            fontSize: isMobile ? 14 : 16,
            lineHeight: 1.5,
            textAlign: isMobile ? "center" : "left",
            marginLeft: isMobile ? "auto" : 0,
            marginRight: isMobile ? "auto" : 0,
          }}
        >
          Skaff Money Host helps you grow your money through verified share
          investments and local agent withdrawals.
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 12 : 16,
            justifyContent: isMobile ? "center" : "flex-start",
            alignItems: "center",
          }}
        >
          <Link
            to="/auth/signup"
            style={{
              padding: isMobile ? "8px 16px" : "10px 24px",
              borderRadius: 8,
              background: "#fff",
              color: "#0f172a",
              fontWeight: 600,
              fontSize: isMobile ? 14 : 15,
              border: "none",
              outline: "none",
              cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
              textDecoration: "none",
              width: isMobile ? "100%" : "auto",
              textAlign: "center",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#e5e7eb")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            Get Started
          </Link>
          <Link
            to="/auth/login"
            style={{
              padding: isMobile ? "8px 16px" : "10px 24px",
              borderRadius: 8,
              background: "#1e293b",
              color: "#fff",
              fontWeight: 500,
              fontSize: isMobile ? 14 : 15,
              border: "none",
              outline: "none",
              cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
              textDecoration: "none",
              width: isMobile ? "100%" : "auto",
              textAlign: "center",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#334155")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#1e293b")}
          >
            Log In
          </Link>
        </div>
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          marginTop: isMobile || isTablet ? 24 : 0,
        }}
      >
        <img
          src={phoneImage}
          alt="Skaff Money Host App Screenshot"
          style={{
            width: isMobile ? 200 : isTablet ? 260 : 320,
            height: isMobile ? 280 : isTablet ? 360 : 400,
            objectFit: "cover",
            borderRadius: 24,
            // boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
