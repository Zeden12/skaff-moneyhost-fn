import React from "react";
import { Shield, Smartphone, TrendingUp } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

const features = [
  {
    icon: (
      <TrendingUp
        style={{ width: 24, height: 24, color: "#60a5fa", marginBottom: 12 }}
      />
    ),
    title: "Flexible Investments",
    description:
      "Flexible investment options designed for your budget, giving you full control to grow your money your own pace with trusted returns.",
  },
  {
    icon: (
      <Shield
        style={{ width: 24, height: 24, color: "#4ade80", marginBottom: 12 }}
      />
    ),
    title: "Secure Withdrawals",
    description:
      "Withdraw your funds easily through various methods, with transparent fees, control over your money, and confidence in security and local support.",
  },
  {
    icon: (
      <Smartphone
        style={{ width: 24, height: 24, color: "#a78bfa", marginBottom: 12 }}
      />
    ),
    title: "Mobile-Friendly",
    description:
      "Access your Skaff account anytime, anywhere—with a responsive design that works seamlessly across all your devices.",
  },
];

const FeaturesSection = () => {
  const { isMobile, isTablet } = useResponsive();
  let columns = 3;
  if (isMobile) columns = 1;
  else if (isTablet) columns = 2;
  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1000,
        margin: "0 auto",
        boxSizing: "border-box",
        padding: isMobile
          ? "24px 12px 20px 12px"
          : isTablet
          ? "32px 20px 24px 20px"
          : "40px 24px 32px 24px",
        overflowX: "hidden",
      }}
    >
      <h2
        style={{
          fontSize: isMobile ? 18 : isTablet ? 22 : 24,
          fontWeight: 700,
          color: "#fff",
          textAlign: "center",
          marginBottom: isMobile ? 8 : 12,
        }}
      >
        Built for Smarter Investing
      </h2>
      <p
        style={{
          color: "#d1d5db",
          textAlign: "center",
          marginBottom: isMobile ? 16 : 28,
          maxWidth: 500,
          marginLeft: "auto",
          marginRight: "auto",
          fontSize: isMobile ? 14 : 15,
        }}
      >
        Our platform is designed to help you invest wisely, earn, and withdraw
        easily through trusted agents.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: isMobile ? 10 : isTablet ? 16 : 24,
          width: "100%",
        }}
      >
        {features.map((feature, idx) => (
          <div
            key={idx}
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: isMobile ? 16 : isTablet ? 20 : 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              border: "1px solid #334155",
              minHeight: isMobile ? 100 : 140,
              boxSizing: "border-box",
            }}
          >
            {feature.icon}
            <h3
              style={{
                fontSize: isMobile ? 14 : 16,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                color: "#94a3b8",
                textAlign: "center",
                fontSize: isMobile ? 13 : 15,
                lineHeight: 1.5,
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
