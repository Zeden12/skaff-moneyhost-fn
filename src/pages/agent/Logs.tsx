import React, { useState, useMemo } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import LogTable from "../../components/agent-logs/LogTable";
import LogFilters from "../../components/agent-logs/LogFilters";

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
    actionType: "Profile Updated",
    timestamp: "2024-06-14T10:00:00Z",
    performedBy: "agent1@branch.com",
    performedByRole: "AGENT",
    target: "agent1@branch.com",
    targetRole: "AGENT",
    message: "Agent updated their profile information.",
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
const ACTION_TYPE_OPTIONS = [
  "",
  "Withdrawal Served",
  "Deposit",
  "Profile Updated",
];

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
  const [selectedLog, setSelectedLog] = useState(null);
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
            <LogFilters
              onFilter={setFilters}
              actionTypeOptions={ACTION_TYPE_OPTIONS}
              roleOptions={["USER", "COMPANY", "AGENT"]}
            />
            <LogTable data={paginatedLogs} onViewDetails={handleViewDetails} />
            {pagination}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Logs;
