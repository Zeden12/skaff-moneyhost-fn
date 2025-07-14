import React from "react";
import { DeleteConfirmationOtpModal } from "../admin-common/OtpModal";

type Share = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  interestRate: number;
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

  const buttonBase = {
    height: 32,
    padding: "4px 20px",
    fontSize: 15,
    borderRadius: 8,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    transition: "background 0.2s",
    // Remove minHeight, minWidth, width, marginTop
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
          <div style={{ color: "#fff", fontSize: 15 }}>
            Interest Rate: {share.interestRate}%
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
                background: "#1e40af",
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
              Interest Rate (%)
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
                {share.interestRate}%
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
                    onClick={() => onSetSellingPrice?.(share)}
                    title="Set Selling Price"
                  >
                    Set Selling Price
                  </button>
                  <button
                    style={{
                      ...buttonBase,
                      background: "#1e40af",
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
    </>
  );
};

export default SharesTable;
