import React, { useState } from "react";

type SharesFiltersProps = {
  onFilter: (filters: {
    name: string;
    company: string;
    status: string;
  }) => void;
};

const SharesFilters: React.FC<SharesFiltersProps> = ({ onFilter }) => {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = () => {
    onFilter({ name, company, status });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4 w-full">
      <input
        type="text"
        placeholder="Search by name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white min-w-[120px] md:min-w-[140px] text-xs md:text-sm outline-none"
      />
      <input
        type="text"
        placeholder="Search by company"
        value={company}
        onChange={(e) => {
          setCompany(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white min-w-[120px] md:min-w-[160px] text-xs md:text-sm outline-none"
      />
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white min-w-[120px] text-xs md:text-sm outline-none"
      >
        <option value="">All Statuses</option>
        <option value="enabled">Enabled</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>
  );
};

export default SharesFilters;
