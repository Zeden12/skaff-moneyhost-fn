import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../assets/datepicker-dark.css";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  dateRange: { start: string; end: string };
  onDateRangeChange: (range: { start: string; end: string }) => void;
};

const PendingFilters: React.FC<Props> = ({
  search,
  onSearchChange,
  dateRange,
  onDateRangeChange,
}) => {
  const startDate = dateRange.start ? new Date(dateRange.start) : null;
  const endDate = dateRange.end ? new Date(dateRange.end) : null;

  return (
    <div className="flex flex-wrap gap-4 items-center mb-4">
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="px-4 py-2 rounded border border-slate-700 bg-slate-800 text-white text-base outline-none min-w-[180px]"
      />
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
        className="datepicker-dark-input"
        calendarClassName="datepicker-dark-calendar"
      />
    </div>
  );
};

export default PendingFilters;
