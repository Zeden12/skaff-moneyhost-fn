import React from "react";

type Props = {
  filters: { company: string; interest: string; price: string };
  onFilter: (filters: {
    company: string;
    interest: string;
    price: string;
  }) => void;
};

const SharesFilters: React.FC<Props> = ({ filters, onFilter }) => {
  const handleChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    onFilter(newFilters);
  };

  const handleClear = () => {
    const cleared = { company: "", interest: "", price: "" };
    onFilter(cleared);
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
            Company
          </label>
          <input
            type="text"
            value={filters.company}
            onChange={(e) => handleChange("company", e.target.value)}
            placeholder="Company"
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
            Interest %
          </label>
          <input
            type="number"
            value={filters.interest}
            onChange={(e) => handleChange("interest", e.target.value)}
            placeholder="Interest %"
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
            Max Price
          </label>
          <input
            type="number"
            value={filters.price}
            onChange={(e) => handleChange("price", e.target.value)}
            placeholder="Max Price"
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
      </div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 20,
          justifyContent: "flex-end",
        }}
      >
        <button
          type="button"
          onClick={handleClear}
          style={{
            padding: "10px 18px",
            background: "#334155",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default SharesFilters;
