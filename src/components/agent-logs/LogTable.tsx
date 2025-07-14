import React from "react";

type LogRow = {
  id: string;
  actionType: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  target: string;
  targetRole: string;
  message: string;
};

type Props = {
  data: LogRow[];
  onViewDetails?: (log: LogRow) => void;
};

const LogTable: React.FC<Props> = ({ data, onViewDetails }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getActionTypeColor = (actionType: string) => {
    switch (actionType) {
      case "Withdrawal Served":
        return "#10b981";
      case "Deposit":
        return "#3b82f6";
      case "Profile Updated":
        return "#f59e0b";
      default:
        return "#94a3b8";
    }
  };

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#1e293b",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#23263a" }}>
            <th
              style={{
                textAlign: "left",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Action
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Timestamp
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Performed By
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Target
            </th>
            <th
              style={{
                textAlign: "center",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{
                  textAlign: "center",
                  padding: "40px 16px",
                  color: "#94a3b8",
                  fontSize: 16,
                }}
              >
                No logs found.
              </td>
            </tr>
          ) : (
            data.map((log) => (
              <tr
                key={log.id}
                style={{
                  borderTop: "1px solid #334155",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "#23263a";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <td style={{ padding: "16px" }}>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 4 }}
                  >
                    <span
                      style={{
                        color: getActionTypeColor(log.actionType),
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      {log.actionType}
                    </span>
                    <span
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        lineHeight: 1.4,
                      }}
                    >
                      {log.message}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "16px", color: "#cbd5e1", fontSize: 14 }}>
                  {formatDate(log.timestamp)}
                </td>
                <td style={{ padding: "16px" }}>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <span style={{ color: "#fff", fontSize: 14 }}>
                      {log.performedBy}
                    </span>
                    <span
                      style={{
                        color: "#60a5fa",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      {log.performedByRole}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "16px" }}>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <span style={{ color: "#fff", fontSize: 14 }}>
                      {log.target}
                    </span>
                    <span
                      style={{
                        color: "#a78bfa",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      {log.targetRole}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "16px", textAlign: "center" }}>
                  {onViewDetails && (
                    <button
                      onClick={() => onViewDetails(log)}
                      style={{
                        padding: "6px 12px",
                        background: "#3b82f6",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "background 0.2s",
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = "#2563eb";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = "#3b82f6";
                      }}
                    >
                      View Details
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LogTable;
