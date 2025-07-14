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
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.35)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#22396a",
          borderRadius: 14,
          padding: 32,
          minWidth: 320,
          maxWidth: 500,
          width: "95vw",
          boxShadow: "0 4px 32px 0 rgba(0,0,0,0.18)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: 22,
            marginBottom: 2,
          }}
        >
          Appeal Details
        </div>
        <div
          style={{
            background: "#181c2f",
            borderRadius: 10,
            padding: 18,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              rowGap: 8,
              columnGap: 12,
              fontSize: 14,
              color: "#cbd5e1",
            }}
          >
            <div>User Name</div>
            <div style={{ fontWeight: 500 }}>{details.user}</div>
            <div>User ID</div>
            <div style={{ fontWeight: 500 }}>{details.userId}</div>
            <div>Withdrawal amount</div>
            <div style={{ fontWeight: 500 }}>{details.amount}</div>
            <div>Date of withdrawal</div>
            <div style={{ fontWeight: 500 }}>{details.date}</div>
            <div>Time of withdrawal</div>
            <div style={{ fontWeight: 500 }}>{details.time}</div>
            <div>Issue reported</div>
            <div style={{ fontWeight: 500 }}>{details.issue}</div>
            <div>Appeal status</div>
            <div style={{ fontWeight: 500 }}>{details.status}</div>
            <div>Current Agent Balance</div>
            <div style={{ fontWeight: 500 }}>
              {details.agentBalance.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div style={{ fontWeight: 500 }}>
              {details.afterBalance.toLocaleString()} rwf
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
              Issue Description:
            </div>
            <div
              style={{
                background: "#22396a",
                borderRadius: 8,
                padding: 12,
                fontSize: 14,
                color: "#cbd5e1",
                lineHeight: 1.5,
              }}
            >
              {details.description}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "#7c3aed",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const Appeal: React.FC = () => {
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

  const handleDetailsModalClose = () => {
    setDetailsModalOpen(false);
    setSelected(null);
  };

  return (
    <>
      <AppealDetailsModal
        open={detailsModalOpen}
        onClose={handleDetailsModalClose}
        details={selected || {}}
      />
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          width: "100vw",
          background: "#0f172a",
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
          }}
        >
          <Header />
          <div style={{ padding: 32, width: "100%", boxSizing: "border-box" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto" }}>
              <h2
                style={{
                  color: "#fff",
                  fontSize: 32,
                  fontWeight: 700,
                  marginBottom: 32,
                }}
              >
                Flagged Withdrawals
              </h2>
              <AppealFilters
                search={search}
                onSearchChange={setSearch}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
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
        </main>
      </div>
    </>
  );
};

export default Appeal;
