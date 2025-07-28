import React from "react";
import { DeleteConfirmationOtpModal } from "../admin-common/OtpModal";

type Company = {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  balance: number;
  availableShares?: number;
};

type CompanyTableProps = {
  companies: Company[];
  onViewProfile: (company: Company) => void;
  onEnable: (company: Company) => void;
  onDisable: (company: Company) => void;
  onDelete: (company: Company) => void;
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

const CompanyTable: React.FC<CompanyTableProps> = ({
  companies,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const isMobile = useIsMobile();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [companyToDelete, setCompanyToDelete] = React.useState<Company | null>(
    null
  );

  const content = isMobile ? (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {companies.map((company) => (
        <div
          key={company.id}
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
            {company.name}
          </div>
          <div style={{ color: "#60a5fa", fontSize: 15 }}>{company.email}</div>
          <div
            style={{
              color: statusColors[company.status],
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
          </div>
          <div style={{ color: "#fff", fontSize: 15 }}>
            Available Shares:{" "}
            <span style={{ color: "#a78bfa" }}>
              {company.availableShares?.toLocaleString()}
            </span>
          </div>
          <div style={{ color: "#fff", fontSize: 15 }}>
            Total Shares:{" "}
            <span style={{ color: "#a78bfa" }}>
              {company.shares.toLocaleString()}
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              style={{
                ...buttonBase,
                background: "#3b82f6",
                color: "#fff",
              }}
              onClick={() => onViewProfile(company)}
            >
              View
            </button>
            {company.status === "disabled" ? (
              <button
                style={{
                  ...buttonBase,
                  background: "#10b981",
                  color: "#fff",
                }}
                onClick={() => onEnable(company)}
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
                onClick={() => onDisable(company)}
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
                setCompanyToDelete(company);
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
            <th style={{ textAlign: "left", padding: 12 }}>Name</th>
            <th style={{ textAlign: "left", padding: 12 }}>Email</th>
            <th style={{ textAlign: "right", padding: 12 }}>
              Available Shares
            </th>
            <th style={{ textAlign: "right", padding: 12 }}>Total Shares</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr
              key={company.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>{company.name}</td>
              <td style={{ padding: 12 }}>{company.email}</td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {company.availableShares?.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {company.shares?.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <div
                  style={{ display: "flex", gap: 8, justifyContent: "center" }}
                >
                  <button
                    style={{
                      ...buttonBase,
                      background: "#2563eb",
                      color: "#fff",
                    }}
                    onClick={() => onViewProfile(company)}
                  >
                    View Profile
                  </button>
                  {company.status === "disabled" ? (
                    <button
                      style={{
                        ...buttonBase,
                        background: "#10b981",
                        color: "#fff",
                      }}
                      onClick={() => onEnable(company)}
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
                      onClick={() => onDisable(company)}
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
                      setCompanyToDelete(company);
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
      {showDeleteModal && companyToDelete && (
        <DeleteConfirmationOtpModal
          entityName={`company ${companyToDelete.name}`}
          onConfirm={() => {
            onDelete(companyToDelete);
            setShowDeleteModal(false);
            setCompanyToDelete(null);
          }}
          onClose={() => {
            setShowDeleteModal(false);
            setCompanyToDelete(null);
          }}
        />
      )}
    </>
  );
};

export default CompanyTable;
