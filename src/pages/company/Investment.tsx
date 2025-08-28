import React, { useState, useMemo } from "react";
import InvestmentsTable from "../../components/company-investments/InvestmentsTable";
import InvestmentsFilters from "../../components/company-investments/InvestmentsFilters";
// import StatCard from "../../components/company-common/StatCard";
import InvestmentDetailModal from "../../components/company-investments/InvestmentDetailModal";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";

// Investment type
interface Investment {
  id: string;
  investor: string;
  email: string;
  shareName: string;
  amountInvested: number;
  sharesOwned: number;
  dateInvested: string;
  interestEarned: number;
  nextPayout: string | null;
  status: string;
}

// Mock data for investments and shares
const mockInvestments: Investment[] = [
  {
    id: "1",
    investor: "John Doe",
    email: "john@example.com",
    shareName: "Share 1",
    amountInvested: 50000,
    sharesOwned: 5,
    dateInvested: "2024-06-01T10:00:00Z",
    interestEarned: 1500,
    nextPayout: "2024-09-01T00:00:00Z",
    status: "active",
  },
  {
    id: "2",
    investor: "Jane Smith",
    email: "jane@example.com",
    shareName: "Share 2",
    amountInvested: 100000,
    sharesOwned: 10,
    dateInvested: "2024-05-15T14:30:00Z",
    interestEarned: 3000,
    nextPayout: "2024-09-01T00:00:00Z",
    status: "completed",
  },
  {
    id: "3",
    investor: "Alex Kim",
    email: "alex@example.com",
    shareName: "Share 1",
    amountInvested: 20000,
    sharesOwned: 2,
    dateInvested: "2024-06-10T09:00:00Z",
    interestEarned: 600,
    nextPayout: null,
    status: "active",
  },
];

const mockShares = [
  { id: "1", name: "Share 1" },
  { id: "2", name: "Share 2" },
  { id: "3", name: "Share 3" },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Investment: React.FC = () => {
  const [investments] = useState<Investment[]>(mockInvestments);
  const [filters, setFilters] = useState({
    search: "",
    share: "",
    dateRange: { start: "", end: "" },
    status: "",
  });
  const [selectedInvestment, setSelectedInvestment] =
    useState<Investment | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredInvestments = useMemo(() => {
    return investments.filter((inv) => {
      const searchMatch =
        filters.search === "" ||
        inv.investor.toLowerCase().includes(filters.search.toLowerCase()) ||
        inv.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        inv.shareName.toLowerCase().includes(filters.search.toLowerCase());
      const shareMatch = !filters.share || inv.shareName === filters.share;
      const statusMatch = !filters.status || inv.status === filters.status;
      const afterStart =
        !filters.dateRange.start ||
        new Date(inv.dateInvested) >= new Date(filters.dateRange.start);
      const beforeEnd =
        !filters.dateRange.end ||
        new Date(inv.dateInvested) <= new Date(filters.dateRange.end);
      return (
        searchMatch && shareMatch && statusMatch && afterStart && beforeEnd
      );
    });
  }, [investments, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredInvestments.length / pageSize) || 1;
  const paginatedInvestments = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredInvestments.slice(start, start + pageSize);
  }, [filteredInvestments, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalInvested = investments.reduce(
    (sum, i) => sum + i.amountInvested,
    0
  );
  const totalInvestors = new Set(investments.map((i) => i.email)).size;
  const totalSharesSold = investments.reduce(
    (sum, i) => sum + i.sharesOwned,
    0
  );
  const nextPayout = investments.reduce((next, i) => {
    if (!i.nextPayout) return next;
    const payoutDate = new Date(i.nextPayout);
    if (!next || payoutDate < next) return payoutDate;
    return next;
  }, null as Date | null);

  const investmentCards: StatCardData[] = [
    {
      title: "Total Invested",
      value: `RWF ${totalInvested.toLocaleString()}`,
      change: "+2.5%",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Investors",
      value: totalInvestors.toLocaleString(),
      change: "+1.2%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Total Shares Sold",
      value: totalSharesSold.toLocaleString(),
      change: "+1.8%",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Next Payout",
      value: nextPayout ? nextPayout.toLocaleDateString() : "N/A",
      change: "",
      isPositive: true,
      chartColor: "#fbbf24",
    },
  ];

  // Handlers
  const handleView = (investment: Investment) => {
    setSelectedInvestment(investment);
    setShowDetail(true);
  };

  // Layout styles
  const containerStyle: React.CSSProperties = {
    padding: 16,
    background: "#181c2f",
    minHeight: "100vh",
    boxSizing: "border-box",
  };
  // Reduce header font size
  const headerStyle: React.CSSProperties = {
    color: "#fff",
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 18,
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Investments</h1>
      <StatCards cards={investmentCards} />
      <div
        style={{
          background: "#23263a",
          border: "1.5px solid #334155",
          borderRadius: 14,
          padding: 24,
          marginBottom: 32,
        }}
      >
        <InvestmentsFilters
          onFilter={setFilters}
          shares={mockShares}
          statusOptions={["active", "completed"]}
        />
        <div style={{ width: "100%", overflowX: "auto" }}>
          <InvestmentsTable
            investments={paginatedInvestments}
            onView={handleView}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
            marginTop: 24,
          }}
        >
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              border: "none",
              background: page === 1 ? "#334155" : "#2563eb",
              color: "#fff",
              cursor: page === 1 ? "not-allowed" : "pointer",
              fontWeight: 600,
              minWidth: 48,
              transition: "background 0.2s",
            }}
          >
            Prev
          </button>
          <span
            style={{
              color: "#cbd5e1",
              fontWeight: 600,
              fontSize: 15,
              minWidth: 80,
              textAlign: "center",
            }}
          >
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              border: "none",
              background: page === totalPages ? "#334155" : "#2563eb",
              color: "#fff",
              cursor: page === totalPages ? "not-allowed" : "pointer",
              fontWeight: 600,
              minWidth: 48,
              transition: "background 0.2s",
            }}
          >
            Next
          </button>
        </div>
      </div>
      {showDetail && selectedInvestment && (
        <InvestmentDetailModal
          investment={selectedInvestment}
          onClose={() => setShowDetail(false)}
        />
      )}
    </div>
  );
};

export default Investment;
