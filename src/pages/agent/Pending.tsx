import React, { useState, useMemo } from "react";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import PendingTable from "../../components/agent-pending/PendingTable";
import PendingFilters from "../../components/agent-pending/PendingFilters";
import { useQuery } from "@tanstack/react-query";
import { getAgentPendingDeposits, approveDeposit } from "../../api/deposit";
import { getAgentPendingWithdrawals, approveWithdrawal } from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { toast } from "sonner";

function DepositOtpModal({ open, onClose, onConfirm, details }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  if (!open) return null;
        const handleSubmit = async () => {
          if (!otp) {
            setError("Please enter the OTP.");
            return;
          }
          try {
            // verify OTP with backend
            await verifyOtp('general', otp);
            onConfirm(otp);
            setOtp("");
            setError("");
          } catch (err: any) {
            console.error('OTP verification failed:', err);
            toast.error(err?.response?.data?.message || 'Invalid OTP. Please try again.');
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
  const handleSubmit = async () => {
    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }
    try {
      // verify withdrawal OTP
      await verifyOtp('withdrawal', otp);
      onConfirm(otp);
      setOtp("");
      setError("");
    } catch (err: any) {
      console.error('OTP verification failed:', err);
      toast.error(err?.response?.data?.message || 'Invalid OTP. Please try again.');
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

  // Fetch pending deposits and withdrawals
  const depositQuery = useQuery(
    ["agentPendingDeposits", page],
    () => getAgentPendingDeposits(page, rowsPerPage),
    { keepPreviousData: true }
  );
  const withdrawalQuery = useQuery(
    ["agentPendingWithdrawals", page],
    () => getAgentPendingWithdrawals(page, rowsPerPage),
    { keepPreviousData: true }
  );

  // Extract items from API responses
  const depositItems = depositQuery.data?.data.deposits || [];
  const withdrawalItems = withdrawalQuery.data?.data.data || [];

  const combinedData = [
    ...withdrawalItems.map((item: any) => ({
      user: item.userId?.firstName
        ? `${item.userId.firstName} ${item.userId.lastName}`
        : item.companyId?.name || 'Unknown',
      amount: `${item.amount.toLocaleString()} rwf`,
      date: new Date(item.createdAt).toLocaleDateString(),
      userId: item.userId ? item.userId._id : item.companyId?._id,
      time: `${new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} – ${new Date(item.createdAt).toLocaleTimeString('en-US')}`,
      type: "Withdrawal",
      id: item._id,
    })),
    ...depositItems.map((item: any) => ({
      user: item.userId?.firstName
        ? `${item.userId.firstName} ${item.userId.lastName}`
        : item.companyId?.name || 'Unknown',
      amount: `${item.amount.toLocaleString()} rwf`,
      date: new Date(item.createdAt).toLocaleDateString(),
      userId: item.userId ? item.userId._id : item.companyId?._id,
      time: `${new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} – ${new Date(item.createdAt).toLocaleTimeString('en-US')}`,
      type: "Deposit",
      id: item._id,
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

  // Serve pending transaction: generate OTP for deposits then open modal
  const handleServe = async (row: any) => {
    try {
      if (row.type === "Deposit") {
        // trigger OTP generation for deposit approval
        await generateOtp('general');
        toast.success('OTP sent for deposit confirmation');
        setSelected(row);
        setDepositModalOpen(true);
      } else {
        // trigger OTP generation for withdrawal approval
        await generateOtp('withdrawal');
        toast.success('OTP sent for withdrawal confirmation');
        setSelected(row);
        setWithdrawalModalOpen(true);
      }
    } catch (error: any) {
  console.error('Error generating OTP:', error);
  toast.error(error?.response?.data?.message || 'Failed to generate OTP');
    }
  };
  const handleDepositModalClose = () => {
    setDepositModalOpen(false);
    setSelected(null);
  };
  const handleWithdrawalModalClose = () => {
    setWithdrawalModalOpen(false);
    setSelected(null);
  };
  // Approve deposit with OTP and refresh list
  const handleDepositModalConfirm = async (otp: string) => {
    try {
      await approveDeposit(selected.id, otp);
      // Refetch pending deposits
      await depositQuery.refetch();
      toast.success(`Deposit confirmed successfully for ${selected.user}!`);
    } catch (error: any) {
      console.error('Error approving deposit:', error);
      toast.error(error?.response?.data?.message || 'Failed to confirm deposit');
    } finally {
      setDepositModalOpen(false);
      setSelected(null);
    }
  };
  const handleWithdrawalModalConfirm = async (otp: string) => {
    try {
      await approveWithdrawal(selected.id, otp);
      await withdrawalQuery.refetch();
      toast.success(`Withdrawal served successfully for ${selected.user || selected.name}!`);
    } catch (error: any) {
      console.error('Error approving withdrawal:', error);
      toast.error(error?.response?.data?.message || 'Failed to confirm withdrawal');
    } finally {
      setWithdrawalModalOpen(false);
      setSelected(null);
    }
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
