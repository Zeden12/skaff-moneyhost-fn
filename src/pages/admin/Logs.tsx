import React, { useState, useMemo } from "react";
import LogTable from "../../components/admin-logs/LogTable";
import LogFilters from "../../components/admin-logs/LogFilters";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];
const ROLE_OPTIONS = ["", "ADMIN", "USER", "AGENT", "COMPANY"];
const ACTION_TYPE_OPTIONS = [
  "",
  "User Approved",
  "User Disabled",
  "Share Created",
  "Share Issued",
  "Withdrawal Served",
  "Deposit",
  "Investment",
  "Interest Paid",
  "Profile Updated",
  "Agent Created",
];

const Logs: React.FC = () => {
  const [filters, setFilters] = useState({
    actionType: "",
    performedByRole: "",
    performedBy: "",
    targetRole: "",
    target: "",
    date: "",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[2]);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [showLogDetails, setShowLogDetails] = useState(false);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  const handleViewDetails = (log: any) => {
    setSelectedLog(log);
    setShowLogDetails(true);
  };
  const handleCloseModal = () => {
    setShowLogDetails(false);
    setSelectedLog(null);
  };

  // Page size selector
  const pageSizeSelector = (
    <div
      className="admin-page-size-row"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "8px 0 16px 0",
        justifyContent: "flex-end",
      }}
    >
      <label
        className="admin-page-size-label"
        htmlFor="page-size"
        style={{ color: "#94a3b8", fontSize: 15, marginLeft: 8 }}
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          padding: "8px 12px",
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 15,
          marginLeft: 8,
          minWidth: 80,
        }}
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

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
      {Array.from({ length: 4 }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: page === i + 1 ? "#3b82f6" : "#23263a",
            color: page === i + 1 ? "#fff" : "#94a3b8",
            fontWeight: page === i + 1 ? 700 : 500,
            cursor: "pointer",
            margin: "0 2px",
          }}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(4, p + 1))}
        disabled={page === 4}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === 4 ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === 4 ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      style={{
        padding: 16,
        background: "#181c2f",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        System Logs
      </h1>
      <div
        className="admin-user-filters"
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 8,
          flexWrap: "wrap",
          flexDirection: "row",
          alignItems: "flex-end",
        }}
      >
        <LogFilters
          onFilter={setFilters}
          actionTypeOptions={ACTION_TYPE_OPTIONS}
          roleOptions={ROLE_OPTIONS}
        />
      </div>
      {pageSizeSelector}
      <div
        className="admin-user-table-scroll"
        style={{ width: "100%", overflowX: "auto" }}
      >
        <LogTable
          page={page}
          limit={pageSize}
          actionType={filters.actionType || "User Login"}
          performedByRole={filters.performedByRole || "USER"}
          onViewDetails={handleViewDetails}
        />
      </div>
      {pagination}
      {showLogDetails && selectedLog && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 32,
              minWidth: 340,
              color: "#fff",
              maxWidth: 480,
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              position: "relative",
            }}
          >
            <button
              onClick={handleCloseModal}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 22,
                cursor: "pointer",
              }}
            >
              &times;
            </button>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
              Log Details
            </h2>
            <div style={{ marginBottom: 10 }}>
              <b>Action Type:</b> {selectedLog.actionType}
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Timestamp:</b>{" "}
              {new Date(selectedLog.timestamp).toLocaleString()}
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Performed By:</b> {selectedLog.performedBy?.email}{" "}
              <span style={{ color: "#94a3b8" }}>
                ({selectedLog.performedBy?.role})
              </span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Target:</b> {selectedLog.target?.email}{" "}
              <span style={{ color: "#94a3b8" }}>
                ({selectedLog.target?.role})
              </span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Message:</b> {selectedLog.message}
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Log ID:</b> {selectedLog._id}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logs;
