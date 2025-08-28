import ReusableTable from "../common/ReusableTable";
import dayjs from "dayjs";
import type { InterestPayoutCycle } from "../../types/InterestPayout";
import type { TableColumn, TableAction } from "../../types/Table";
import { Eye, RotateCcw } from "lucide-react";
type Cycle = InterestPayoutCycle;

type Filters = {
  share: string;
  dateRange: { start: string; end: string };
  status: string;
};

type Props = {
  cycles: Cycle[];
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  shareOptions: string[];
  statusOptions: string[];
  onView: (cycle: Cycle) => void;
  onRetry: (cycle: Cycle) => void;
};

const InterestPayoutTable: React.FC<Props> = ({
  cycles,
  filters,
  onFilterChange,
  shareOptions,
  statusOptions,
  onView,
  onRetry,
}) => {
  const columns: TableColumn<Cycle>[] = [
    {
      key: "period",
      label: "Cycle Period",
      align: "left",
    },
    {
      key: "shareName",
      label: "Share Name",
      align: "left",
    },
    {
      key: "investorsCount",
      label: "Investors Count",
      align: "right",
    },
    {
      key: "totalPaid",
      label: "Total Paid (RWF)",
      align: "right",
      render: (value: React.ReactNode) => {
        const num = typeof value === "number" ? value : Number(value);
        return `RWF ${isNaN(num) ? "0" : num.toLocaleString()}`;
      },
    },
    {
      key: "payoutDate",
      label: "Payout Date",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        return dayjs(dateStr).isValid()
          ? dayjs(dateStr).format("YYYY-MM-DD")
          : "-";
      },
    },
    {
      key: "status",
      label: "Status",
      align: "left",
    },
  ];

  const actions = (row: Cycle): TableAction<Cycle>[] => {
    const baseActions: TableAction<Cycle>[] = [
      {
        label: "View Details",
        onClick: onView,
        color: "#fff",
        backgroundColor: "#2563eb",
        icon: <Eye size={16} />,
      },
    ];

    if (row.status === "Failed") {
      baseActions.push({
        label: "Retry",
        onClick: onRetry,
        color: "#fff",
        backgroundColor: "#ef4444",
        icon: <RotateCcw size={16} />,
      });
    }

    return baseActions;
  };

  return (
    <div>
      {/* Filters */}
      <div
        style={{ display: "flex", gap: 16, marginBottom: 18, flexWrap: "wrap" }}
      >
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Share</label>
          <select
            value={filters.share}
            onChange={(e) =>
              onFilterChange({ ...filters, share: e.target.value })
            }
            style={{
              padding: 6,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#23263a",
              color: "#fff",
              fontSize: 13,
            }}
          >
            <option value="">All</option>
            {shareOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Date Range</label>
          <div style={{ display: "flex", gap: 6 }}>
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, start: e.target.value },
                })
              }
              style={{
                padding: 6,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#23263a",
                color: "#fff",
                fontSize: 13,
              }}
            />
            <span style={{ color: "#cbd5e1", fontSize: 13 }}>to</span>
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  dateRange: { ...filters.dateRange, end: e.target.value },
                })
              }
              style={{
                padding: 6,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#23263a",
                color: "#fff",
                fontSize: 13,
              }}
            />
          </div>
        </div>
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Status</label>
          <select
            value={filters.status}
            onChange={(e) =>
              onFilterChange({ ...filters, status: e.target.value })
            }
            style={{
              padding: 6,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#23263a",
              color: "#fff",
              fontSize: 13,
            }}
          >
            <option value="">All</option>
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Table */}
      <ReusableTable
        columns={columns}
        data={cycles}
        actions={actions}
        emptyMessage="No payout cycles found."
      />
    </div>
  );
};

export default InterestPayoutTable;
