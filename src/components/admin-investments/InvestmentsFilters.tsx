import React, { useState } from "react";
import { useResponsive } from "../../hooks/useResponsive";

type InvestmentsFiltersProps = {
  onFilter: (filters: {
    name: string;
    investor: string;
    status: string;
  }) => void;
};

const InvestmentsFilters: React.FC<InvestmentsFiltersProps> = ({
  onFilter,
}) => {
  const { isMobile } = useResponsive();
  const [name, setName] = useState("");
  const [investor, setInvestor] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = () => {
    onFilter({ name, investor, status });
  };

  return (
    <div
      style={{
        display: isMobile ? "block" : "flex",
        gap: isMobile ? 8 : 16,
        marginBottom: isMobile ? 8 : 16,
      }}
    >
      <input
        type="text"
        placeholder="Search by name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: isMobile ? 6 : 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: isMobile ? 0 : 140,
          fontSize: isMobile ? 12 : 14,
        }}
      />
      <input
        type="text"
        placeholder="Search by investor"
        value={investor}
        onChange={(e) => {
          setInvestor(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: isMobile ? 6 : 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: isMobile ? 0 : 160,
          fontSize: isMobile ? 12 : 14,
        }}
      />
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: isMobile ? 6 : 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: isMobile ? 0 : 120,
          fontSize: isMobile ? 12 : 14,
        }}
      >
        <option value="">All Statuses</option>
        <option value="enabled">Enabled</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>
  );
};

export default InvestmentsFilters;
