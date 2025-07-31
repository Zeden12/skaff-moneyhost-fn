import React from "react";
import { DeleteConfirmationOtpModal } from "../admin-common/OtpModal";
import { useResponsive } from "../../hooks/useResponsive";

type Investment = {
  id: string;
  name: string;
  investor: string;
  value: number;
  status: "enabled" | "disabled";
  date: string;
  returns: number;
};

type InvestmentsTableProps = {
  investments: Investment[];
  onViewProfile: (investment: Investment) => void;
  onEnable: (investment: Investment) => void;
  onDisable: (investment: Investment) => void;
  onDelete: (investment: Investment) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

// Base button styles
const buttonBase = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s",
  marginRight: 8,
};

const InvestmentsTable: React.FC<InvestmentsTableProps> = ({
  investments,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const { isMobile } = useResponsive();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [investmentToDelete, setInvestmentToDelete] =
    React.useState<Investment | null>(null);

  if (isMobile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {investments.map((investment) => (
          <div
            key={investment.id}
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 12,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              border: "1px solid #334155",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ fontWeight: 600, color: "#fff", fontSize: 15 }}>
              {investment.name}
            </div>
            <div style={{ color: "#60a5fa", fontSize: 13 }}>
              Investor: {investment.investor}
            </div>
            <div style={{ color: "#a78bfa", fontSize: 13 }}>
              Value: ${investment.value.toLocaleString()}
            </div>
            <div
              style={{
                color: statusColors[investment.status],
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              {investment.status.charAt(0).toUpperCase() +
                investment.status.slice(1)}
            </div>
            <div style={{ color: "#fff", fontSize: 13 }}>
              Date: {investment.date}
            </div>
            <div style={{ color: "#fff", fontSize: 13 }}>
              Returns: ${investment.returns.toLocaleString()}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <button
                style={{
                  ...buttonBase,
                  fontSize: 11,
                  padding: "6px 10px",
                  background: "#3b82f6",
                  color: "#fff",
                }}
                onClick={() => onViewProfile(investment)}
              >
                View
              </button>
              {investment.status === "disabled" ? (
                <button
                  style={{
                    ...buttonBase,
                    fontSize: 11,
                    padding: "6px 10px",
                    background: "#10b981",
                    color: "#fff",
                  }}
                  onClick={() => onEnable(investment)}
                >
                  Enable
                </button>
              ) : (
                <button
                  style={{
                    ...buttonBase,
                    fontSize: 11,
                    padding: "6px 10px",
                    background: "#ef4444",
                    color: "#fff",
                  }}
                  onClick={() => onDisable(investment)}
                >
                  Disable
                </button>
              )}
              <button
                style={{
                  ...buttonBase,
                  fontSize: 11,
                  padding: "6px 10px",
                  background: "#334155",
                  color: "#fff",
                }}
                onClick={() => {
                  setInvestmentToDelete(investment);
                  setShowDeleteModal(true);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {/* OTP Delete Modal */}
        {showDeleteModal && investmentToDelete && (
          <DeleteConfirmationOtpModal
            entityName={`investment ${investmentToDelete.name}`}
            onConfirm={() => {
              onDelete(investmentToDelete);
              setShowDeleteModal(false);
              setInvestmentToDelete(null);
            }}
            onClose={() => {
              setShowDeleteModal(false);
              setInvestmentToDelete(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 900, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>Name</th>
            <th style={{ textAlign: "left", padding: 12 }}>Investor</th>
            <th style={{ textAlign: "right", padding: 12 }}>Value</th>
            <th style={{ textAlign: "left", padding: 12 }}>Status</th>
            <th style={{ textAlign: "left", padding: 12 }}>Date</th>
            <th style={{ textAlign: "right", padding: 12 }}>Returns</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {investments.map((investment) => (
            <tr
              key={investment.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>{investment.name}</td>
              <td style={{ padding: 12 }}>{investment.investor}</td>
              <td style={{ padding: 12, textAlign: "right" }}>
                ${investment.value.toLocaleString()}
              </td>
              <td style={{ padding: 12 }}>
                <span
                  style={{
                    color: statusColors[investment.status],
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                >
                  {investment.status}
                </span>
              </td>
              <td style={{ padding: 12 }}>{investment.date}</td>
              <td style={{ padding: 12, textAlign: "right" }}>
                ${investment.returns.toLocaleString()}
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
                    onClick={() => onViewProfile(investment)}
                  >
                    View
                  </button>
                  {investment.status === "disabled" ? (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#10b981",
                        color: "#fff",
                      }}
                      onClick={() => onEnable(investment)}
                    >
                      Enable
                    </button>
                  ) : (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#ef4444",
                        color: "#fff",
                      }}
                      onClick={() => onDisable(investment)}
                    >
                      Disable
                    </button>
                  )}
                  <button
                    style={{
                      ...buttonBase,
                      background: "#334155",
                      color: "#fff",
                    }}
                    onClick={() => {
                      setInvestmentToDelete(investment);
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
};

export default InvestmentsTable;
