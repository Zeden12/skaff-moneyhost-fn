import React from "react";

type Share = {
  id: string;
  name: string;
  pricePerShare: number;
  interestRate: number;
  totalShares: number;
  availableShares: number;
  investors: number;
  createdAt: string;
};

type SharesTableProps = {
  shares: Share[];
  onView: (share: Share) => void;
  onDelete: (share: Share) => void;
};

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

const SharesTable: React.FC<SharesTableProps> = ({
  shares,
  onView,
  onDelete,
}) => {
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 700, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 10, fontSize: 13 }}>
              Share Name
            </th>
            <th style={{ textAlign: "left", padding: 12 }}>Price Per Share</th>
            <th style={{ textAlign: "left", padding: 12 }}>Interest Rate</th>
            <th style={{ textAlign: "left", padding: 12 }}>Total Shares</th>
            <th style={{ textAlign: "left", padding: 12 }}>Available Shares</th>
            <th style={{ textAlign: "left", padding: 12 }}>Investors</th>
            <th style={{ textAlign: "left", padding: 12 }}>Created At</th>
            <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shares.map((share) => (
            <tr
              key={share.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 10, fontSize: 13 }}>{share.name}</td>
              <td style={{ padding: 12 }}>
                RWF {share.pricePerShare.toLocaleString()}
              </td>
              <td style={{ padding: 12 }}>
                {(share.interestRate * 100).toFixed(0)}%
              </td>
              <td style={{ padding: 12 }}>{share.totalShares}</td>
              <td style={{ padding: 12 }}>{share.availableShares}</td>
              <td style={{ padding: 12 }}>{share.investors}</td>
              <td style={{ padding: 12 }}>
                {new Date(share.createdAt).toLocaleDateString()}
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
                    onClick={() => onView(share)}
                  >
                    View
                  </button>
                  <button
                    style={{
                      ...buttonBase,
                      background: "#334155",
                      color: "#fff",
                    }}
                    onClick={() => onDelete(share)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {shares.length === 0 && (
            <tr>
              <td
                colSpan={8}
                style={{ textAlign: "center", color: "#cbd5e1", padding: 24 }}
              >
                No shares found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SharesTable;
