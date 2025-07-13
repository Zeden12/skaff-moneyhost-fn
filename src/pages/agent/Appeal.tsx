import React, { useState, useMemo } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import AppealTable from "../../components/agent-appeal/AppealTable";
import AppealFilters from "../../components/agent-appeal/AppealFilters";

const initialData = [
  {
    user: "John Doe",
    amount: "120,000 rwf",
    date: "2025-06-22",
    issue: "Not received",
    status: "Pending review",
  },
  {
    user: "Jane Hus",
    amount: "20,000 rwf",
    date: "2025-06-11",
    issue: "Incorrect amount",
    status: "Pending review",
  },
  {
    user: "Graham Jason",
    amount: "127,000 rwf",
    date: "2025-06-06",
    issue: "Not received",
    status: "Under investigation",
  },
  {
    user: "Simon Peters",
    amount: "140,000 rwf",
    date: "2025-06-03",
    issue: "Incorrect amount",
    status: "Pending review",
  },
  {
    user: "Jaden Poter",
    amount: "180,000 rwf",
    date: "2025-06-02",
    issue: "Incorrect amount",
    status: "Under investigation",
  },
  {
    user: "John Doe",
    amount: "110,000 rwf",
    date: "2025-06-04",
    issue: "Incorrect amount",
    status: "Resolved",
  },
  {
    user: "Jane Hus",
    amount: "90,000 rwf",
    date: "2025-06-13",
    issue: "Not received",
    status: "Pending review",
  },
  {
    user: "Graham Hus",
    amount: "340,000 rwf",
    date: "2025-06-17",
    issue: "Incorrect amount",
    status: "Pending review",
  },
  {
    user: "Simon Peters",
    amount: "320,000 rwf",
    date: "2025-06-24",
    issue: "Not received",
    status: "Under investigation",
  },
  {
    user: "Jaden Peters",
    amount: "360,000 rwf",
    date: "2025-06-18",
    issue: "Not received",
    status: "Under investigation",
  },
];

const Appeal: React.FC = () => {
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  // Filtering logic
  const filtered = useMemo(() => {
    return initialData.filter((row) => {
      const matchesSearch = row.user
        .toLowerCase()
        .includes(search.toLowerCase());
      const afterStart = !dateRange.start || row.date >= dateRange.start;
      const beforeEnd = !dateRange.end || row.date <= dateRange.end;
      return matchesSearch && afterStart && beforeEnd;
    });
  }, [search, dateRange]);

  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  React.useEffect(() => {
    setPage(1);
  }, [search, dateRange]);

  const handleViewAppeal = (row: any) => {
    alert(`View appeal for ${row.user}`);
  };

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
              Flagged Withdrawals
            </h2>
            <AppealFilters
              search={search}
              onSearchChange={setSearch}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
            />
            <AppealTable
              data={paged}
              page={page}
              rowsPerPage={rowsPerPage}
              total={filtered.length}
              onPageChange={setPage}
              onViewAppeal={handleViewAppeal}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Appeal;
