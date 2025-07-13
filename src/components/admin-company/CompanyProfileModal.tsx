import React from "react";

type Company = {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  balance: number;
  address?: string;
  registrationNumber?: string;
  phone?: string;
  description?: string;
  availableShares?: number;
  depositedMoney?: number;
  moneyEarnedFromShares?: number;
};

type CompanyProfileModalProps = {
  company: Company;
  onClose: () => void;
};

const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  company,
  onClose,
}) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 32,
          minWidth: 340,
          color: "#fff",
          maxWidth: 480,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
          Company Profile
        </h2>
        <div style={{ marginBottom: 10 }}>
          <b>Name:</b> {company.name}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Email:</b> {company.email}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Total Shares:</b> {company.shares?.toLocaleString()}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Available Shares:</b> {company.availableShares?.toLocaleString()}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Deposited Money:</b> ${company.depositedMoney?.toLocaleString()}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Money Earned from Shares:</b> $
          {company.moneyEarnedFromShares?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default CompanyProfileModal;
