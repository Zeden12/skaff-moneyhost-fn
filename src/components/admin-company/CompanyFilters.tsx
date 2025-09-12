import React, { useState } from "react";

type CompanyFiltersProps = {
  onFilter: (filters: { name: string; email: string; status: string }) => void;
};

const CompanyFilters: React.FC<CompanyFiltersProps> = ({ onFilter }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = () => {
    onFilter({ name, email, status });
  };

  return (
    <div className="flex flex-wrap gap-4 mb-4">
      <input
        type="text"
        placeholder="Search by name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[140px] w-full sm:w-auto"
      />
      <input
        type="text"
        placeholder="Search by email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[160px] w-full sm:w-auto"
      />
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[120px] w-full sm:w-auto"
      >
        <option value="">All Statuses</option>
        <option value="enabled">Enabled</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>
  );
};

export default CompanyFilters;
