import React, { useState, useMemo } from "react";
import LogTable from "../../components/admin-logs/LogTable";
import LogFilters from "../../components/admin-logs/LogFilters";

const mockLogs = [
  {
    id: "1",
    actionType: "User Approved",
    timestamp: "2024-06-15T10:23:00Z",
    performedBy: "admin1@example.com",
    performedByRole: "ADMIN",
    target: "john@example.com",
    targetRole: "USER",
    message: "User John Doe approved.",
  },
  {
    id: "2",
    actionType: "Share Created",
    timestamp: "2024-06-15T09:10:00Z",
    performedBy: "admin2@example.com",
    performedByRole: "ADMIN",
    target: "Company A",
    targetRole: "COMPANY",
    message: "Share for Company A created.",
  },
  {
    id: "3",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-14T16:45:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "alice@example.com",
    targetRole: "USER",
    message: "Agent served withdrawal of $500 for Alice Smith.",
  },
  {
    id: "4",
    actionType: "User Disabled",
    timestamp: "2024-06-13T14:30:00Z",
    performedBy: "admin2@example.com",
    performedByRole: "ADMIN",
    target: "bob@example.com",
    targetRole: "USER",
    message: "User Bob Brown disabled.",
  },
  {
    id: "5",
    actionType: "Interest Paid",
    timestamp: "2024-06-12T11:00:00Z",
    performedBy: "admin1@example.com",
    performedByRole: "ADMIN",
    target: "All Users",
    targetRole: "USER",
    message: "Interest paid to all users.",
  },
  {
    id: "6",
    actionType: "Deposit",
    timestamp: "2024-06-12T10:00:00Z",
    performedBy: "agent2@branch.com",
    performedByRole: "AGENT",
    target: "Company B",
    targetRole: "COMPANY",
    message: "Agent deposited $2000 to Company B.",
  },
  {
    id: "7",
    actionType: "Investment",
    timestamp: "2024-06-11T15:00:00Z",
    performedBy: "john@example.com",
    performedByRole: "USER",
    target: "Company A",
    targetRole: "COMPANY",
    message: "John Doe invested $1000 in Company A.",
  },
  {
    id: "8",
    actionType: "Share Issued",
    timestamp: "2024-06-10T12:00:00Z",
    performedBy: "companyA@company.com",
    performedByRole: "COMPANY",
    target: "john@example.com",
    targetRole: "USER",
    message: "Company A issued 100 shares to John Doe.",
  },
  {
    id: "9",
    actionType: "Profile Updated",
    timestamp: "2024-06-09T09:00:00Z",
    performedBy: "alice@example.com",
    performedByRole: "USER",
    target: "alice@example.com",
    targetRole: "USER",
    message: "Alice Smith updated her profile.",
  },
  {
    id: "10",
    actionType: "Agent Created",
    timestamp: "2024-06-08T08:00:00Z",
    performedBy: "admin1@example.com",
    performedByRole: "ADMIN",
    target: "agent2@branch.com",
    targetRole: "AGENT",
    message: "Agent 2 created for Branch B.",
  },
];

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
  const [logs] = useState(mockLogs);
  const [filters, setFilters] = useState({
    actionType: "",
    performedByRole: "",
    performedBy: "",
    targetRole: "",
    target: "",
    date: "",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showLogDetails, setShowLogDetails] = useState(false);

  // Filtering logic
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const actionTypeMatch = filters.actionType
        ? log.actionType === filters.actionType
        : true;
      const performedByRoleMatch = filters.performedByRole
        ? log.performedByRole === filters.performedByRole
        : true;
      const performedByMatch = filters.performedBy
        ? log.performedBy
            ?.toLowerCase()
            .includes(filters.performedBy.toLowerCase())
        : true;
      const targetRoleMatch = filters.targetRole
        ? log.targetRole === filters.targetRole
        : true;
      const targetMatch = filters.target
        ? log.target?.toLowerCase().includes(filters.target.toLowerCase())
        : true;
      const dateMatch = filters.date
        ? log.timestamp.startsWith(filters.date)
        : true;
      return (
        actionTypeMatch &&
        performedByRoleMatch &&
        performedByMatch &&
        targetRoleMatch &&
        targetMatch &&
        dateMatch
      );
    });
  }, [logs, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredLogs.length / pageSize) || 1;
  const paginatedLogs = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredLogs.slice(start, start + pageSize);
  }, [filteredLogs, page, pageSize]);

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
    </div>
  );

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
        {paginatedLogs.length === 0 ? (
          <div
            style={{
              color: "#94a3b8",
              textAlign: "center",
              padding: 32,
              fontSize: 18,
            }}
          >
            No logs found.
          </div>
        ) : (
          <LogTable logs={paginatedLogs} onViewDetails={handleViewDetails} />
        )}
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
              <b>Performed By:</b> {selectedLog.performedBy}{" "}
              <span style={{ color: "#94a3b8" }}>
                ({selectedLog.performedByRole})
              </span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Target:</b> {selectedLog.target}{" "}
              <span style={{ color: "#94a3b8" }}>
                ({selectedLog.targetRole})
              </span>
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Message:</b> {selectedLog.message}
            </div>
            <div style={{ marginBottom: 10 }}>
              <b>Log ID:</b> {selectedLog.id}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logs;
