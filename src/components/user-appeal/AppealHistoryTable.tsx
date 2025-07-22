import React, { useState } from "react";

const mockAppeals = [
  {
    id: "a1",
    date: "2024-06-01",
    type: "Withdrawal Issue",
    subject: "Delayed withdrawal",
    status: "Pending",
  },
  {
    id: "a2",
    date: "2024-05-28",
    type: "Transfer Issue",
    subject: "Transfer not received",
    status: "Resolved",
  },
  {
    id: "a3",
    date: "2024-05-15",
    type: "Investment Issue",
    subject: "Interest not credited",
    status: "Rejected",
  },
  {
    id: "a4",
    date: "2024-05-10",
    type: "Other",
    subject: "General inquiry",
    status: "Pending",
  },
  {
    id: "a5",
    date: "2024-05-05",
    type: "Withdrawal Issue",
    subject: "Wrong amount",
    status: "Resolved",
  },
];

const typeOptions = [
  "All",
  ...Array.from(new Set(mockAppeals.map((a) => a.type))),
];
const statusOptions = [
  "All",
  ...Array.from(new Set(mockAppeals.map((a) => a.status))),
];

const AppealHistoryTable: React.FC = () => {
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 3;

  const filtered = mockAppeals.filter(
    (a) =>
      (type === "All" || a.type === type) &&
      (status === "All" || a.status === status)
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
          gap: 12,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600 }}>
          Appeal History
        </h3>
        <div style={{ display: "flex", gap: 8 }}>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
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
            {typeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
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
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
      <table
        style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
            <th style={{ textAlign: "left", padding: 8 }}>Date</th>
            <th style={{ textAlign: "left", padding: 8 }}>Type</th>
            <th style={{ textAlign: "left", padding: 8 }}>Subject</th>
            <th style={{ textAlign: "left", padding: 8 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((a) => (
            <tr key={a.id} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{a.date}</td>
              <td style={{ padding: 8 }}>{a.type}</td>
              <td style={{ padding: 8 }}>{a.subject}</td>
              <td style={{ padding: 8 }}>{a.status}</td>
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

export default AppealHistoryTable;
