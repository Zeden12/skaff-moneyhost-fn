import React, { useState, useMemo } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import AppealTable from "../../components/agent-appeal/AppealTable";
import AppealFilters from "../../components/agent-appeal/AppealFilters";

const initialData = [
  {
    user: "John Doe",
    amount: "120,000 rwf",
    date: "2025-06-22",
    issue: "Not received",
    status: "Pending review",
    userId: "USR#1013",
    time: "June 22, 2025 – 10:30 AM",
    description:
      "User claims they did not receive the withdrawal amount in their account despite the transaction showing as completed.",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    user: "Jane Hus",
    amount: "20,000 rwf",
    date: "2025-06-11",
    issue: "Incorrect amount",
    status: "Pending review",
    userId: "USR#1014",
    time: "June 11, 2025 – 11:45 AM",
    description:
      "User received 15,000 rwf instead of the requested 20,000 rwf. There's a discrepancy of 5,000 rwf.",
    agentBalance: 350000,
    afterBalance: 330000,
  },
  {
    user: "Graham Jason",
    amount: "127,000 rwf",
    date: "2025-06-06",
    issue: "Not received",
    status: "Under investigation",
    userId: "USR#1015",
    time: "June 6, 2025 – 09:20 AM",
    description:
      "User has provided bank statements showing no incoming transaction. System shows withdrawal was processed.",
    agentBalance: 350000,
    afterBalance: 223000,
  },
  {
    user: "Simon Peters",
    amount: "140,000 rwf",
    date: "2025-06-03",
    issue: "Incorrect amount",
    status: "Pending review",
    userId: "USR#1016",
    time: "June 3, 2025 – 14:15 PM",
    description:
      "User expected 140,000 rwf but received 130,000 rwf. Missing 10,000 rwf from the transaction.",
    agentBalance: 350000,
    afterBalance: 210000,
  },
  {
    user: "Jaden Poter",
    amount: "180,000 rwf",
    date: "2025-06-02",
    issue: "Incorrect amount",
    status: "Under investigation",
    userId: "USR#1017",
    time: "June 2, 2025 – 16:30 PM",
    description:
      "User claims they only received 170,000 rwf instead of the full 180,000 rwf amount.",
    agentBalance: 350000,
    afterBalance: 170000,
  },
  {
    user: "John Doe",
    amount: "110,000 rwf",
    date: "2025-06-04",
    issue: "Incorrect amount",
    status: "Resolved",
    userId: "USR#1018",
    time: "June 4, 2025 – 12:00 PM",
    description:
      "Issue was resolved by processing the missing 5,000 rwf. User confirmed receipt of full amount.",
    agentBalance: 350000,
    afterBalance: 240000,
  },
  {
    user: "Jane Hus",
    amount: "90,000 rwf",
    date: "2025-06-13",
    issue: "Not received",
    status: "Pending review",
    userId: "USR#1019",
    time: "June 13, 2025 – 08:45 AM",
    description:
      "User reports no transaction in their bank account despite withdrawal being marked as completed.",
    agentBalance: 350000,
    afterBalance: 260000,
  },
  {
    user: "Graham Hus",
    amount: "340,000 rwf",
    date: "2025-06-17",
    issue: "Incorrect amount",
    status: "Pending review",
    userId: "USR#1020",
    time: "June 17, 2025 – 13:20 PM",
    description:
      "User received 320,000 rwf instead of 340,000 rwf. Missing 20,000 rwf from the transaction.",
    agentBalance: 350000,
    afterBalance: 10000,
  },
  {
    user: "Simon Peters",
    amount: "320,000 rwf",
    date: "2025-06-24",
    issue: "Not received",
    status: "Under investigation",
    userId: "USR#1021",
    time: "June 24, 2025 – 15:10 PM",
    description:
      "User has provided evidence that no funds were received. Transaction may have failed silently.",
    agentBalance: 350000,
    afterBalance: 30000,
  },
  {
    user: "Jaden Peters",
    amount: "360,000 rwf",
    date: "2025-06-18",
    issue: "Not received",
    status: "Under investigation",
    userId: "USR#1022",
    time: "June 18, 2025 – 17:30 PM",
    description:
      "User claims the withdrawal was never processed despite the system showing it as completed.",
    agentBalance: 350000,
    afterBalance: -10000,
  },
];

