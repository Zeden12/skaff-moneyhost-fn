import React, { useState } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import ReportsModal from "../../components/agent-dashboard/ReportsModal";

interface Report {
  id: string;
  type: string;
  title: string;
  description: string;
  dateCreated: string;
  status: "pending" | "completed" | "failed";
  downloadUrl?: string;
}

const mockReports: Report[] = [
  {
    id: "RPT#001",
    type: "Daily Report",
    title: "Daily Activity Summary - June 25, 2025",
    description:
      "Daily activity summary including all transactions, deposits, and withdrawals processed today.",
    dateCreated: "2025-06-25",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "RPT#002",
    type: "Weekly Report",
    title: "Weekly Summary - June 19-25, 2025",
    description:
      "Weekly summary report covering the past 7 days of agent activities and transactions.",
    dateCreated: "2025-06-25",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "RPT#003",
    type: "Incident Report",
    title: "Transaction Dispute - User ID USR#1015",
    description:
      "Incident report for documenting issues, disputes, or unusual activities encountered.",
    dateCreated: "2025-06-24",
    status: "pending",
  },
  {
    id: "RPT#004",
    type: "Monthly Report",
    title: "Monthly Performance - June 2025",
    description:
      "Monthly comprehensive report with detailed statistics and performance metrics.",
    dateCreated: "2025-06-01",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "RPT#005",
    type: "Custom Report",
    title: "Special Investigation Report",
    description:
      "Custom report template for specific requirements or special circumstances.",
    dateCreated: "2025-06-23",
    status: "failed",
  },
];

const Reports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const filteredReports = reports.filter((report) => {
    if (filter === "all") return true;
    return report.status === filter;
  });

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

  const handleDownload = (report: Report) => {
    if (report.downloadUrl) {
      alert(`Downloading report: ${report.title}`);
      // In a real app, this would trigger the actual download
    }
  };

  const handleDelete = (reportId: string) => {
    if (confirm("Are you sure you want to delete this report?")) {
      setReports(reports.filter((r) => r.id !== reportId));
    }
  };

  return (
    <>
      <ReportsModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          width: "100vw",
          background: "#0f172a",
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
          }}
        >
          <Header />
          <div style={{ padding: 32, width: "100%", boxSizing: "border-box" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto" }}>
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 32,
                }}
              >
                <h2
                  style={{
                    color: "#fff",
                    fontSize: 32,
                    fontWeight: 700,
                  }}
                >
                  Reports
                </h2>
                <button
                  onClick={() => setModalOpen(true)}
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px 24px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  Generate New Report
                </button>
              </div>

              {/* Filters */}
              <div
                style={{
                  background: "#181c2f",
                  borderRadius: 12,
                  padding: 20,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 12 }}
                >
                  Filter by Status
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {["all", "completed", "pending", "failed"].map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilter(status)}
                      style={{
                        background: filter === status ? "#6366f1" : "#334155",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        padding: "8px 16px",
                        fontWeight: 600,
                        fontSize: 13,
                        cursor: "pointer",
                        textTransform: "capitalize",
                      }}
                    >
                      {status === "all" ? "All Reports" : status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reports List */}
              <div
                style={{
                  background: "#181c2f",
                  borderRadius: 12,
                  padding: 24,
                }}
              >
                {filteredReports.length === 0 ? (
                  <div
                    style={{
                      color: "#94a3b8",
                      textAlign: "center",
                      padding: 48,
                      fontSize: 16,
                    }}
                  >
                    No reports found.
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {filteredReports.map((report) => (
                      <div
                        key={report.id}
                        style={{
                          background: "#22396a",
                          borderRadius: 8,
                          padding: 20,
                          border: "1px solid #334155",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            marginBottom: 12,
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                marginBottom: 8,
                              }}
                            >
                              <h3
                                style={{
                                  color: "#fff",
                                  fontSize: 18,
                                  fontWeight: 600,
                                  margin: 0,
                                }}
                              >
                                {report.title}
                              </h3>
                              <span
                                style={{
                                  background: getStatusColor(report.status),
                                  color: "#fff",
                                  padding: "4px 8px",
                                  borderRadius: 4,
                                  fontSize: 11,
                                  fontWeight: 600,
                                  textTransform: "uppercase",
                                }}
                              >
                                {getStatusText(report.status)}
                              </span>
                            </div>
                            <div
                              style={{
                                color: "#94a3b8",
                                fontSize: 13,
                                marginBottom: 8,
                              }}
                            >
                              {report.type} • {report.id} • Created:{" "}
                              {report.dateCreated}
                            </div>
                            <div
                              style={{
                                color: "#cbd5e1",
                                fontSize: 14,
                                lineHeight: 1.5,
                              }}
                            >
                              {report.description}
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: 8,
                              marginLeft: 16,
                            }}
                          >
                            {report.downloadUrl && (
                              <button
                                onClick={() => handleDownload(report)}
                                style={{
                                  background: "#10b981",
                                  color: "#fff",
                                  border: "none",
                                  borderRadius: 6,
                                  padding: "8px 12px",
                                  fontWeight: 600,
                                  fontSize: 12,
                                  cursor: "pointer",
                                }}
                              >
                                Download
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(report.id)}
                              style={{
                                background: "#ef4444",
                                color: "#fff",
                                border: "none",
                                borderRadius: 6,
                                padding: "8px 12px",
                                fontWeight: 600,
                                fontSize: 12,
                                cursor: "pointer",
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Reports;
