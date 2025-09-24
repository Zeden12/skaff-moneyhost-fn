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
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black bg-opacity-60">
      <div className="relative bg-[#23263a] rounded-2xl p-8 min-w-[320px] max-w-[400px] w-[95vw] text-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-red-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4">Log Details</h2>
        <div className="mb-2">
          <b>Action:</b> {log.actionType}
        </div>
        <div className="mb-2">
          <b>Timestamp:</b> {new Date(log.timestamp).toLocaleString()}
        </div>
        <div className="mb-2">
          <b>Performed By:</b> {log.performedBy}
        </div>
        <div className="mb-2">
          <b>Performed By Role:</b> {log.performedByRole}
        </div>
        <div className="mb-2">
          <b>Target:</b> {log.target}
        </div>
        <div className="mb-2">
          <b>Target Role:</b> {log.targetRole}
        </div>
        <div className="mb-2">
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
    <div className="flex gap-3 justify-center items-center my-6">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-4 py-2 rounded-md font-semibold text-white transition-colors ${
          page === 1
            ? "bg-slate-700 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-2 rounded-md font-semibold transition-colors ${
            page === i + 1
              ? "bg-blue-500 text-white"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className={`px-4 py-2 rounded-md font-semibold text-white transition-colors ${
          page === totalPages
            ? "bg-slate-700 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );
  return (
    <div className="flex min-h-screen w-full bg-slate-900">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen transition-all duration-200 md:ml-[220px] md:pl-0 pl-0">
        <Header />
        <div className="w-full max-w-7xl mx-auto p-4 lg:p-6">
          <div className="flex flex-col gap-6">
            <h2 className="text-white text-2xl sm:text-3xl font-bold mb-8">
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
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <label className="text-slate-400">Rows per page:</label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-3 py-2 rounded bg-[#23263a] text-white border border-slate-700 focus:outline-none"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <div className="overflow-x-auto w-full sm:w-auto">
              <div className="min-w-[390px] max-w-xs sm:max-w-full">
                <LogTable
                  data={paginatedLogs}
                  onViewDetails={handleViewDetails}
                />
                {pagination}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Logs;
