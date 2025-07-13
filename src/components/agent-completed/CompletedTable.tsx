import React from "react";

type CompletedRow = {
  user: string;
  amount: string;
  requested: string;
  completed: string;
  status: string;
};

type Props = {
  data: CompletedRow[];
  page: number;
  rowsPerPage: number;
  total: number;
  onPageChange: (page: number) => void;
};

const CompletedTable: React.FC<Props> = ({
  data,
  page,
  rowsPerPage,
  total,
  onPageChange,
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
            <th style={{ textAlign: "left", padding: 12 }}>Requested on</th>
            <th style={{ textAlign: "left", padding: 12 }}>Completed on</th>
            <th style={{ textAlign: "left", padding: 12 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{ color: "#94a3b8", textAlign: "center", padding: 24 }}
              >
                No completed withdrawals found.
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
                <td style={{ padding: 12 }}>{row.requested}</td>
                <td style={{ padding: 12 }}>{row.completed}</td>
                <td style={{ padding: 12, color: "#10b981", fontWeight: 600 }}>
                  {row.status}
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

export default CompletedTable;
