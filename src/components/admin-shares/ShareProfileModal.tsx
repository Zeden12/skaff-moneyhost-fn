import React from "react";

type Share = {
  id: string;
  name: string;
  company: string;
  value: number;
  status: "enabled" | "disabled";
  transactions: number;
};

type ShareProfileModalProps = {
  share: Share;
  onClose: () => void;
};

const ShareProfileModal: React.FC<ShareProfileModalProps> = ({ share, onClose }) => {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#23263a", borderRadius: 12, padding: 32, minWidth: 340, color: "#fff", maxWidth: 480, boxShadow: "0 4px 24px rgba(0,0,0,0.18)", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}>&times;</button>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Share Profile</h2>
        <div style={{ marginBottom: 10 }}><b>Name:</b> {share.name}</div>
        <div style={{ marginBottom: 10 }}><b>Company:</b> {share.company}</div>
        <div style={{ marginBottom: 10 }}><b>Value:</b> ${share.value.toLocaleString()}</div>
        <div style={{ marginBottom: 10 }}><b>Status:</b> {share.status}</div>
        <div style={{ marginBottom: 10 }}><b>Transactions:</b> {share.transactions}</div>
      </div>
    </div>
  );
};

export default ShareProfileModal; 