import React from "react";

type PendingRow = {
  user: string;
  amount: string;
  date: string;
  type?: string;
};

type Props = {
  data: PendingRow[];
  page: number;
  rowsPerPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onServe: (row: PendingRow) => void;
  showTypeColumn?: boolean;
};

const PendingTable: React.FC<Props> = ({
  data,
  page,
  rowsPerPage,
  total,
  onPageChange,
  onServe,
  showTypeColumn = false,
}) => {
  const totalPages = Math.ceil(total / rowsPerPage);
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}
      >
        <thead>
          <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
            <th style={{ textAlign: "left", padding: 12 }}>User</th>
            <th style={{ textAlign: "left", padding: 12 }}>Amount</th>
            <th style={{ textAlign: "left", padding: 12 }}>Date</th>
            {showTypeColumn && (
              <th style={{ textAlign: "left", padding: 12 }}>Type</th>
            )}
            <th style={{ textAlign: "left", padding: 12 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={showTypeColumn ? 5 : 4}
                style={{ color: "#94a3b8", textAlign: "center", padding: 24 }}
              >
                No pending transactions found.
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr
                key={i}
                style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
              >
                <td style={{ padding: 12 }}>{row.user}</td>
                <td style={{ padding: 12 }}>{row.amount}</td>
                <td style={{ padding: 12 }}>{row.date}</td>
                {showTypeColumn && <td style={{ padding: 12 }}>{row.type}</td>}
                <td style={{ padding: 12 }}>
                  <button
                    style={{
                      padding: "8px 18px",
                      borderRadius: 8,
                      background:
                        row.type === "Deposit" ? "#10b981" : "#7c3aed",
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: 15,
                      border: "none",
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                    onClick={() => onServe(row)}
                  >
                    {row.type === "Deposit" ? "Confirm" : "Serve"}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {/* Pagination */}
      <div style={{ display: "flex", alignItems: "center", marginTop: 24 }}>
        <span style={{ color: "#94a3b8", fontSize: 15 }}>
          Displaying {(page - 1) * rowsPerPage + 1}-
          {Math.min(page * rowsPerPage, total)} of {total}
        </span>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          style={{
            marginLeft: 16,
            background: "#23263a",
            border: "none",
            color: page === 1 ? "#64748b" : "#fff",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 18,
            cursor: page === 1 ? "not-allowed" : "pointer",
            transition: "background 0.2s",
          }}
        >
          &#60;
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          style={{
            marginLeft: 8,
            background: "#23263a",
            border: "none",
            color: page === totalPages ? "#64748b" : "#fff",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 18,
            cursor: page === totalPages ? "not-allowed" : "pointer",
            transition: "background 0.2s",
          }}
        >
          &#62;
        </button>
      </div>
    </div>
  );
};

export default PendingTable;
