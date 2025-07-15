import React, { useState } from "react";

type Props = {
  onFilter: (filters: any) => void;
  shares: { id: string; name: string }[];
  statusOptions: string[];
};

const InvestmentsFilters: React.FC<Props> = ({ onFilter, shares, statusOptions }) => {
  const [search, setSearch] = useState("");
  const [share, setShare] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [status, setStatus] = useState("");

  const handleFilter = () => {
    onFilter({ search, share, dateRange, status });
  };

  React.useEffect(() => {
    handleFilter();
    // eslint-disable-next-line
  }, [search, share, dateRange, status]);

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Search by investor, email, or share name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #334155", background: "#23263a", color: "#fff", minWidth: 220 }}
      />
      <select
        value={share}
        onChange={(e) => setShare(e.target.value)}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #334155", background: "#23263a", color: "#fff", minWidth: 140 }}
      >
        <option value="">All Shares</option>
        {shares.map((s) => (
          <option key={s.id} value={s.name}>{s.name}</option>
        ))}
      </select>
      <input
        type="date"
        value={dateRange.start}
        onChange={(e) => setDateRange((prev) => ({ ...prev, start: e.target.value }))}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #334155", background: "#23263a", color: "#fff" }}
      />
      <input
        type="date"
        value={dateRange.end}
        onChange={(e) => setDateRange((prev) => ({ ...prev, end: e.target.value }))}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #334155", background: "#23263a", color: "#fff" }}
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #334155", background: "#23263a", color: "#fff", minWidth: 120 }}
      >
        <option value="">All Statuses</option>
        {statusOptions.map((s) => (
          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
        ))}
      </select>
    </div>
  );
};

export default InvestmentsFilters; 