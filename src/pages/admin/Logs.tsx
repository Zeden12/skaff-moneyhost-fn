import React, { useState } from "react";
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
    <div className="flex items-center gap-2 my-2 justify-end w-full">
      <label
        htmlFor="page-size"
        className="text-slate-400 text-xs md:text-sm ml-2"
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white text-xs md:text-sm ml-2 min-w-[80px]"
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
  const pagination = (
    <div className="flex gap-3 justify-center items-center my-5 flex-wrap">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-4 py-2 rounded font-semibold text-white text-xs md:text-sm ${
          page === 1
            ? "bg-slate-600 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Prev
      </button>
      {Array.from({ length: 4 }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-2 rounded font-medium text-xs md:text-sm ${
            page === i + 1
              ? "bg-blue-500 text-white font-bold"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
          } cursor-pointer mx-1`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(4, p + 1))}
        disabled={page === 4}
        className={`px-4 py-2 rounded font-semibold text-white text-xs md:text-sm ${
          page === 4
            ? "bg-slate-600 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-2 sm:p-4 bg-slate-900 min-h-screen w-full max-w-7xl mx-auto">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">
        System Logs
      </h1>
      <div className="flex flex-wrap gap-4 mb-2 items-end w-full">
        <LogFilters
          onFilter={setFilters}
          actionTypeOptions={ACTION_TYPE_OPTIONS}
          roleOptions={ROLE_OPTIONS}
        />
      </div>
      {pageSizeSelector}
        <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-full max-w-xs sm:max-w-full">
        <LogTable
          page={page}
          limit={pageSize}
          actionType={filters.actionType || "User Login"}
          performedByRole={filters.performedByRole || "USER"}
          onViewDetails={handleViewDetails}
        />
      </div>
      </div>
      {pagination}
      {showLogDetails && selectedLog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md sm:max-w-lg text-white relative max-h-screen overflow-y-auto">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-white text-2xl hover:text-red-400 cursor-pointer bg-transparent border-none"
            >
              ×
            </button>
            <h2 className="text-lg font-bold mb-4">Log Details</h2>
            <div className="mb-2">
              <b>Action Type:</b> {selectedLog.actionType}
            </div>
            <div className="mb-2">
              <b>Timestamp:</b>{" "}
              {new Date(selectedLog.timestamp).toLocaleString()}
            </div>
            <div className="mb-2">
              <b>Performed By:</b> {selectedLog.performedBy?.email}{" "}
              <span className="text-slate-400">
                ({selectedLog.performedBy?.role})
              </span>
            </div>
            <div className="mb-2">
              <b>Target:</b> {selectedLog.target?.email}{" "}
              <span className="text-slate-400">
                ({selectedLog.target?.role})
              </span>
            </div>
            <div className="mb-2">
              <b>Message:</b> {selectedLog.message}
            </div>
            <div className="mb-2">
              <b>Log ID:</b> {selectedLog._id}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logs;
