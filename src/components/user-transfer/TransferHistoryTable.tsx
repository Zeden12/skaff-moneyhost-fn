import React, { useState } from "react";

const mockTransfers = [
  {
    id: "t1",
    date: "2024-06-01",
    amount: 200000,
    recipient: "User X",
    note: "Rent",
  },
  {
    id: "t2",
    date: "2024-05-28",
    amount: 500000,
    recipient: "User Y",
    note: "Loan",
  },
  {
    id: "t3",
    date: "2024-05-15",
    amount: 300000,
    recipient: "User Z",
    note: "Gift",
  },
  {
    id: "t4",
    date: "2024-05-10",
    amount: 100000,
    recipient: "User X",
    note: "",
  },
  {
    id: "t5",
    date: "2024-05-05",
    amount: 150000,
    recipient: "User Y",
    note: "",
  },
];

const recipientOptions = [
  "All",
  ...Array.from(new Set(mockTransfers.map((t) => t.recipient))),
];

const TransferHistoryTable: React.FC = () => {
  const [recipient, setRecipient] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 3;

  const filtered = mockTransfers.filter(
    (t) => recipient === "All" || t.recipient === recipient
  );
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600 }}>
          Transfer History
        </h3>
        <select
          value={recipient}
          onChange={(e) => {
            setRecipient(e.target.value);
            setPage(1);
          }}
          style={{
            background: "#181c2f",
            color: "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 15,
          }}
        >
          {recipientOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <table
        style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
            <th style={{ textAlign: "left", padding: 8 }}>Date</th>
            <th style={{ textAlign: "left", padding: 8 }}>Amount</th>
            <th style={{ textAlign: "left", padding: 8 }}>Recipient</th>
            <th style={{ textAlign: "left", padding: 8 }}>Note</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((t) => (
            <tr key={t.id} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{t.date}</td>
              <td style={{ padding: 8 }}>{t.amount.toLocaleString()} RWF</td>
              <td style={{ padding: 8 }}>{t.recipient}</td>
              <td style={{ padding: 8 }}>{t.note || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          style={{
            background: "#181c2f",
            color: page === totalPages ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: 8,
            padding: "6px 16px",
            fontWeight: 500,
            fontSize: 15,
            cursor: page === totalPages ? "not-allowed" : "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TransferHistoryTable;
