import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTransactionHistory } from "../../api/transactionHistory";
import ReusableTable from "../common/ReusableTable";
import { TableColumn } from "../../types/Table";

interface Transaction {
  createdAt: string;
  amount: number;
  description: string;
  status: string;
  transactionType: string;
  transactionReference: string;
  direction: string;
  senderUserId?: { firstName: string; lastName: string };
  receiverUserId?: { firstName: string; lastName: string };
}

interface TransferHistoryTableProps {
  page?: number;
  limit?: number;
}

const TransferHistoryTable: React.FC<TransferHistoryTableProps> = ({
  page: initialPage = 1,
  limit = 10,
}) => {
  const [page, setPage] = useState(initialPage);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["transactionHistory", page],
    queryFn: () => getTransactionHistory(page, limit),
  });

  const transactions = data?.data?.transactions ?? [];
  const pagination = data?.data?.pagination ?? {
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  };

  const columns: TableColumn<Transaction>[] = [
    {
      key: "createdAt",
      label: "Date",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? "-" : date.toLocaleString();
      },
    },
    {
      key: "amount",
      label: "Amount",
      align: "left",
      render: (value: React.ReactNode) => {
        const amount = typeof value === "number" ? value : Number(value);
        return `${amount.toLocaleString()} RWF`;
      },
    },
    {
      key: "description",
      label: "Description",
      align: "left",
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = String(value).toLowerCase();
        const statusColors: Record<string, string> = {
          completed: "#10b981",
          pending: "#f59e0b",
          failed: "#ef4444",
          cancelled: "#64748b",
        };

        return (
          <span
            style={{
              color: statusColors[status] || "#fff",
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {String(value)}
          </span>
        );
      },
    },
    {
      key: "transactionType",
      label: "Type",
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ textTransform: "capitalize" }}>{String(value)}</span>
      ),
    },
    {
      key: "transactionReference",
      label: "Reference",
      align: "left",
    },
    {
      key: "custom" as keyof Transaction,
      label: "Other Party",
      align: "left",
      render: (_: React.ReactNode, row: Transaction) => {
        const party =
          row.direction === "received" ? row.senderUserId : row.receiverUserId;
        return party ? `${party.firstName} ${party.lastName}` : "-";
      },
    },
  ];

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginTop: 24,
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 18,
        }}
      >
        Transfer History
      </h3>

      <ReusableTable
        title=""
        columns={columns}
        data={transactions}
        emptyMessage={
          isLoading
            ? "Loading transactions..."
            : isError
            ? "Failed to load transaction history."
            : "No transactions found."
        }
        showSearch={true}
        searchPlaceholder="Search transactions..."
        compact={true}
        maxHeight="400px"
      />

      {/* Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: 16,
          gap: 8,
        }}
      >
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{
            background: "#181c2f",
            color: page === 1 ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 16px",
            fontWeight: 500,
            fontSize: 15,
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          Prev
        </button>
        <span style={{ color: "#fff", alignSelf: "center" }}>
          Page {pagination.page} of {pagination.pages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, pagination.pages))}
          disabled={page === pagination.pages}
          style={{
            background: "#181c2f",
            color: page === pagination.pages ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 16px",
            fontWeight: 500,
            fontSize: 15,
            cursor: page === pagination.pages ? "not-allowed" : "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TransferHistoryTable;
