import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../assets/datepicker-dark.css";

type Props = {
  onFilter: (filters: {
    actionType: string;
    performedBy: string;
    target: string;
    date: string;
  }) => void;
  actionTypeOptions: string[];
  roleOptions: string[];
};

const LogFilters: React.FC<Props> = ({
  onFilter,
  actionTypeOptions,
  roleOptions,
}) => {
  const [filters, setFilters] = React.useState({
    actionType: "",
    performedBy: "",
    target: "",
    date: "",
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleDateChange = (date: Date | null) => {
    const dateString = date ? date.toISOString().split("T")[0] : "";
    handleFilterChange("date", dateString);
  };

  const clearFilters = () => {
    const clearedFilters = {
      actionType: "",
      performedBy: "",
      target: "",
      date: "",
    };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  return (
    <div
      style={{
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
          marginBottom: 20,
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
          Filter Company Logs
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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        <div>
          <label
            style={{
              display: "block",
              color: "#94a3b8",
              fontSize: 14,
              marginBottom: 8,
              fontWeight: 500,
            }}
          >
            Action Type
          </label>
          <select
            value={filters.actionType}
            onChange={(e) => handleFilterChange("actionType", e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 8,
              background: "#23263a",
              border: "1px solid #334155",
              color: "#fff",
              fontSize: 14,
            }}
          >
            <option value="">All Actions</option>
            {actionTypeOptions
              .filter((option) => option !== "")
              .map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label
            style={{
              display: "block",
              color: "#94a3b8",
              fontSize: 14,
              marginBottom: 8,
              fontWeight: 500,
            }}
          >
            Performed By
          </label>
          <input
            type="text"
            value={filters.performedBy}
            onChange={(e) => handleFilterChange("performedBy", e.target.value)}
            placeholder="Filter by company user email"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 8,
              background: "#23263a",
              border: "1px solid #334155",
              color: "#fff",
              fontSize: 14,
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              color: "#94a3b8",
              fontSize: 14,
              marginBottom: 8,
              fontWeight: 500,
            }}
          >
            Target
          </label>
          <input
            type="text"
            value={filters.target}
            onChange={(e) => handleFilterChange("target", e.target.value)}
            placeholder="Filter by target user/company"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 8,
              background: "#23263a",
              border: "1px solid #334155",
              color: "#fff",
              fontSize: 14,
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              color: "#94a3b8",
              fontSize: 14,
              marginBottom: 8,
              fontWeight: 500,
            }}
          >
            Date
          </label>
          <DatePicker
            selected={filters.date ? new Date(filters.date) : null}
            onChange={handleDateChange}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select date"
            className="datepicker-dark-input"
            calendarClassName="datepicker-dark-calendar"
            isClearable
            style={{
              width: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LogFilters;
