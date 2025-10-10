import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTransactionHistory } from "../../api/transaction";
import { TransactionHistoryItem } from "../../types/transaction";
import { formatCurrency } from "../../utils/currency";
import ReusableTable from "../common/ReusableTable";
import { TableColumn } from "../../types/Table";

interface TransferHistoryTableProps {
  page?: number;
  limit?: number;
}

const TransferHistoryTable: React.FC<TransferHistoryTableProps> = ({
  page: initialPage = 1,
  limit = 10,
}) => {
  const [page, setPage] = useState(initialPage);

  const { data: response, isLoading, isError } = useQuery({
    queryKey: ["transactionHistory", page],
    queryFn: () => getTransactionHistory(page, limit),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const transactions = response?.data?.transactions || [];
  const pagination = response?.data?.pagination || {
    page: 1,
    limit: 10,
    total: transactions.length,
    pages: 1, // Default to 1 page if pagination is missing
  };

  const columns: TableColumn<TransactionHistoryItem>[] = [
    {
      key: "createdAt",
      label: "Date",
      align: "left",
      render: (_value: React.ReactNode, row: TransactionHistoryItem) => {
        const date = new Date(row.createdAt);
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      },
    },
    {
      key: "amount",
      label: "Amount",
      align: "left",
      render: (_value: React.ReactNode, row: TransactionHistoryItem) => {
        return formatCurrency(row.amount);
      },
    },
    {
      key: "description",
      label: "Description",
      align: "left",
      render: (_value: React.ReactNode, row: TransactionHistoryItem) => {
        return row.description || "No description";
      },
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (_value: React.ReactNode, row: TransactionHistoryItem) => {
        const statusColors: Record<string, string> = {
          completed: "#10b981",
          pending: "#f59e0b",
          failed: "#ef4444",
          cancelled: "#64748b",
        };

        return (
          <span
            style={{
              color: statusColors[row.status] || "#fff",
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      key: "transactionType",
      label: "Type",
      align: "left",
      render: (_value: React.ReactNode, row: TransactionHistoryItem) => (
        <span style={{ textTransform: "capitalize" }}>
          {row.transactionType.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: "transactionReference",
      label: "Reference",
      align: "left",
    },
    {
      key: "_id",
      label: "Other Party",
      align: "left",
      render: (_: React.ReactNode, row: TransactionHistoryItem) => {
        // For peer-to-peer transactions, show the other party
        if (row.transactionType === 'peer_to_peer') {
          // Determine if this user is sender or receiver by checking the data
          // If we have sender info, we're the receiver; if we have receiver info, we're the sender
          const otherParty = row.senderUserId || row.receiverUserId;
          return otherParty ? `${otherParty.firstName} ${otherParty.lastName}` : "Unknown";
        }
        return "-";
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
