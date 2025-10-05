import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../assets/datepicker-dark.css";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  dateRange: { start: string; end: string };
  onDateRangeChange: (range: { start: string; end: string }) => void;
  onShowAll: () => void; // new prop for the button action
};

const PendingFilters: React.FC<Props> = ({
  search,
  onSearchChange,
  dateRange,
  onDateRangeChange,
  onShowAll,
}) => {
  const startDate = dateRange.start ? new Date(dateRange.start) : null;
  const endDate = dateRange.end ? new Date(dateRange.end) : null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full mb-4 gap-3">
      {/* Left Section: Search + Date Range */}
      <div
        className="
          flex flex-col sm:flex-row
          items-stretch sm:items-center
          gap-3 sm:gap-4
          w-full sm:w-auto
        "
      >
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="
            px-4 py-2
            rounded-lg
            border border-slate-700
            bg-slate-800 text-white
            text-base
            outline-none
            w-full sm:w-[220px]
            focus:ring-2 focus:ring-slate-600
            transition
          "
        />

        {/* Date Picker */}
        <DatePicker
          selectsRange
          startDate={startDate}
          endDate={endDate}
          onChange={(dates: [Date | null, Date | null]) => {
            const [start, end] = dates;
            onDateRangeChange({
              start: start ? start.toISOString().slice(0, 10) : "",
              end: end ? end.toISOString().slice(0, 10) : "",
            });
          }}
          isClearable
          placeholderText="Select date range"
          className="
            datepicker-dark-input
            w-full sm:w-[220px]
            px-4 py-2 rounded-lg
            border border-slate-700
            bg-slate-800 text-white
            text-base outline-none
            focus:ring-2 focus:ring-slate-600
          "
          calendarClassName="datepicker-dark-calendar"
        />
      </div>
      
    </div>
  );
};

export default PendingFilters;
