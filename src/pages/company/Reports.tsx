import React, { useState, useMemo } from "react";
import Sidebar from "../../components/company-common/Sidebar";
import Header from "../../components/company-common/Header";
import ReportsTable, {
  Report,
} from "../../components/company-reports/ReportsTable";

const mockReports: Report[] = [
  {
    id: "RPT#001",
    type: "Daily Report",
    title: "Daily Activity Summary - June 25, 2025",
    description:
      "Daily activity summary including all company transactions, deposits, and withdrawals processed today.",
    dateCreated: "2025-06-25",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "RPT#002",
    type: "Weekly Report",
    title: "Weekly Summary - June 19-25, 2025",
    description:
      "Weekly summary report covering the past 7 days of company activities and transactions.",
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

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Reports: React.FC = () => {
  const [reports] = useState<Report[]>(mockReports);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      if (filter === "all") return true;
      return report.status === filter;
    });
  }, [reports, filter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredReports.length / pageSize) || 1;
  const paginatedReports = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredReports.slice(start, start + pageSize);
  }, [filteredReports, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filter, pageSize]);

  const handleDownload = (report: Report) => {
    if (report.downloadUrl) {
      alert(`Downloading report: ${report.title}`);
    }
  };

  const handleDelete = (reportId: string) => {
    if (window.confirm("Are you sure you want to delete this report?")) {
      // In a real app, this would update the state
      alert(`Report ${reportId} deleted`);
    }
  };

  // Pagination controls
  const pagination = (
    <div
      className="admin-pagination"
      style={{
        display: "flex",
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
        margin: "20px 0",
      }}
    >
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === 1 ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: page === i + 1 ? "#2563eb" : "#334155",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === totalPages ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === totalPages ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Next
      </button>
      <select
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          marginLeft: 16,
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 14,
        }}
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size} / page
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#181c2f" }}>
        <Header />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 32,
            }}
          >
            <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
              Company Reports
            </h1>
            <button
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
              onClick={() => alert("Generate new report (not implemented)")}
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
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 12 }}>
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
          <ReportsTable
            reports={paginatedReports}
            onDownload={handleDownload}
            onDelete={handleDelete}
          />
          {pagination}
        </div>
      </div>
    </div>
  );
};

export default Reports;
