import React from "react";
import { Shield, Smartphone, TrendingUp } from "lucide-react";

const features = [
  {
    icon: (
      <TrendingUp
        style={{ width: 32, height: 32, color: "#60a5fa", marginBottom: 16 }}
      />
    ),
    title: "Flexible Investments",
    description:
      "Flexible investment options designed for your budget, giving you full control to grow your money your own pace with trusted returns.",
  },
  {
    icon: (
      <Shield
        style={{ width: 32, height: 32, color: "#4ade80", marginBottom: 16 }}
      />
    ),
    title: "Secure Withdrawals",
    description:
      "Withdraw your funds easily through various methods, with transparent fees, control over your money, and confidence in security and local support.",
  },
  {
    icon: (
      <Smartphone
        style={{ width: 32, height: 32, color: "#a78bfa", marginBottom: 16 }}
      />
    ),
    title: "Mobile-Friendly",
    description:
      "Access your Skaff account anytime, anywhere—with a responsive design that works seamlessly across all your devices.",
  },
];

const FeaturesSection = () => (
  <section
    style={{
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
      boxSizing: "border-box",
      padding: "64px 32px 48px 32px",
    }}
  >
    <h2
      style={{
        fontSize: 28,
        fontWeight: 700,
        color: "#fff",
        textAlign: "center",
        marginBottom: 16,
      }}
    >
      Built for Smarter Investing
    </h2>
    <p
      style={{
        color: "#d1d5db",
        textAlign: "center",
        marginBottom: 40,
        maxWidth: 600,
        marginLeft: "auto",
        marginRight: "auto",
        fontSize: 17,
      }}
    >
      Our platform is designed to help you invest wisely, earn, and withdraw
      easily through trusted agents.
    </p>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 32,
        width: "100%",
      }}
    >
      {features.map((feature, idx) => (
        <div
          key={idx}
          style={{
            background: "#1e293b",
            borderRadius: 16,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            border: "1px solid #334155",
            minHeight: 180,
            boxSizing: "border-box",
          }}
        >
          {feature.icon}
          <h3
            style={{
              fontSize: 16,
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
              fontSize: 15,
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

export default FeaturesSection;