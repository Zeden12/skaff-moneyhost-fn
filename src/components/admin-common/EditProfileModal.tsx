import React, { useState } from "react";

import { Admin } from "../../types/Admin";

interface EditProfileModalProps {
  admin?: Admin;
  agent?: { name: string; email: string; location?: string; phone?: string };
  onClose: () => void;
  onSave: (
    updated:
      | Admin
      | { name: string; email: string; location?: string; phone?: string }
  ) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  admin,
  agent,
  onClose,
  onSave,
}) => {
  const isAdmin = !!admin;
  const [name, setName] = useState(admin?.name || agent?.name || "");
  const [email, setEmail] = useState(admin?.email || agent?.email || "");
  const [phone, setPhone] = useState(admin?.phone || agent?.phone || "");
  const [location, setLocation] = useState(agent?.location || "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSave(
        isAdmin
          ? ({ ...admin, name, email, phone } as Admin)
          : { ...agent, name, email, phone, location }
      );
    }, 800);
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
        zIndex: 2000,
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
          Edit Profile
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>Name</label>
            <input
              type="text"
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
                marginBottom: 10,
              }}
            />
            <label style={{ color: "#94a3b8", fontSize: 14 }}>Email</label>
            <input
              type="email"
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
                marginBottom: 10,
              }}
            />
            {isAdmin ? (
              <>
                <label style={{ color: "#94a3b8", fontSize: 14 }}>Phone</label>
                <input
                  type="text"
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
                    marginBottom: 10,
                  }}
                />
              </>
            ) : (
              <>
                <label style={{ color: "#94a3b8", fontSize: 14 }}>
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={{
                    width: "100%",
                    padding: 10,
                    borderRadius: 6,
                    border: "1px solid #334155",
                    background: "#181c2f",
                    color: "#fff",
                    fontSize: 16,
                    marginBottom: 10,
                  }}
                />
                <label style={{ color: "#94a3b8", fontSize: 14 }}>Phone</label>
                <input
                  type="text"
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
                    marginBottom: 10,
                  }}
                />
              </>
            )}
          </div>
          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                background: saving ? "#334155" : "#22d3ee",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: saving ? "not-allowed" : "pointer",
              }}
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
