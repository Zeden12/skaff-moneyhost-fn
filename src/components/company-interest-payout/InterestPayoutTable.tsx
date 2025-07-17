import React from "react";
import dayjs from "dayjs";

type Cycle = {
  id: string;
  period: string; // e.g. "Jan–Mar 2025"
  shareName: string;
  investorsCount: number;
  totalPaid: number;
  payoutDate: string;
  status: string;
};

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
      <div style={{ width: "100%", overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: 900,
            borderCollapse: "collapse",
            color: "#fff",
          }}
        >
          <thead>
            <tr style={{ background: "#1e293b" }}>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Cycle Period
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Share Name
              </th>
              <th style={{ padding: 10, textAlign: "right", fontSize: 13 }}>
                Investors Count
              </th>
              <th style={{ padding: 10, textAlign: "right", fontSize: 13 }}>
                Total Paid (RWF)
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Payout Date
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Status
              </th>
              <th style={{ padding: 10, textAlign: "center", fontSize: 13 }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {cycles.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{ textAlign: "center", padding: 24, color: "#cbd5e1" }}
                >
                  No payout cycles found.
                </td>
              </tr>
            ) : (
              cycles.map((cycle) => (
                <tr
                  key={cycle.id}
                  style={{ borderBottom: "1px solid #334155" }}
                >
                  <td style={{ padding: 10 }}>{cycle.period}</td>
                  <td style={{ padding: 10 }}>{cycle.shareName}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>
                    {cycle.investorsCount}
                  </td>
                  <td style={{ padding: 10, textAlign: "right" }}>
                    RWF {cycle.totalPaid.toLocaleString()}
                  </td>
                  <td style={{ padding: 10 }}>
                    {dayjs(cycle.payoutDate).format("YYYY-MM-DD")}
                  </td>
                  <td style={{ padding: 10 }}>{cycle.status}</td>
                  <td style={{ padding: 10, textAlign: "center" }}>
                    <button
                      onClick={() => onView(cycle)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 6,
                        border: "none",
                        background: "#2563eb",
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: 14,
                        cursor: "pointer",
                        marginRight: 8,
                      }}
                    >
                      View Details
                    </button>
                    {cycle.status === "Failed" && (
                      <button
                        onClick={() => onRetry(cycle)}
                        style={{
                          padding: "6px 14px",
                          borderRadius: 6,
                          border: "none",
                          background: "#ef4444",
                          color: "#fff",
                          fontWeight: 600,
                          fontSize: 14,
                          cursor: "pointer",
                        }}
                      >
                        Retry
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InterestPayoutTable;
