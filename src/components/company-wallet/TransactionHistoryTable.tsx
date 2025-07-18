import React from "react";
import dayjs from "dayjs";

export type Transaction = {
  id: string;
  date: string;
  type: string;
  amount: number;
  status: string;
  via: string;
  notes?: string;
};

export type TransactionFilters = {
  dateRange: { start: string; end: string };
  type: string;
  status: string;
};

type Props = {
  transactions: Transaction[];
  filters: TransactionFilters;
  onFilterChange: (filters: TransactionFilters) => void;
  typeOptions: string[];
  statusOptions: string[];
};

const TransactionHistoryTable: React.FC<Props> = ({
  transactions,
  filters,
  onFilterChange,
  typeOptions,
  statusOptions,
}) => {
  return (
    <div>
      {/* Filters */}
      <div
        style={{ display: "flex", gap: 16, marginBottom: 18, flexWrap: "wrap" }}
      >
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
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Type</label>
          <select
            value={filters.type}
            onChange={(e) =>
              onFilterChange({ ...filters, type: e.target.value })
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
            {typeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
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
            minWidth: 800,
            borderCollapse: "collapse",
            color: "#fff",
          }}
        >
          <thead>
            <tr style={{ background: "#1e293b" }}>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Date
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Type
              </th>
              <th style={{ padding: 10, textAlign: "right", fontSize: 13 }}>
                Amount (RWF)
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Status
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Performed Via
              </th>
              <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{ textAlign: "center", padding: 24, color: "#cbd5e1" }}
                >
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.id} style={{ borderBottom: "1px solid #334155" }}>
                  <td style={{ padding: 10 }}>
                    {dayjs(tx.date).format("YYYY-MM-DD HH:mm")}
                  </td>
                  <td style={{ padding: 10 }}>{tx.type}</td>
                  <td style={{ padding: 10, textAlign: "right" }}>
                    RWF {tx.amount.toLocaleString()}
                  </td>
                  <td style={{ padding: 10 }}>{tx.status}</td>
                  <td style={{ padding: 10 }}>{tx.via}</td>
                  <td style={{ padding: 10 }}>{tx.notes || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistoryTable;
