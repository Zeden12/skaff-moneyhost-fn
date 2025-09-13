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
    <div className="flex flex-wrap gap-4 mb-4">
      <input
        type="text"
        placeholder="Search by share name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[140px] w-full sm:w-auto"
      />
      <select
        value={interestRate}
        onChange={(e) => {
          setInterestRate(e.target.value);
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[120px] w-full sm:w-auto"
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
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[100px] w-full sm:w-auto"
      />
      <input
        type="date"
        value={dateRange.end}
        onChange={(e) => {
          setDateRange({ ...dateRange, end: e.target.value });
          setTimeout(handleChange, 0);
        }}
        className="px-2 py-2 rounded-md border border-slate-700 bg-slate-800 text-white min-w-[100px] w-full sm:w-auto"
      />
    </div>
  );
};

export default SharesFilters;
