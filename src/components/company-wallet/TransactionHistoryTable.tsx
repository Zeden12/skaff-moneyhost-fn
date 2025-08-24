import React from "react";
import dayjs from "dayjs";
import ReusableTable, { TableColumn } from "../common/ReusableTable";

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
  const columns: TableColumn[] = [
    {
      key: "date",
      label: "Date",
      align: "left",
      render: (value: string) => dayjs(value).format("YYYY-MM-DD HH:mm"),
    },
    {
      key: "type",
      label: "Type",
      align: "left",
    },
    {
      key: "amount",
      label: "Amount (RWF)",
      align: "right",
      render: (value: number) => `RWF ${value.toLocaleString()}`,
    },
    {
      key: "status",
      label: "Status",
      align: "left",
    },
    {
      key: "via",
      label: "Performed Via",
      align: "left",
    },
    {
      key: "notes",
      label: "Notes",
      align: "left",
      render: (value: string | undefined) => value || "-",
    },
  ];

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
      <ReusableTable
        columns={columns}
        data={transactions}
        emptyMessage="No transactions found."
      />
    </div>
  );
};

export default TransactionHistoryTable;