function AppealDetailsModal({ open, onClose, details }: any) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-[#22396a] rounded-xl p-6 min-w-[320px] max-w-[500px] w-[95vw] shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-xl mb-1">Appeal Details</div>
        <div className="bg-[#181c2f] rounded-lg p-4 mb-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2 text-[14px] text-slate-300">
            <div>User Name</div>
            <div className="font-medium">{details.user}</div>
            <div>User ID</div>
            <div className="font-medium">{details.userId}</div>
            <div>Withdrawal amount</div>
            <div className="font-medium">{details.amount}</div>
            <div>Date of withdrawal</div>
            <div className="font-medium">{details.date}</div>
            <div>Time of withdrawal</div>
            <div className="font-medium">{details.time}</div>
            <div>Issue reported</div>
            <div className="font-medium">{details.issue}</div>
            <div>Appeal status</div>
            <div className="font-medium">{details.status}</div>
            {/* <div>Current Agent Balance</div>
            <div className="font-medium">
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div className="font-medium">
              {details.afterBalance?.toLocaleString()} rwf
            </div> */}
          </div>
          <div className="mt-4">
            <div className="text-slate-300 text-[13px] mb-1.5">
              Issue Description:
            </div>
            <div className="bg-[#22396a] rounded-md p-3 text-[14px] text-slate-300 leading-relaxed">
              {details.description}
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-violet-600 hover:bg-violet-700 border-none text-white rounded-lg py-2 px-6 font-bold text-[15px] cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const Appeal: React.FC = () => {
  const handleDetailsModalClose = () => {
    setDetailsModalOpen(false);
    setSelected(null);
  };
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [page, setPage] = useState(1);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const rowsPerPage = 10;

  // Filtering logic
  const filtered = useMemo(() => {
    return initialData.filter((row) => {
      const matchesSearch = row.user
        .toLowerCase()
        .includes(search.toLowerCase());
      const afterStart = !dateRange.start || row.date >= dateRange.start;
      const beforeEnd = !dateRange.end || row.date <= dateRange.end;
      return matchesSearch && afterStart && beforeEnd;
    });
  }, [search, dateRange]);

  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  React.useEffect(() => {
    setPage(1);
  }, [search, dateRange]);

  const handleViewAppeal = (row: any) => {
    setSelected(row);
    setDetailsModalOpen(true);
  };

  return (
    <>
      <AppealDetailsModal
        open={detailsModalOpen}
        onClose={handleDetailsModalClose}
        details={selected || {}}
      />
      <div className="flex min-h-screen w-full bg-slate-900">
        <Sidebar />
        <main className="flex-1 flex flex-col min-h-screen transition-all duration-200 md:ml-[10px] md:pl-0 pl-0">
          <Header />
          <div className="flex flex-col gap-6 p-4 lg:p-6 w-full max-w-6xl mx-auto">
            <h2 className="text-white text-2xl sm:text-3xl font-bold mb-6">
              Flagged Withdrawals
            </h2>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
              <AppealFilters
                search={search}
                onSearchChange={setSearch}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
            </div>
             <div className="overflow-x-auto w-full sm:w-auto">
                <div className="min-w-[350px] max-w-xs sm:max-w-full">
              <AppealTable
                data={paged}
                page={page}
                rowsPerPage={rowsPerPage}
                total={filtered.length}
                onPageChange={setPage}
                onViewAppeal={handleViewAppeal}
              />
            </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Appeal;
