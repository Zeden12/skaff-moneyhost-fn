import React, { useState } from "react";
import { useResponsive } from "../../hooks/useResponsive";

type UserFiltersProps = {
  onFilter: (filters: { name: string; email: string; status: string }) => void;
};

const UserFilters: React.FC<UserFiltersProps> = ({ onFilter }) => {
  const { isMobile } = useResponsive();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = () => {
    onFilter({ name, email, status });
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
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: isMobile ? 0 : 160,
          fontSize: isMobile ? 12 : 14,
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
          minWidth: isMobile ? 0 : 180,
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
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: isMobile ? 0 : 140,
          fontSize: isMobile ? 12 : 14,
        }}
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>
  );
};

export default UserFilters;
