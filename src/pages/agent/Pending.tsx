import React, { useState, useMemo } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import PendingTable from "../../components/agent-pending/PendingTable";
import PendingFilters from "../../components/agent-pending/PendingFilters";
import { initialPending as initialDeposits } from "../../components/agent-dashboard/PendingDepositsCard";

const initialData = [
  {
    user: "John Doe",
    amount: "120,000 rwf",
    date: "2025-06-22",
    userId: "USR#1013",
    time: "June 22, 2025 – 10:30 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    user: "Jane Hus",
    amount: "20,000 rwf",
    date: "2025-06-11",
    userId: "USR#1014",
    time: "June 11, 2025 – 11:45 AM",
    agentBalance: 350000,
    afterBalance: 330000,
  },
  {
    user: "Graham Jason",
    amount: "127,000 rwf",
    date: "2025-06-06",
    userId: "USR#1015",
    time: "June 6, 2025 – 09:20 AM",
    agentBalance: 350000,
    afterBalance: 223000,
  },
  {
    user: "Simon Peters",
    amount: "140,000 rwf",
    date: "2025-06-03",
    userId: "USR#1016",
    time: "June 3, 2025 – 14:15 PM",
    agentBalance: 350000,
    afterBalance: 210000,
  },
  {
    user: "Jaden Poter",
    amount: "180,000 rwf",
    date: "2025-06-02",
    userId: "USR#1017",
    time: "June 2, 2025 – 16:30 PM",
    agentBalance: 350000,
    afterBalance: 170000,
  },
  {
    user: "John Doe",
    amount: "110,000 rwf",
    date: "2025-06-04",
    userId: "USR#1018",
    time: "June 4, 2025 – 12:00 PM",
    agentBalance: 350000,
    afterBalance: 240000,
  },
  {
    user: "Jane Hus",
    amount: "90,000 rwf",
    date: "2025-06-13",
    userId: "USR#1019",
    time: "June 13, 2025 – 08:45 AM",
    agentBalance: 350000,
    afterBalance: 260000,
  },
  {
    user: "Graham Hus",
    amount: "340,000 rwf",
    date: "2025-06-17",
    userId: "USR#1020",
    time: "June 17, 2025 – 13:20 PM",
    agentBalance: 350000,
    afterBalance: 10000,
  },
  {
    user: "Simon Peters",
    amount: "320,000 rwf",
    date: "2025-06-24",
    userId: "USR#1021",
    time: "June 24, 2025 – 15:10 PM",
    agentBalance: 350000,
    afterBalance: 30000,
  },
  {
    user: "Jaden Peters",
    amount: "360,000 rwf",
    date: "2025-06-18",
    userId: "USR#1022",
    time: "June 18, 2025 – 17:30 PM",
    agentBalance: 350000,
    afterBalance: -10000,
  },
];

function DepositOtpModal({ open, onClose, onConfirm, details }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  if (!open) return null;
  const handleSubmit = () => {
    if (otp === "123456") {
      onConfirm();
      setOtp("");
      setError("");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };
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
          maxWidth: 400,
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
          OTP Verification
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 10 }}>
          Please enter the OTP to confirm the deposit for{" "}
          {details.user || details.name}.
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
              color: "#fff",
              fontWeight: 600,
              fontSize: 16,
              marginBottom: 10,
            }}
          >
            Deposit Details
          </div>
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
            <div style={{ fontWeight: 500 }}>
              {details.user || details.name}
            </div>
            <div>User ID</div>
            <div style={{ fontWeight: 500 }}>{details.userId}</div>
            <div>Deposit amount</div>
            <div style={{ fontWeight: 500 }}>{details.amount}</div>
            <div>Time requested</div>
            <div style={{ fontWeight: 500 }}>{details.time}</div>
            <div>Current Agent Balance</div>
            <div style={{ fontWeight: 500 }}>
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after deposit</div>
            <div style={{ fontWeight: 500 }}>
              {details.afterBalance?.toLocaleString()} rwf
            </div>
          </div>
        </div>
        <div>
          <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
            Enter OTP:
          </div>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            style={{
              width: "100%",
              borderRadius: 8,
              background: "#22396a",
              color: "#fff",
              border: "1px solid #cbd5e1",
              padding: 12,
              fontSize: 16,
              textAlign: "center",
              letterSpacing: "2px",
            }}
            maxLength={6}
          />
          {error && (
            <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
              {error}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "1.5px solid #cbd5e1",
              color: "#cbd5e1",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              background: "#10b981",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Verify & Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function WithdrawalOtpModal({ open, onClose, onConfirm, details }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  if (!open) return null;
  const handleSubmit = () => {
    if (otp === "123456") {
      onConfirm();
      setOtp("");
      setError("");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };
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
          maxWidth: 400,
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
          OTP Verification
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 10 }}>
          Please enter the OTP to serve the withdrawal for{" "}
          {details.user || details.name}.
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
              color: "#fff",
              fontWeight: 600,
              fontSize: 16,
              marginBottom: 10,
            }}
          >
            Withdrawal Details
          </div>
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
            <div style={{ fontWeight: 500 }}>
              {details.user || details.name}
            </div>
            <div>User ID</div>
            <div style={{ fontWeight: 500 }}>{details.userId}</div>
            <div>Withdrawal amount</div>
            <div style={{ fontWeight: 500 }}>{details.amount}</div>
            <div>Time requested</div>
            <div style={{ fontWeight: 500 }}>{details.time}</div>
            <div>Current Agent Balance</div>
            <div style={{ fontWeight: 500 }}>
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div style={{ fontWeight: 500 }}>
              {details.afterBalance?.toLocaleString()} rwf
            </div>
          </div>
        </div>
        <div>
          <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
            Enter OTP:
          </div>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            style={{
              width: "100%",
              borderRadius: 8,
              background: "#22396a",
              color: "#fff",
              border: "1px solid #cbd5e1",
              padding: 12,
              fontSize: 16,
              textAlign: "center",
              letterSpacing: "2px",
            }}
            maxLength={6}
          />
          {error && (
            <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
              {error}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "1.5px solid #cbd5e1",
              color: "#cbd5e1",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              background: "#6366f1",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Verify & Serve
          </button>
        </div>
      </div>
    </div>
  );
}

