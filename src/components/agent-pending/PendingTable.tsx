import React from "react";

type PendingRow = {
  user: string;
  userId: string;
  amount: string;
  date: string;
  time: string;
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
    <div className="w-full overflow-x-auto">
      <table className="min-w-[900px] w-full border-collapse text-xs md:text-sm">
        <thead>
          <tr className="text-white font-semibold text-base border-b border-slate-700">
            <th className="text-left px-3 py-2">User</th>
            <th className="text-left px-3 py-2">User ID</th>
            <th className="text-left px-3 py-2">Amount</th>
            <th className="text-left px-3 py-2">Date</th>
            <th className="text-left px-3 py-2">Time</th>
            {showTypeColumn && <th className="text-left px-3 py-2">Type</th>}
            <th className="text-left px-3 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={showTypeColumn ? 7 : 6}
                className="text-slate-400 text-center py-6"
              >
                No pending transactions found.
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} className="border-t border-slate-700 text-slate-200">
                <td className="px-3 py-2">{row.user}</td>
                <td className="px-3 py-2">{row.userId}</td>
                <td className="px-3 py-2">{row.amount}</td>
                <td className="px-3 py-2">{row.date}</td>
                <td className="px-3 py-2">{row.time}</td>
                {showTypeColumn && <td className="px-3 py-2">{row.type}</td>}
                <td className="px-3 py-2">
                  <button
                    className={`px-4 py-2 rounded font-semibold text-xs md:text-sm transition-colors duration-200 focus:outline-none ${
                      row.type === "Deposit" ? "bg-green-500" : "bg-violet-600"
                    } text-white`}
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
      <div className="flex items-center mt-6">
        <span className="text-slate-400 text-sm">
          Displaying {(page - 1) * rowsPerPage + 1}-
          {Math.min(page * rowsPerPage, total)} of {total}
        </span>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`ml-4 bg-slate-800 rounded px-3 py-1 text-lg transition-colors duration-200 ${
            page === 1
              ? "text-slate-500 cursor-not-allowed"
              : "text-white cursor-pointer"
          }`}
        >
          &#60;
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={`ml-2 bg-slate-800 rounded px-3 py-1 text-lg transition-colors duration-200 ${
            page === totalPages
              ? "text-slate-500 cursor-not-allowed"
              : "text-white cursor-pointer"
          }`}
        >
          &#62;
        </button>
      </div>
    </div>
  );
};

export default PendingTable;
