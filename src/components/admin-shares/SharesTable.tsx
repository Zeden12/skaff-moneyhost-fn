import React, { useState } from "react";
import { DeleteConfirmationOtpModal } from "../admin-common/OtpModal";

type Plan = {
  duration: string;
  rate: number;
};

type Share = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  plans: Plan[];
  sellingPrice?: number;
};

type SharesTableProps = {
  shares: Share[];
  onViewProfile: (share: Share) => void;
  onEnable: (share: Share) => void;
  onDisable: (share: Share) => void;
  onDelete: (share: Share) => void;
  onSetSellingPrice?: (share: Share) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 600);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

const SharesTable: React.FC<SharesTableProps> = ({
  shares,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
  onSetSellingPrice,
}) => {
  const isMobile = useIsMobile();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [shareToDelete, setShareToDelete] = React.useState<Share | null>(null);
  const [plansModalShare, setPlansModalShare] = React.useState<Share | null>(null);

  const buttonBase = {
    height: 32,
    padding: "4px 20px",
    fontSize: 15,
    borderRadius: 8,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    transition: "background 0.2s",
  };

  const content = isMobile ? (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {shares.map((share) => (
        <div
          key={share.id}
          style={{
            background: "#1e293b",
            borderRadius: 12,
            padding: 20,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            border: "1px solid #334155",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontWeight: 600, color: "#fff", fontSize: 17 }}>
            {share.company}
          </div>
          <div style={{ color: "#60a5fa", fontSize: 15 }}>
            Available Shares: {share.availableShares}
          </div>
          <div style={{ color: "#a78bfa", fontSize: 15 }}>
            Total Shares: {share.totalShares}
          </div>
          <div style={{ color: "#fff", fontSize: 15 }}>
            Cost Per Share: ${share.costPerShare.toLocaleString()}
          </div>
          {share.sellingPrice && (
            <div style={{ color: "#f59e0b", fontSize: 15 }}>
              Selling Price: ${share.sellingPrice.toLocaleString()}
            </div>
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              style={{
                ...buttonBase,
                background: "#3b82f6",
                color: "#fff",
              }}
              onClick={() => onViewProfile(share)}
            >
              View
            </button>
            <button
              style={{
                ...buttonBase,
                background: "#ef4444",
                color: "#fff",
              }}
              onClick={() => onDisable(share)}
            >
              Disable
            </button>
            <button
              style={{
                ...buttonBase,
                background: "#334155",
                color: "#fff",
              }}
              onClick={() => {
                setShareToDelete(share);
                setShowDeleteModal(true);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 900, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>Company</th>
            <th style={{ textAlign: "right", padding: 12 }}>
              Available Shares
            </th>
            <th style={{ textAlign: "right", padding: 12 }}>Total Shares</th>
            <th style={{ textAlign: "right", padding: 12 }}>Cost Per Share</th>
            <th style={{ textAlign: "right", padding: 12 }}>
              Plans
            </th>
            <th style={{ textAlign: "right", padding: 12 }}>Selling Price</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shares.map((share) => (
            <tr
              key={share.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>{share.company}</td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {share.availableShares}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {share.totalShares}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                ${share.costPerShare.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {share.plans?.length || 0} plan{share.plans && share.plans.length === 1 ? '' : 's'}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {share.sellingPrice
                  ? `$${share.sellingPrice.toLocaleString()}`
                  : "Not set"}
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <div
                  style={{ display: "flex", gap: 8, justifyContent: "center" }}
                >
                  <button
                    style={{
                      ...buttonBase,
                      background: "#3b82f6",
                      color: "#fff",
                    }}
                    onClick={() => onViewProfile(share)}
                  >
                    View
                  </button>
                  <button
                    style={{
                      ...buttonBase,
                      background: "#2563eb",
                      color: "#fff",
                    }}
                    onClick={() => setPlansModalShare(share)}
                  >
                    View Plans
                  </button>
                  <button
                    style={{
                      ...buttonBase,
                      background: "#ef4444",
                      color: "#fff",
                    }}
                    onClick={() => onDisable(share)}
                  >
                    Disable
                  </button>
                  <button
                    style={{
                      ...buttonBase,
                      background: "#334155",
                      color: "#fff",
                    }}
                    onClick={() => {
                      setShareToDelete(share);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      {content}
      {/* OTP Delete Modal */}
      {showDeleteModal && shareToDelete && (
        <DeleteConfirmationOtpModal
          entityName={`share for ${shareToDelete.company}`}
          onConfirm={() => {
            onDelete(shareToDelete);
            setShowDeleteModal(false);
            setShareToDelete(null);
          }}
          onClose={() => {
            setShowDeleteModal(false);
            setShareToDelete(null);
          }}
        />
      )}
      {/* Plans Modal */}
      {plansModalShare && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 2100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setPlansModalShare(null)}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 32,
              minWidth: 340,
              color: "#fff",
              maxWidth: 440,
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPlansModalShare(null)}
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
              Investment Plans
            </h2>
            <table
              style={{
                width: "100%",
                color: "#d1d5db",
                borderCollapse: "collapse",
                marginBottom: 8,
              }}
            >
              <thead>
                <tr
                  style={{
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 15,
                  }}
                >
                  <th style={{ textAlign: "left", padding: 8 }}>Duration</th>
                  <th style={{ textAlign: "left", padding: 8 }}>
                    Interest Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                {plansModalShare.plans.map((plan: any, idx: number) => (
                  <tr key={idx} style={{ borderTop: "1px solid #334155" }}>
                    <td style={{ padding: 8 }}>{plan.duration}</td>
                    <td style={{ padding: 8 }}>{plan.rate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default SharesTable;
