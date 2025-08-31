import React, { useState, useMemo } from "react";
import type { Log } from "../../types/Log";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import LogTable from "../../components/agent-logs/LogTable";
import LogFilters from "../../components/agent-logs/LogFilters";

interface LogDetailsModalProps {
  open: boolean;
  onClose: () => void;
  log: Log | null;
}

const LogDetailsModal: React.FC<LogDetailsModalProps> = ({
  open,
  onClose,
  log,
}) => {
  if (!open || !log) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 16,
          padding: 32,
          minWidth: 340,
          color: "#fff",
          maxWidth: 400,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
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
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 18 }}>
          Log Details
        </h2>
        <div style={{ marginBottom: 10 }}>
          <b>Action:</b> {log.actionType}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Timestamp:</b> {new Date(log.timestamp).toLocaleString()}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Performed By:</b> {log.performedBy}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Performed By Role:</b> {log.performedByRole}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Target:</b> {log.target}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Target Role:</b> {log.targetRole}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Message:</b> {log.message}
        </div>
      </div>
    </div>
  );
};

const mockLogs = [
  {
    id: "1",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-15T16:45:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "alice@example.com",
    targetRole: "USER",
    message: "Agent served withdrawal of 500,000 Rwf for Alice Smith.",
  },
  {
    id: "2",
    actionType: "Deposit",
    timestamp: "2024-06-15T14:30:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "Company A",
    targetRole: "COMPANY",
    message: "Agent deposited 300,000 Rwf to Company A.",
  },
  {
    id: "3",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-15T12:15:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "bob@example.com",
    targetRole: "USER",
    message: "Agent served withdrawal of 250,000 Rwf for Bob Brown.",
  },
  {
    id: "4",
    actionType: "Deposit",
    timestamp: "2024-06-14T16:20:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "Company B",
    targetRole: "COMPANY",
    message: "Agent deposited 150,000 Rwf to Company B.",
  },
  {
    id: "5",
    actionType: "Appeals",
    timestamp: "2024-06-14T10:00:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "agent1@branch.com",
    targetRole: "AGENT",
    message: "Agent made an appeal regarding a disputed withdrawal.",
  },
  {
    id: "6",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-13T15:45:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "maria@example.com",
    targetRole: "USER",
    message: "Agent served withdrawal of 750,000 Rwf for Maria Garcia.",
  },
  {
    id: "7",
    actionType: "Deposit",
    timestamp: "2024-06-13T11:30:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "Company C",
    targetRole: "COMPANY",
    message: "Agent deposited 400,000 Rwf to Company C.",
  },
  {
    id: "8",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-12T17:20:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "david@example.com",
    targetRole: "USER",
    message: "Agent served withdrawal of 180,000 Rwf for David Kim.",
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];
const ACTION_TYPE_OPTIONS = ["", "Withdrawal Served", "Deposit", "Appeals"];

const Logs: React.FC = () => {
  const [logs] = useState(mockLogs);
  const [filters, setFilters] = useState({
    actionType: "",
    performedBy: "",
    target: "",
    date: "",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [showLogDetails, setShowLogDetails] = useState(false);

  // Filtering logic
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const actionTypeMatch = filters.actionType
        ? log.actionType === filters.actionType
        : true;
      const performedByMatch = filters.performedBy
        ? log.performedBy
            ?.toLowerCase()
            .includes(filters.performedBy.toLowerCase())
        : true;
      const targetMatch = filters.target
        ? log.target?.toLowerCase().includes(filters.target.toLowerCase())
        : true;
      const dateMatch = filters.date
        ? log.timestamp.startsWith(filters.date)
        : true;
      return actionTypeMatch && performedByMatch && targetMatch && dateMatch;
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

  const handleViewDetails = (log: Log) => {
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

  return (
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
            <h2
              style={{
                color: "#fff",
                fontSize: 32,
                fontWeight: 700,
                marginBottom: 32,
              }}
            >
              Agent Logs
            </h2>
            <LogDetailsModal
              open={showLogDetails}
              onClose={handleCloseModal}
              log={selectedLog}
            />
            <LogFilters
              onFilter={setFilters}
              actionTypeOptions={ACTION_TYPE_OPTIONS}
              roleOptions={["USER", "COMPANY", "AGENT"]}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 16,
              }}
            >
              <label style={{ color: "#94a3b8" }}>Rows per page:</label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  background: "#23263a",
                  color: "#fff",
                  border: "1px solid #334155",
                }}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <LogTable data={paginatedLogs} onViewDetails={handleViewDetails} />
            {pagination}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Logs;
