import React, { useState } from "react";
import { createCompany } from "../../api/company";

type CreateCompanyModalProps = {
  onCreate: (company: any) => void;
  onClose: () => void;
};

const CreateCompanyModal: React.FC<CreateCompanyModalProps> = ({
  onCreate,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shares, setShares] = useState(0);
  const [balance, setBalance] = useState(0);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    // Call backend API to create company
    createCompany({
      name,
      email,
      phone,
      shares,
      balance,
      description,
    })
      .then((company) => {
        onCreate(company); // Pass created company to parent
      })
      .catch((err) => {
        alert("Failed to create company");
        console.error(err);
      });
  };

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
          maxWidth: 400,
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
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          Create Company
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Company Name
            </label>
            <input
              type="text"
              placeholder="e.g. Acme Corp"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Unique and required.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>Email</label>
            <input
              type="email"
              placeholder="e.g. contact@acme.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Used for communication and login if needed.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Phone Number (optional)
            </label>
            <input
              type="text"
              placeholder="e.g. +1234567890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Optional, for reference.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Initial Deposit / Held Money
            </label>
            <input
              type="number"
              placeholder="e.g. 10000"
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              The company's starting capital.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Company Description
            </label>
            <textarea
              placeholder="Brief info about the company"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 6,
                minHeight: 60,
                resize: "vertical",
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Brief info about the company.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Initial Number of Shares
            </label>
            <input
              type="number"
              placeholder="e.g. 1000"
              value={shares}
              onChange={(e) => setShares(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Used to pre-allocate shares (can be 0).
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "8px 18px",
                background: "#334155",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: "8px 18px",
                background: "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCompanyModal;
