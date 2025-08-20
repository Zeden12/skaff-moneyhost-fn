import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTransactionHistory } from "../../api/transactionHistory";
import ReusableTable, { TableColumn } from "../common/ReusableTable";

const TransferHistoryTable: React.FC = () => {
  const [page, setPage] = useState(1);
  const limit = 10;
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

  const columns: TableColumn[] = [
    {
      key: "createdAt",
      label: "Date",
      render: (v) => new Date(v).toLocaleString(),
    },
    { key: "amount", label: "Amount" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "transactionType", label: "Type" },
    { key: "transactionReference", label: "Reference" },
    {
      key: "otherParty",
      label: "Other Party",
      render: (_: any, row: any) => {
        const party =
          row.direction === "received" ? row.senderUserId : row.receiverUserId;
        return party ? `${party.firstName} ${party.lastName}` : "";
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
      {isLoading ? (
        <div style={{ color: "#94a3b8" }}>Loading...</div>
      ) : isError ? (
        <div style={{ color: "#ef4444" }}>Failed to load history.</div>
      ) : (
        <ReusableTable
          columns={columns}
          data={transactions}
          emptyMessage="No transactions found."
          maxHeight="400px"
        />
      )}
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