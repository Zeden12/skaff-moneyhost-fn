import React from "react";

export interface Report {
  id: string;
  type: string;
  title: string;
  description: string;
  dateCreated: string;
  status: "pending" | "completed" | "failed";
  downloadUrl?: string;
}

type Props = {
  reports: Report[];
  onDownload: (report: Report) => void;
  onDelete: (reportId: string) => void;
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "#10b981";
    case "pending":
      return "#f59e0b";
    case "failed":
      return "#ef4444";
    default:
      return "#94a3b8";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "completed":
      return "Completed";
    case "pending":
      return "Processing";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};

const ReportsTable: React.FC<Props> = ({ reports, onDownload, onDelete }) => {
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
              Type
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
              Title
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
              Description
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
              Date Created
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
              Status
            </th>
            <th
              style={{
                textAlign: "center",
                padding: "16px",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
                minWidth: "220px"
              }}
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {reports.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                style={{
                  textAlign: "center",
                  padding: "40px 16px",
                  color: "#94a3b8",
                  fontSize: 16,
                }}
              >
                No reports found.
              </td>
            </tr>
          ) : (
            reports.map((report) => (
              <tr
                key={report.id}
                style={{
                  borderTop: "1px solid #334155",
                  transition: "background 0.2s",
                }}
              >
                <td style={{ padding: "16px" }}>{report.type}</td>
                <td style={{ padding: "16px" }}>{report.title}</td>
                <td style={{ padding: "16px" }}>{report.description}</td>
                <td style={{ padding: "16px" }}>{report.dateCreated}</td>
                <td style={{ padding: "16px" }}>
                  <span
                    style={{
                      color: getStatusColor(report.status),
                      fontWeight: 600,
                    }}
                  >
                    {getStatusText(report.status)}
                  </span>
                </td>
                <td style={{ padding: "16px" }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    gap: '8px',
                    flexWrap: 'nowrap' // Prevent wrapping to new line
                  }}>
                    {report.downloadUrl && (
                      <button
                        onClick={() => onDownload(report)}
                        style={{
                          padding: "6px 12px",
                          minWidth: "80px",
                          background: "#3b82f6",
                          color: "#fff",
                          border: "none",
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer",
                          transition: "background 0.2s",
                          whiteSpace: 'nowrap',
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.background = "#2563eb")
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.background = "#3b82f6")
                        }
                      >
                        Download
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(report.id)}
                      style={{
                        padding: "6px 12px",
                        minWidth: "80px",
                        background: "#ef4444",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "background 0.2s",
                        whiteSpace: 'nowrap',
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.background = "#dc2626")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.background = "#ef4444")
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsTable;
