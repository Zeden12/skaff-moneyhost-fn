import React, { useState, useMemo } from "react";
import type { Appeal } from "../../types/Appeal";
import AppealFilters from "../../components/admin-appeal/AppealFilters";
import AppealTable from "../../components/admin-appeal/AppealTable";

const mockAppeals: Appeal[] = [
  {
    user: "john@example.com",
    amount: "$500",
    date: "2024-06-15",
    issue: "Withdrawal not received",
    status: "Pending",
  },
  {
    user: "agent1@branch.com",
    amount: "$200",
    date: "2024-06-14",
    issue: "Incorrect amount dispensed",
    status: "Resolved",
  },
  {
    user: "alice@example.com",
    amount: "$1000",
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
    <div style={{ padding: 32 }}>
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        Appeals
      </h1>
      <AppealFilters
        search={search}
        onSearchChange={setSearch}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />
      <AppealTable
        data={paginatedAppeals}
        page={page}
        rowsPerPage={rowsPerPage}
        total={filteredAppeals.length}
        onPageChange={setPage}
        onViewAppeal={handleViewAppeal}
      />
      {showAppealModal && selectedAppeal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#23263a",
              color: "#fff",
              padding: 32,
              borderRadius: 12,
              minWidth: 320,
              boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ marginBottom: 16 }}>Appeal Details</h2>
            <div>
              <strong>User:</strong> {selectedAppeal.user}
            </div>
            <div>
              <strong>Amount:</strong> {selectedAppeal.amount}
            </div>
            <div>
              <strong>Date:</strong> {selectedAppeal.date}
            </div>
            <div>
              <strong>Issue:</strong> {selectedAppeal.issue}
            </div>
            <div>
              <strong>Status:</strong> {selectedAppeal.status}
            </div>
            <button
              style={{
                marginTop: 24,
                padding: "8px 16px",
                borderRadius: 6,
                background: "#3b82f6",
                color: "#fff",
                border: "none",
              }}
              onClick={() => setShowAppealModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      <div style={{ marginTop: 24 }}>
        <label style={{ color: "#94a3b8", marginRight: 8 }}>
          Rows per page:
        </label>
        <select
          value={rowsPerPage}
          onChange={(e) => setRowsPerPage(Number(e.target.value))}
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
    </div>
  );
};

export default Appeal;
