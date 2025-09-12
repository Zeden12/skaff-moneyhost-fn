import React, { useState } from "react";

const mockDeposits = [
  {
    id: "d1",
    date: "2024-06-02",
    amount: 500000,
    status: "Pending",
    method: "Bank Transfer",
  },
  {
    id: "d2",
    date: "2024-05-29",
    amount: 800000,
    status: "Completed",
    method: "Mobile Money",
  },
  {
    id: "d3",
    date: "2024-05-20",
    amount: 200000,
    status: "Rejected",
    method: "Credit/Debit Card",
  },
  {
    id: "d4",
    date: "2024-05-12",
    amount: 150000,
    status: "Completed",
    method: "Bank Transfer",
  },
  {
    id: "d5",
    date: "2024-05-07",
    amount: 300000,
    status: "Pending",
    method: "Mobile Money",
  },
];

const statusOptions = ["All", "Pending", "Completed", "Rejected"];

const UserDepositsTable: React.FC = () => {
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [showDetails, setShowDetails] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const pageSize = 3;

  const filtered = mockDeposits.filter(
    (d) => status === "All" || d.status === status
  );
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth <= 600 : false;
  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: isMobile ? 8 : 12,
        padding: isMobile ? 10 : 18,
        border: "1px solid #334155",
        marginTop: isMobile ? 12 : 24,
        width: "100%",
        maxWidth: "100%",
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: isMobile ? 8 : 14,
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: isMobile ? 14 : 17,
            fontWeight: 600,
          }}
        >
          Deposit History
        </h3>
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
            borderRadius: isMobile ? 6 : 8,
            padding: isMobile ? "4px 8px" : "6px 14px",
            fontSize: isMobile ? 12 : 15,
          }}
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <div
        style={{
          width: "100%",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <table
          style={{
            minWidth: isMobile ? 400 : 600,
            width: "100%",
            color: "#d1d5db",
            borderCollapse: "collapse",
            fontSize: isMobile ? 12 : 15,
          }}
        >
          <thead>
            <tr
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                fontSize: isMobile ? 11 : 15,
              }}
            >
              <th style={{ textAlign: "left", padding: isMobile ? 4 : 8 }}>
                Date
              </th>
              <th style={{ textAlign: "left", padding: isMobile ? 4 : 8 }}>
                Amount
              </th>
              <th style={{ textAlign: "left", padding: isMobile ? 4 : 8 }}>
                Method
              </th>
              <th style={{ textAlign: "left", padding: isMobile ? 4 : 8 }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((d) => (
              <tr key={d.id} style={{ borderTop: "1px solid #334155" }}>
                <td style={{ padding: isMobile ? 4 : 8 }}>{d.date}</td>
                <td style={{ padding: isMobile ? 4 : 8 }}>
                  {d.amount.toLocaleString()} RWF
                </td>
                <td style={{ padding: isMobile ? 4 : 8 }}>{d.method}</td>
                <td style={{ padding: isMobile ? 4 : 8 }}>
                  <button
                    style={{
                      background: "#3b82f6",
                      color: "#fff",
                      border: "none",
                      borderRadius: isMobile ? 6 : 8,
                      padding: isMobile ? "4px 10px" : "6px 18px",
                      fontWeight: 600,
                      fontSize: isMobile ? 12 : 15,
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setSelected(d);
                      setShowDetails(true);
                    }}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: isMobile ? 8 : 16,
          gap: isMobile ? 4 : 8,
        }}
      >
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{
            background: "#181c2f",
            color: page === 1 ? "#64748b" : "#fff",
            border: "1px solid #334155",
            borderRadius: isMobile ? 6 : 8,
            padding: isMobile ? "4px 10px" : "6px 16px",
            fontWeight: 500,
            fontSize: isMobile ? 12 : 15,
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
      {showDetails && selected && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 2100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowDetails(false)}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 16,
              padding: 40,
              minWidth: 340,
              color: "#fff",
              maxWidth: 400,
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowDetails(false)}
              style={{
                position: "absolute",
                top: 18,
                right: 24,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 26,
                cursor: "pointer",
              }}
            >
              &times;
            </button>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
              Deposit Details
            </h2>
            <div style={{ color: "#d1d5db", marginBottom: 10 }}>
              <div>
                <b>Date:</b> {selected.date}
              </div>
              <div>
                <b>Amount:</b> {selected.amount.toLocaleString()} RWF
              </div>
              <div>
                <b>Method:</b> {selected.method}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDepositsTable;