const Pending: React.FC = () => {
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [page, setPage] = useState(1);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [withdrawalModalOpen, setWithdrawalModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null); // NEW
  const rowsPerPage = 10;

  const combinedData = [
    ...initialData.map((item) => ({ ...item, type: "Withdrawal" })),
    ...initialDeposits.map((item) => ({
      user: item.name,
      amount: item.amount,
      date: item.time.split(" – ")[0],
      userId: item.userId,
      time: item.time,
      agentBalance: item.agentBalance,
      afterBalance: item.afterBalance,
      type: "Deposit",
    })),
  ];

  // Filtering logic
  const filtered = useMemo(() => {
    return combinedData.filter((row) => {
      const matchesSearch = row.user
        .toLowerCase()
        .includes(search.toLowerCase());
      const afterStart = !dateRange.start || row.date >= dateRange.start;
      const beforeEnd = !dateRange.end || row.date <= dateRange.end;
      const matchesType = typeFilter ? row.type === typeFilter : true;
      return matchesSearch && afterStart && beforeEnd && matchesType;
    });
  }, [search, dateRange, typeFilter]);

  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  React.useEffect(() => {
    setPage(1);
  }, [search, dateRange]);

  const handleServe = (row: any) => {
    setSelected(row);
    if (row.type === "Deposit") setDepositModalOpen(true);
    else setWithdrawalModalOpen(true);
  };
  const handleDepositModalClose = () => {
    setDepositModalOpen(false);
    setSelected(null);
  };
  const handleWithdrawalModalClose = () => {
    setWithdrawalModalOpen(false);
    setSelected(null);
  };
  const handleDepositModalConfirm = () => {
    // Remove the confirmed deposit from the list (update data as needed)
    // In a real app, update backend here
    alert(
      `Deposit confirmed successfully for ${selected.user || selected.name}!`
    );
    setDepositModalOpen(false);
    setSelected(null);
  };
  const handleWithdrawalModalConfirm = () => {
    // Remove the served withdrawal from the list (update data as needed)
    // In a real app, update backend here
    alert(
      `Withdrawal served successfully for ${selected.user || selected.name}!`
    );
    setWithdrawalModalOpen(false);
    setSelected(null);
  };

  return (
    <>
      <DepositOtpModal
        open={depositModalOpen}
        onClose={handleDepositModalClose}
        onConfirm={handleDepositModalConfirm}
        details={selected || {}}
      />
      <WithdrawalOtpModal
        open={withdrawalModalOpen}
        onClose={handleWithdrawalModalClose}
        onConfirm={handleWithdrawalModalConfirm}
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
                Pending Transactions
              </h2>
              <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <button
                  onClick={() => setTypeFilter("Withdrawal")}
                  style={{
                    padding: "10px 24px",
                    background:
                      typeFilter === "Withdrawal" ? "#2563eb" : "#23263a",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: "pointer",
                    boxShadow:
                      typeFilter === "Withdrawal"
                        ? "0 2px 8px #2563eb33"
                        : undefined,
                    transition: "background 0.2s, box-shadow 0.2s",
                  }}
                >
                  View Pending Withdrawals
                </button>
                <button
                  onClick={() => setTypeFilter("Deposit")}
                  style={{
                    padding: "10px 24px",
                    background:
                      typeFilter === "Deposit" ? "#10b981" : "#23263a",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: "pointer",
                    boxShadow:
                      typeFilter === "Deposit"
                        ? "0 2px 8px #10b98133"
                        : undefined,
                    transition: "background 0.2s, box-shadow 0.2s",
                  }}
                >
                  View Pending Deposits
                </button>
                <button
                  onClick={() => setTypeFilter(null)}
                  style={{
                    padding: "10px 24px",
                    background: !typeFilter ? "#334155" : "#23263a",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                >
                  Show All
                </button>
              </div>
            <PendingFilters
              search={search}
              onSearchChange={setSearch}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
            />
            <PendingTable
              data={paged}
              page={page}
              rowsPerPage={rowsPerPage}
              total={filtered.length}
              onPageChange={setPage}
              onServe={handleServe}
                showTypeColumn={true}
            />
          </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Pending;
