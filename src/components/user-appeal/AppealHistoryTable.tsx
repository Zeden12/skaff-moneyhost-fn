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
    <div className="bg-[#23263a] rounded-xl p-2 md:p-6 border border-[#334155] mt-4 w-full md:max-w-full md:mx-0 max-w-xs mx-auto overflow-x-auto md:overflow-x-visible">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <h3 className="text-white text-lg font-semibold">Appeal History</h3>
        <div className="flex gap-2 flex-wrap">
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
            className="bg-[#181c2f] text-white border border-[#334155] rounded-lg px-3 py-2 text-base"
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
            className="bg-[#181c2f] text-white border border-[#334155] rounded-lg px-3 py-2 text-base"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
      <table className="w-full text-slate-300 border-collapse text-sm">
        <thead>
          <tr className="text-slate-400 font-medium text-base">
            <th className="text-left p-2">Date</th>
            <th className="text-left p-2">Type</th>
            <th className="text-left p-2">Subject</th>
            <th className="text-left p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((a) => (
            <tr key={a.id} className="border-t border-[#334155]">
              <td className="p-2 whitespace-nowrap">{a.date}</td>
              <td className="p-2 whitespace-nowrap">{a.type}</td>
              <td className="p-2 whitespace-nowrap">{a.subject}</td>
              <td className="p-2 whitespace-nowrap">{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-4 flex-wrap">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className={`bg-[#181c2f] border border-[#334155] rounded-md px-2 py-1 font-medium text-sm md:text-base transition-colors ${
            page === 1
              ? "text-slate-500 cursor-not-allowed"
              : "text-white hover:bg-[#23263a] cursor-pointer"
          }`}
        >
          Prev
        </button>
        <span className="text-white mx-1 md:mx-2 text-sm md:text-base">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className={`bg-[#181c2f] border border-[#334155] rounded-md px-2 py-1 font-medium text-sm md:text-base transition-colors ${
            page === totalPages
              ? "text-slate-500 cursor-not-allowed"
              : "text-white hover:bg-[#23263a] cursor-pointer"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AppealHistoryTable;
