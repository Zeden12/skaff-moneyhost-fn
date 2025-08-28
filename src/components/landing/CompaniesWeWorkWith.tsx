import React from "react";
import { Building2, Factory, Store, ShoppingBag, Truck } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

const companies = [
  { name: "Company A", icon: <Building2 size={24} color="#60a5fa" /> },
  { name: "Company B", icon: <Factory size={24} color="#4ade80" /> },
  { name: "Company C", icon: <Store size={24} color="#a78bfa" /> },
  { name: "Company D", icon: <ShoppingBag size={24} color="#f59e0b" /> },
  { name: "Company E", icon: <Truck size={24} color="#ef4444" /> },
];

const CompaniesWeWorkWith = () => {
  const { isMobile, isTablet } = useResponsive();
  let columns = 5;
  if (isMobile) columns = 2;
  else if (isTablet) columns = 3;
  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1000,
        margin: "0 auto",
        boxSizing: "border-box",
        padding: isMobile
          ? "20px 12px 20px 12px"
          : isTablet
          ? "24px 20px 24px 20px"
          : "32px 24px 32px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflowX: "hidden",
      }}
    >
      <h2
        style={{
          fontSize: isMobile ? 12 : isTablet ? 16 : 18,
          fontWeight: 600,
          color: "#94a3b8",
          textAlign: "center",
          marginBottom: isMobile ? 8 : 12,
          textTransform: "uppercase",
          letterSpacing: 1,
        }}
      >
        Trusted Partners
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: isMobile ? 6 : isTablet ? 12 : 16,
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          maxWidth: 600,
        }}
      >
        {companies.map((company, index) => (
          <div
            key={company.name}
            style={{
              background: "transparent",
              borderRadius: 6,
              padding: isMobile
                ? "8px 4px"
                : isTablet
                ? "10px 6px"
                : "12px 8px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              border: "1px solid #334155",
              opacity: 0.7,
              transition: "all 0.3s ease",
              cursor: "pointer",
              transform: "translateY(0)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = "#60a5fa";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(96, 165, 250, 0.2)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.opacity = "0.7";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "#334155";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ marginBottom: 6, transition: "transform 0.3s ease" }}>
              {React.cloneElement(company.icon, { size: isMobile ? 16 : 20 })}
            </div>
            <span
              style={{
                color: "#64748b",
                fontSize: isMobile ? 9 : isTablet ? 10 : 11,
                fontWeight: 500,
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              {`${index + 1}. ${company.name}`}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompaniesWeWorkWith;
