import React, { useState } from "react";
import { useResponsive } from "../../hooks/useResponsive";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getPendingCompanySavingsWithdrawals,
  formatCompanySavingsCurrency,
  formatWithdrawalStatus,
  getWithdrawalStatusColor,
  AdminCompanySavingsWithdrawal,
} from "../../api/admin/company-savings";
import CompanySavingsApprovalModal from "../admin-common/CompanySavingsApprovalModal";

type PendingCompanySavingsPanelProps = {
  title: string;
};

const PendingCompanySavingsPanel: React.FC<PendingCompanySavingsPanelProps> = ({ title }) => {
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<AdminCompanySavingsWithdrawal | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const { isMobile, isTablet } = useResponsive();
  const queryClient = useQueryClient();
  
  // Fetch pending company savings withdrawals for admin
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-pending-company-savings-withdrawals"],
    queryFn: () => getPendingCompanySavingsWithdrawals(1, 10),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const safeList: AdminCompanySavingsWithdrawal[] = Array.isArray(data) ? data : [];

  const padding = isMobile ? 8 : isTablet ? 12 : 16;
  const headerFontSize = isMobile ? 12 : isTablet ? 14 : 16;
  const headerMargin = isMobile ? 8 : isTablet ? 10 : 12;
  const cardGap = isMobile ? 6 : isTablet ? 8 : 10;
  const cardPadding = isMobile ? 8 : isTablet ? 10 : 12;
  const cardFontSize = isMobile ? 11 : isTablet ? 12 : 13;

  const handleViewWithdrawal = (withdrawal: AdminCompanySavingsWithdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setShowApprovalModal(true);
  };

  const handleApprove = (withdrawalId: string) => {
    console.log("Company savings withdrawal approved:", withdrawalId);
    queryClient.invalidateQueries({ queryKey: ["admin-pending-company-savings-withdrawals"] });
    setShowApprovalModal(false);
    setSelectedWithdrawal(null);
  };

  const handleReject = (withdrawalId: string) => {
    console.log("Company savings withdrawal rejected:", withdrawalId);
    queryClient.invalidateQueries({ queryKey: ["admin-pending-company-savings-withdrawals"] });
    setShowApprovalModal(false);
    setSelectedWithdrawal(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const colorMap = {
      yellow: '#f59e0b',
      blue: '#3b82f6',
      green: '#10b981',
      red: '#ef4444',
      gray: '#6b7280',
    };
    const color = getWithdrawalStatusColor(status);
    return colorMap[color as keyof typeof colorMap] || colorMap.gray;
  };

  return (
    <>
      <div
        style={{
          background: "var(--surface-3, #1e293b)",
          borderRadius: 8,
          padding,
          border: "1px solid #334155",
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: headerMargin,
          }}
        >
          <h3
            style={{
              fontSize: headerFontSize,
              fontWeight: 700,
              color: "#fff",
              margin: 0,
            }}
          >
            {title}
          </h3>
          {safeList.length > 0 && (
            <span
              style={{
                background: "#f59e0b",
                color: "#000",
                fontSize: 10,
                fontWeight: 600,
                padding: "2px 6px",
                borderRadius: 12,
                minWidth: 16,
                textAlign: "center",
              }}
            >
              {safeList.length}
            </span>
          )}
        </div>

        {isLoading ? (
          <div style={{ color: "#94a3b8", textAlign: "center" }}>
            Loading pending company withdrawals...
          </div>
        ) : isError ? (
          <div style={{ color: "#ef4444" }}>{String(error)}</div>
        ) : safeList.length === 0 ? (
          <div
            style={{
              color: "#94a3b8",
              textAlign: "center",
              padding: isMobile ? "10px 0" : "20px 0",
            }}
          >
            No pending company withdrawals
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: cardGap }}
          >
            {safeList.slice(0, 5).map((withdrawal) => (
              <div
                key={withdrawal._id}
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: cardPadding,
                  border: "1px solid #334155",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "#2d3748")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = "#23263a")
                }
                onClick={() => handleViewWithdrawal(withdrawal)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 8,
                  }}
                >
                  <div>
                    {/* Company Badge */}
                    <div style={{ marginBottom: 6 }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "2px 6px",
                          borderRadius: 4,
                          fontSize: 10,
                          fontWeight: 600,
                          background: "#7c3aed",
                          color: "#fff",
                        }}
                      >
                        COMPANY
                      </span>
                    </div>

                    {/* Company Name */}
                    <div
                      style={{
                        fontSize: cardFontSize,
                        fontWeight: 600,
                        color: "#fff",
                        marginBottom: 4,
                      }}
                    >
                      {withdrawal.companyId.name}
                    </div>

                    {/* Company Email */}
                    <div
                      style={{
                        fontSize: cardFontSize - 1,
                        color: "#94a3b8",
                        marginBottom: 6,
                      }}
                    >
                      {withdrawal.companyId.email}
                    </div>

                    {/* Description */}
                    {withdrawal.description && (
                      <div
                        style={{
                          fontSize: cardFontSize - 1,
                          color: "#cbd5e1",
                          marginBottom: 6,
                          lineHeight: 1.3,
                        }}
                      >
                        {withdrawal.description.length > 60
                          ? `${withdrawal.description.substring(0, 60)}...`
                          : withdrawal.description}
                      </div>
                    )}
                  </div>

                  {/* Status Badge */}
                  <span
                    style={{
                      display: "inline-block",
                      padding: "2px 6px",
                      borderRadius: 4,
                      fontSize: 9,
                      fontWeight: 600,
                      background: getStatusColor(withdrawal.status),
                      color: "#fff",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {formatWithdrawalStatus(withdrawal.status)}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {/* Amount */}
                  <div
                    style={{
                      fontSize: cardFontSize + 1,
                      fontWeight: 700,
                      color: "#10b981",
                    }}
                  >
                    {formatCompanySavingsCurrency(withdrawal.amount)}
                  </div>

                  {/* Date */}
                  <div
                    style={{
                      fontSize: cardFontSize - 1,
                      color: "#94a3b8",
                    }}
                  >
                    {formatDate(withdrawal.createdAt)}
                  </div>
                </div>
              </div>
            ))}

            {/* View All Link */}
            {safeList.length > 5 && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: 8,
                }}
              >
                <button
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#3b82f6",
                    fontSize: cardFontSize - 1,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                  onClick={() => {
                    // TODO: Navigate to full company withdrawals page
                    console.log("View all company withdrawals");
                  }}
                >
                  View all {safeList.length} requests
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Company Savings Approval Modal */}
      {showApprovalModal && selectedWithdrawal && (
        <CompanySavingsApprovalModal
          withdrawal={selectedWithdrawal}
          onApprove={handleApprove}
          onReject={handleReject}
          onClose={() => {
            setShowApprovalModal(false);
            setSelectedWithdrawal(null);
          }}
        />
      )}
    </>
  );
};

export default PendingCompanySavingsPanel;