import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
dayjs.extend(isSameOrBefore);
import React, { useState, useMemo } from "react";
import InterestPayoutTable from "../../components/company-interest-payout/InterestPayoutTable";
import InterestPayoutDetailModal from "../../components/company-interest-payout/InterestPayoutDetailModal";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
dayjs.extend(isSameOrAfter);
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import RecentTransactionsPanel from "../../components/company-dashboard/RecentTransactionsPanel";
import type {
  InterestPayoutCycle} from "../../types/InterestPayout";

// Mock data
const mockCycles: InterestPayoutCycle[] = [
  {
    id: "c1",
    period: "Jan–Mar 2024",
    shareName: "Share 1",
    investorsCount: 12,
    totalPaid: 120000,
    payoutDate: "2024-04-01T10:00:00Z",
    status: "Completed",
    investors: [
      {
        id: "i1",
        name: "John Doe",
        amountInvested: 10000,
        interestRate: 0.15,
        interestPaid: 3750,
        wallet: "Main Wallet",
        dateCredited: "2024-04-01T10:00:00Z",
        status: "success",
      },
      {
        id: "i2",
        name: "Jane Smith",
        amountInvested: 20000,
        interestRate: 0.15,
        interestPaid: 7500,
        wallet: "Main Wallet",
        dateCredited: "2024-04-01T10:00:00Z",
        status: "success",
      },
    ],
  },
  {
    id: "c2",
    period: "Apr–Jun 2024",
    shareName: "Share 2",
    investorsCount: 8,
    totalPaid: 80000,
    payoutDate: "2024-07-01T10:00:00Z",
    status: "Scheduled",
    investors: [
      {
        id: "i3",
        name: "Alex Kim",
        amountInvested: 15000,
        interestRate: 0.12,
        interestPaid: 2250,
        wallet: "Main Wallet",
        dateCredited: "2024-07-01T10:00:00Z",
        status: "pending",
      },
    ],
  },
  {
    id: "c3",
    period: "Jan–Mar 2024",
    shareName: "Share 3",
    investorsCount: 5,
    totalPaid: 50000,
    payoutDate: "2024-04-01T10:00:00Z",
    status: "Failed",
    investors: [
      {
        id: "i4",
        name: "Chris Lee",
        amountInvested: 10000,
        interestRate: 0.18,
        interestPaid: 4500,
        wallet: "Main Wallet",
        dateCredited: "2024-04-01T10:00:00Z",
        status: "failed",
      },
    ],
  },
];

const shareOptions = ["Share 1", "Share 2", "Share 3"];
const statusOptions = ["Completed", "Scheduled", "Failed"];

const InterestPayout: React.FC = () => {
  // Table filters
  const [filters, setFilters] = useState({
    share: "",
    dateRange: { start: "", end: "" },
    status: "",
  });
  // Modal state
  const [showDetail, setShowDetail] = useState(false);
  const [selectedCycle, setSelectedCycle] =
    useState<InterestPayoutCycle | null>(null);
  // Manual payout modal state (not implemented yet)
  // const [showTriggerModal, setShowTriggerModal] = useState(false);

  // Filtered cycles
  const filteredCycles = useMemo(() => {
    return mockCycles.filter((cycle) => {
      const shareMatch = !filters.share || cycle.shareName === filters.share;
      const afterStart =
        !filters.dateRange.start ||
        dayjs(cycle.payoutDate).isSameOrAfter(
          dayjs(filters.dateRange.start),
          "day"
        );
      const beforeEnd =
        !filters.dateRange.end ||
        dayjs(cycle.payoutDate).isSameOrBefore(
          dayjs(filters.dateRange.end),
          "day"
        );
      const statusMatch = !filters.status || cycle.status === filters.status;
      return shareMatch && afterStart && beforeEnd && statusMatch;
    });
  }, [filters]);

  // Stat card values
  const nextPayoutCycle = mockCycles.find((c) => c.status === "Scheduled");
  const lastPayoutCycle = mockCycles.find((c) => c.status === "Completed");
  const totalInterestDue = nextPayoutCycle ? nextPayoutCycle.totalPaid : 0;
  const investorsAffected = nextPayoutCycle
    ? nextPayoutCycle.investorsCount
    : 0;

  const payoutCards: StatCardData[] = [
    {
      title: "Next Payout Amount",
      value: `RWF ${totalInterestDue.toLocaleString()}`,
      change: "+2.0%",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Investors Affected",
      value: investorsAffected.toString(),
      change: "+1.1%",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Last Payout Amount",
      value: lastPayoutCycle
        ? `RWF ${lastPayoutCycle.totalPaid.toLocaleString()}`
        : "N/A",
      change: "+1.5%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Total Cycles",
      value: mockCycles.length.toString(),
      change: "",
      isPositive: true,
      chartColor: "#fbbf24",
    },
  ];

  // Handlers
  const handleView = (cycle: InterestPayoutCycle) => {
    setSelectedCycle(cycle);
    setShowDetail(true);
  };
  const handleRetry = (cycle: InterestPayoutCycle) => {
    alert(`Retry payout for ${cycle.period} - ${cycle.shareName}`);
  };
  const handleCloseDetail = () => {
    setShowDetail(false);
    setSelectedCycle(null);
  };
  const handleTriggerPayout = () => {
    alert("Trigger payout now (manual option)");
  };

  return (
    <div style={{ padding: 32 }}>
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 28,
        }}
      >
        Interest Payouts
      </h1>
      <button
        style={{
          marginBottom: 24,
          padding: "10px 24px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontWeight: 600,
          fontSize: 16,
          cursor: "pointer",
        }}
        onClick={handleTriggerPayout}
      >
        Trigger Manual Payout
      </button>
      <StatCards cards={payoutCards} />
      {/* Table & Filters */}
      <div
        style={{
          background: "#23263a",
          borderRadius: 14,
          padding: 24,
          minHeight: 320,
          marginBottom: 32,
        }}
      >
        <InterestPayoutTable
          cycles={filteredCycles}
          filters={filters}
          onFilterChange={setFilters}
          shareOptions={shareOptions}
          statusOptions={statusOptions}
          onView={handleView}
          onRetry={handleRetry}
        />
      </div>
      {/* Recent Transactions Panel */}
      <RecentTransactionsPanel
        transactions={[
          {
            user: "Alex M.",
            amount: 50000,
            share: "Inzozi Motors",
            date: "2025-07-10",
          },
          {
            user: "Diane K.",
            amount: 75000,
            share: "GreenEnergy",
            date: "2025-07-08",
          },
          {
            user: "John S.",
            amount: 100000,
            share: "Saka Microtech",
            date: "2025-07-05",
          },
          {
            user: "Sarah L.",
            amount: 60000,
            share: "Inzozi Motors",
            date: "2025-07-03",
          },
          {
            user: "Mike R.",
            amount: 45000,
            share: "GreenEnergy",
            date: "2025-07-01",
          },
        ]}
      />
      {/* Detail Modal */}
      {showDetail && selectedCycle && (
        <InterestPayoutDetailModal
          cyclePeriod={selectedCycle.period}
          shareName={selectedCycle.shareName}
          investors={selectedCycle.investors}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
};

export default InterestPayout;
