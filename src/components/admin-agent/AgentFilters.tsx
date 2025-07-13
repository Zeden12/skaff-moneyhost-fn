import React, { useState } from "react";

type AgentFiltersProps = {
  onFilter: (filters: {
    name: string;
    email: string;
    location: string;
    status: string;
  }) => void;
};

const AgentFilters: React.FC<AgentFiltersProps> = ({ onFilter }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = () => {
    onFilter({ name, email, location, status });
  };

  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Search by name"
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
          minWidth: 140,
        }}
      />
      <input
        type="text"
        placeholder="Search by email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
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
      <input
        type="text"
        placeholder="Search by location"
        value={location}
        onChange={(e) => {
          setLocation(e.target.value);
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
      />
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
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
      >
        <option value="">All Statuses</option>
        <option value="enabled">Enabled</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>
  );
};

export default AgentFilters;
