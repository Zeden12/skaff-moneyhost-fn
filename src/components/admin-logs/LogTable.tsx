import React from "react";

type Log = {
  id: string;
  actionType: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  target: string;
  targetRole: string;
  message: string;
};

type LogTableProps = {
  logs: Log[];
  onViewDetails: (log: Log) => void;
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

const roleColors: Record<string, string> = {
  ADMIN: "#3b82f6",
  USER: "#10b981",
  AGENT: "#f59e0b",
  COMPANY: "#a78bfa",
};

const LogTable: React.FC<LogTableProps> = ({ logs, onViewDetails }) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {logs.map((log) => (
          <div
            key={log.id}
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 18,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              border: "1px solid #334155",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ fontWeight: 600, color: "#fff", fontSize: 16 }}>
              {log.actionType}
            </div>
            <div style={{ color: "#94a3b8", fontSize: 14 }}>
              {new Date(log.timestamp).toLocaleString()}
            </div>
            <div
              style={{
                color: roleColors[log.performedByRole] || "#fff",
                fontWeight: 600,
                fontSize: 15,
              }}
            >
              By: {log.performedBy}{" "}
              <span style={{ fontWeight: 400, color: "#94a3b8" }}>
                ({log.performedByRole})
              </span>
            </div>
            <div
              style={{
                color: roleColors[log.targetRole] || "#fff",
                fontWeight: 600,
                fontSize: 15,
              }}
            >
              Target: {log.target}{" "}
              <span style={{ fontWeight: 400, color: "#94a3b8" }}>
                ({log.targetRole})
              </span>
            </div>
            <div style={{ color: "#fff", fontSize: 15 }}>{log.message}</div>
            <button
              style={{
                marginTop: 8,
                padding: "8px 0",
                background: "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                fontWeight: 600,
              }}
              onClick={() => onViewDetails(log)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    );
  }

  // Desktop/tablet: render as table
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{ minWidth: 600, width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>Action Type</th>
            <th style={{ textAlign: "left", padding: 12 }}>Timestamp</th>
            <th style={{ textAlign: "left", padding: 12 }}>Performed By</th>
            <th style={{ textAlign: "left", padding: 12 }}>Target</th>
            <th style={{ textAlign: "left", padding: 12 }}>Message</th>
            <th style={{ textAlign: "center", padding: 12 }}>Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr
              key={log.id}
              style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
            >
              <td style={{ padding: 12 }}>{log.actionType}</td>
              <td style={{ padding: 12 }}>
                {new Date(log.timestamp).toLocaleString()}
              </td>
              <td style={{ padding: 12 }}>
                <span
                  style={{
                    color: roleColors[log.performedByRole] || "#fff",
                    fontWeight: 600,
                  }}
                >
                  {log.performedBy}
                </span>
                <span style={{ color: "#94a3b8", fontWeight: 400 }}>
                  {" "}
                  ({log.performedByRole})
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <span
                  style={{
                    color: roleColors[log.targetRole] || "#fff",
                    fontWeight: 600,
                  }}
                >
                  {log.target}
                </span>
                <span style={{ color: "#94a3b8", fontWeight: 400 }}>
                  {" "}
                  ({log.targetRole})
                </span>
              </td>
              <td style={{ padding: 12 }}>{log.message}</td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <button
                  style={{
                    padding: "6px 12px",
                    background: "#3b82f6",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                  onClick={() => onViewDetails(log)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LogTable;
