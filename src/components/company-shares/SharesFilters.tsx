import React, { useState } from "react";

type SharesFiltersProps = {
  onFilter: (filters: {
    name: string;
    interestRate: string;
    dateRange: { start: string; end: string };
  }) => void;
};

const SharesFilters: React.FC<SharesFiltersProps> = ({ onFilter }) => {
  const [name, setName] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  const handleChange = () => {
    onFilter({ name, interestRate, dateRange });
  };

  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Search by share name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 160,
        }}
      />
      <select
        value={interestRate}
        onChange={(e) => {
          setInterestRate(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 140,
        }}
      >
        <option value="">All Interest Rates</option>
        <option value="0.10">10%+</option>
        <option value="0.12">12%+</option>
        <option value="0.15">15%+</option>
      </select>
      <input
        type="date"
        value={dateRange.start}
        onChange={(e) => {
          setDateRange({ ...dateRange, start: e.target.value });
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      />
      <input
        type="date"
        value={dateRange.end}
        onChange={(e) => {
          setDateRange({ ...dateRange, end: e.target.value });
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      />
    </div>
  );
};

export default SharesFilters;
