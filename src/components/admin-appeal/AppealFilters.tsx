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

const AppealFilters: React.FC<Props> = ({
  search,
  onSearchChange,
  dateRange,
  onDateRangeChange,
}) => {
  const startDate = dateRange.start ? new Date(dateRange.start) : null;
  const endDate = dateRange.end ? new Date(dateRange.end) : null;

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <input
        type="text"
        placeholder="Search user or agent..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          padding: "10px 14px",
          borderRadius: 8,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 16,
          outline: "none",
          minWidth: 180,
        }}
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

export default AppealFilters; 