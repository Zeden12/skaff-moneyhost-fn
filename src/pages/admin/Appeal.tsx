import React, { useState, useMemo } from "react";
import type { Appeal } from "../../types/Appeal";
import AppealFilters from "../../components/admin-appeal/AppealFilters";
import AppealTable from "../../components/admin-appeal/AppealTable";

const mockAppeals: Appeal[] = [
  {
    user: "john@example.com",
    amount: "RWF 500,000",
    date: "2024-06-15",
    issue: "Withdrawal not received",
    status: "Pending",
  },
  {
    user: "agent1@branch.com",
    amount: "RWF 200,000",
    date: "2024-06-14",
    issue: "Incorrect amount dispensed",
    status: "Resolved",
  },
  {
    user: "alice@example.com",
    amount: "RWF 1,000,000",
    date: "2024-06-13",
    issue: "Delay in processing",
    status: "In Review",
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const Appeal: React.FC = () => {
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [showAppealModal, setShowAppealModal] = useState(false);

  // Filtering logic
  const filteredAppeals = useMemo(() => {
    return mockAppeals.filter((appeal) => {
      const searchMatch = search
        ? appeal.user.toLowerCase().includes(search.toLowerCase()) ||
          appeal.issue.toLowerCase().includes(search.toLowerCase())
        : true;
      const dateMatch =
        dateRange.start && dateRange.end
          ? appeal.date >= dateRange.start && appeal.date <= dateRange.end
          : true;
      return searchMatch && dateMatch;
    });
  }, [search, dateRange]);

  // Pagination logic
  // Removed unused: totalPages
  const paginatedAppeals = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredAppeals.slice(start, start + rowsPerPage);
  }, [filteredAppeals, page, rowsPerPage]);

  React.useEffect(() => {
    setPage(1);
  }, [search, dateRange, rowsPerPage]);

  const handleViewAppeal = (appeal: Appeal) => {
    setSelectedAppeal(appeal);
    setShowAppealModal(true);
  };
  // Removed unused: handleCloseModal

  return (
    <div className="p-2 md:p-6 lg:p-8 bg-slate-900 min-h-screen w-full">
      <h1 className="text-white text-xl md:text-2xl font-bold mb-6">Appeals</h1>
      <div className="mb-4">
        <AppealFilters
          search={search}
          onSearchChange={setSearch}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />
      </div>
      <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-full max-w-xs sm:max-w-full">
          <AppealTable
            data={paginatedAppeals}
            page={page}
            rowsPerPage={rowsPerPage}
            total={filteredAppeals.length}
            onPageChange={setPage}
            onViewAppeal={handleViewAppeal}
          />
        </div>
      </div>
      {showAppealModal && selectedAppeal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-slate-800 rounded-lg p-4 md:p-6 w-full max-w-xs md:max-w-sm text-white shadow-xl text-xs md:text-sm relative">
            <h2 className="text-base md:text-lg font-bold mb-3">
              Appeal Details
            </h2>
            <div className="mb-2">
              <strong>User:</strong> {selectedAppeal.user}
            </div>
            <div className="mb-2">
              <strong>Amount:</strong> {selectedAppeal.amount}
            </div>
            <div className="mb-2">
              <strong>Date:</strong> {selectedAppeal.date}
            </div>
            <div className="mb-2">
              <strong>Issue:</strong> {selectedAppeal.issue}
            </div>
            <div className="mb-2">
              <strong>Status:</strong> {selectedAppeal.status}
            </div>
            <button
              className="mt-4 px-3 py-2 rounded bg-blue-600 text-white font-semibold text-xs md:text-sm hover:bg-blue-700"
              onClick={() => setShowAppealModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      <div className="mt-6 flex items-center gap-2">
        <label className="text-slate-400 text-xs md:text-sm">
          Rows per page:
        </label>
        <select
          value={rowsPerPage}
          onChange={(e) => setRowsPerPage(Number(e.target.value))}
          className="px-2 py-1 rounded border border-slate-700 bg-slate-800 text-white text-xs md:text-sm"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Appeal;
