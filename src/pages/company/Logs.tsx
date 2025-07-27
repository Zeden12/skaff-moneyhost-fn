import React, { useState, useMemo } from "react";
import Sidebar from "../../components/company-common/Sidebar";
import Header from "../../components/company-common/Header";
import LogTable from "../../components/company-logs/LogTable";
import LogFilters from "../../components/company-logs/LogFilters";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";

// Log Details Modal
const LogDetailsModal = ({ open, onClose, log }) => {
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
    actionType: "Profile Updated",
    timestamp: "2024-06-15T16:45:00Z",
    performedBy: "companyadmin@company.com",
    performedByRole: "COMPANY_ADMIN",
    target: "alice@example.com",
    targetRole: "USER",
    message: "Company admin updated profile for Alice Smith.",
  },
  {
    id: "2",
    actionType: "Deposit",
    timestamp: "2024-06-15T14:30:00Z",
    performedBy: "companyadmin@company.com",
    performedByRole: "COMPANY_ADMIN",
    target: "Company A",
    targetRole: "COMPANY",
    message: "Company admin deposited 300,000 Rwf to Company A.",
  },
  {
    id: "3",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-15T12:15:00Z",
    performedBy: "companyuser@company.com",
    performedByRole: "COMPANY_USER",
    target: "bob@example.com",
    targetRole: "USER",
    message: "Company user served withdrawal of 250,000 Rwf for Bob Brown.",
  },
  {
    id: "4",
    actionType: "Deposit",
    timestamp: "2024-06-14T16:20:00Z",
    performedBy: "companyuser@company.com",
    performedByRole: "COMPANY_USER",
    target: "Company B",
    targetRole: "COMPANY",
    message: "Company user deposited 150,000 Rwf to Company B.",
  },
  {
    id: "5",
    actionType: "Profile Updated",
    timestamp: "2024-06-14T10:00:00Z",
    performedBy: "companyadmin@company.com",
    performedByRole: "COMPANY_ADMIN",
    target: "companyadmin@company.com",
    targetRole: "COMPANY_ADMIN",
    message: "Company admin updated their own profile.",
  },
  {
    id: "6",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-13T15:45:00Z",
    performedBy: "companyuser@company.com",
    performedByRole: "COMPANY_USER",
    target: "maria@example.com",
    targetRole: "USER",
    message: "Company user served withdrawal of 750,000 Rwf for Maria Garcia.",
  },
  {
    id: "7",
    actionType: "Deposit",
    timestamp: "2024-06-13T11:30:00Z",
    performedBy: "companyuser@company.com",
    performedByRole: "COMPANY_USER",
    target: "Company C",
    targetRole: "COMPANY",
    message: "Company user deposited 400,000 Rwf to Company C.",
  },
  {
    id: "8",
    actionType: "Withdrawal Served",
    timestamp: "2024-06-12T17:20:00Z",
    performedBy: "companyuser@company.com",
    performedByRole: "COMPANY_USER",
    target: "david@example.com",
    targetRole: "USER",
    message: "Company user served withdrawal of 180,000 Rwf for David Kim.",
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

  // Stat cards for logs
  const logCards: StatCardData[] = [
    {
      title: "Total Logs",
      value: logs.length.toString(),
      change: "+0.0%",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Profile Updates",
      value: logs
        .filter((l) => l.actionType === "Profile Updated")
        .length.toString(),
      change: "",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Deposits",
      value: logs.filter((l) => l.actionType === "Deposit").length.toString(),
      change: "",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Withdrawals Served",
      value: logs
        .filter((l) => l.actionType === "Withdrawal Served")
        .length.toString(),
      change: "",
      isPositive: true,
      chartColor: "#fbbf24",
    },
  ];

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
          <h1
            style={{
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
              marginBottom: 28,
            }}
          >
            Logs
          </h1>
          <StatCards cards={logCards} />
          <h1
            style={{
              color: "#fff",
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            Company Logs
          </h1>
          <LogFilters
            onFilter={setFilters}
            actionTypeOptions={ACTION_TYPE_OPTIONS}
            roleOptions={[]}
          />
          <LogTable data={paginatedLogs} onViewDetails={handleViewDetails} />
          {pagination}
        </div>
      </div>
      <LogDetailsModal
        open={showLogDetails}
        onClose={handleCloseModal}
        log={selectedLog}
      />
    </div>
  );
};

export default Logs;
