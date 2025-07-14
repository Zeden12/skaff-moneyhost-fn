import React, { useState } from "react";

type LogFiltersProps = {
  onFilter: (filters: {
    actionType: string;
    performedByRole: string;
    performedBy: string;
    targetRole: string;
    target: string;
    date: string;
  }) => void;
  actionTypeOptions: string[];
  roleOptions: string[];
};

const LogFilters: React.FC<LogFiltersProps> = ({
  onFilter,
  actionTypeOptions,
  roleOptions,
}) => {
  const [filters, setFilters] = useState({
    actionType: "",
    performedByRole: "",
    performedBy: "",
    targetRole: "",
    target: "",
    date: "",
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      actionType: "",
      performedByRole: "",
      performedBy: "",
      targetRole: "",
      target: "",
      date: "",
    };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "flex-end",
        background: "#1e293b",
        borderRadius: 12,
        padding: 24,
        marginBottom: 24,
        border: "1px solid #334155",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          marginBottom: 16,
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: 600,
            margin: 0,
          }}
        >
          Filter Logs
        </h3>
        <button
          onClick={clearFilters}
          style={{
            padding: "8px 16px",
            background: "#334155",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 500,
            cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#475569";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "#334155";
          }}
        >
          Clear Filters
        </button>
      </div>

      <select
        value={filters.actionType}
        onChange={(e) => handleFilterChange("actionType", e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 140,
        }}
      >
        {actionTypeOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt ? opt : "All Actions"}
          </option>
        ))}
      </select>
      <select
        value={filters.performedByRole}
        onChange={(e) => handleFilterChange("performedByRole", e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      >
        {roleOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt
              ? `By ${opt.charAt(0) + opt.slice(1).toLowerCase()}`
              : "All Roles"}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Performed by (email/name)"
        value={filters.performedBy}
        onChange={(e) => handleFilterChange("performedBy", e.target.value)}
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
        value={filters.targetRole}
        onChange={(e) => handleFilterChange("targetRole", e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      >
        {roleOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt
              ? `Target ${opt.charAt(0) + opt.slice(1).toLowerCase()}`
              : "All Targets"}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Target (email/name/company)"
        value={filters.target}
        onChange={(e) => handleFilterChange("target", e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 160,
        }}
      />
      <input
        type="date"
        value={filters.date}
        onChange={(e) => handleFilterChange("date", e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 140,
        }}
      />
    </div>
  );
};

export default LogFilters;
