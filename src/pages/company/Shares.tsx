import React, { useState, useMemo } from "react";
import SharesTable from "../../components/company-shares/SharesTable";
import SharesFilters from "../../components/company-shares/SharesFilters";
import StatCard from "../../components/company-common/StatCard";
import CompanyLayout from "../../layouts/CompanyLayout";
import { X, Layers } from "lucide-react";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";

// Mock share data (replace with API integration later)
const mockShares = [
  {
    id: "1",
    name: "Share 1",
    pricePerShare: 10000,
    interestRate: 0.15,
    totalShares: 1000,
    availableShares: 250,
    investors: 18,
    createdAt: "2024-05-01T10:00:00Z",
    sold: 750,
  },
  {
    id: "2",
    name: "Share 2",
    pricePerShare: 10000,
    interestRate: 0.12,
    totalShares: 800,
    availableShares: 400,
    investors: 10,
    createdAt: "2024-04-15T09:00:00Z",
    sold: 400,
  },
  {
    id: "3",
    name: "Share 3",
    pricePerShare: 10000,
    interestRate: 0.18,
    totalShares: 500,
    availableShares: 50,
    investors: 25,
    createdAt: "2024-03-10T11:00:00Z",
    sold: 450,
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Shares: React.FC = () => {
  const [shares, setShares] = useState(mockShares);
  const [filters, setFilters] = useState({
    name: "",
    interestRate: "",
    dateRange: { start: "", end: "" },
  });
  const [selectedShare, setSelectedShare] = useState<any>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredShares = useMemo(() => {
    return shares.filter((share) => {
      const nameMatch = share.name
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const interestMatch = filters.interestRate
        ? share.interestRate >= Number(filters.interestRate)
        : true;
      const afterStart =
        !filters.dateRange.start ||
        new Date(share.createdAt) >= new Date(filters.dateRange.start);
      const beforeEnd =
        !filters.dateRange.end ||
        new Date(share.createdAt) <= new Date(filters.dateRange.end);
      return nameMatch && interestMatch && afterStart && beforeEnd;
    });
  }, [shares, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredShares.length / pageSize) || 1;
  const paginatedShares = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredShares.slice(start, start + pageSize);
  }, [filteredShares, page, pageSize]);

  // Reset to first page if filter or pageSize changes
  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalSharesIssued = shares.reduce((sum, s) => sum + s.totalShares, 0);
  const totalSharesSold = shares.reduce((sum, s) => sum + (s.sold || 0), 0);
  const totalInvestors = shares.reduce((sum, s) => sum + s.investors, 0);
  const totalValue = shares.reduce(
    (sum, s) => sum + (s.sold || 0) * s.pricePerShare,
    0
  );

  const sharesCards: StatCardData[] = [
    {
      title: "Total Shares Issued",
      value: totalSharesIssued.toLocaleString(),
      change: "+2.1%",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Total Shares Sold",
      value: totalSharesSold.toLocaleString(),
      change: "+1.5%",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Investors",
      value: totalInvestors.toLocaleString(),
      change: "+0.8%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Total Value Sold",
      value: `RWF ${totalValue.toLocaleString()}`,
      change: "+1.2%",
      isPositive: true,
      chartColor: "#fbbf24",
    },
  ];

  // Handlers
  const handleView = (share: any) => {
    setSelectedShare(share);
    setShowDetail(true);
  };
  const handleDelete = (share: any) => {
    if (window.confirm(`Delete share: ${share.name}?`)) {
      setShares((prev: any[]) => prev.filter((s) => s.id !== share.id));
    }
  };

  // Responsive styles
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
  const filterWrapperStyle: React.CSSProperties = {
    display: "flex",
    gap: 16,
    marginBottom: 8,
    flexWrap: "wrap",
    flexDirection: "row",
    alignItems: "flex-end",
  };
  const pageSizeSelectStyle: React.CSSProperties = {
    padding: "8px 12px",
    borderRadius: 6,
    border: "1px solid #334155",
    background: "#23263a",
    color: "#fff",
    fontSize: 15,
    marginLeft: 8,
    minWidth: 80,
  };

  // Stat cards
  return (
    <CompanyLayout>
      <div style={containerStyle}>
        <h1 style={headerStyle}>Issued Shares</h1>
        <div style={{ padding: 32 }}>
          <h1
            style={{
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
              marginBottom: 28,
            }}
          >
            Shares
          </h1>
          <StatCards cards={sharesCards} />
        </div>
        <div
          style={{
            background: "#23263a",
            border: "1.5px solid #334155",
            borderRadius: 14,
            padding: 24,
            marginBottom: 32,
          }}
        >
          <div className="company-shares-filters" style={filterWrapperStyle}>
            <SharesFilters onFilter={setFilters} />
          </div>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <SharesTable
              shares={paginatedShares}
              onView={handleView}
              onDelete={handleDelete}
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
      </div>
      {showDetail && selectedShare && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 16,
              minWidth: 340,
              maxWidth: 420,
              color: "#fff",
              boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
              position: "relative",
              padding: 0,
              width: "100%",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "#2563eb",
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                padding: "20px 32px 16px 32px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                position: "relative",
              }}
            >
              <Layers size={28} style={{ color: "#fff" }} />
              <span style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>
                Share Details
              </span>
              <button
                onClick={() => setShowDetail(false)}
                style={{
                  position: "absolute",
                  top: 14,
                  right: 18,
                  background: "none",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                  padding: 0,
                  lineHeight: 1,
                }}
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>
            {/* Content */}
            <div
              style={{
                padding: 28,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Name
                </div>
                <div style={{ fontSize: 13 }}>{selectedShare.name}</div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Price per Share
                </div>
                <div style={{ fontSize: 16 }}>
                  RWF {selectedShare.pricePerShare.toLocaleString()}
                </div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Interest Rate
                </div>
                <div style={{ fontSize: 16 }}>
                  {selectedShare.interestRate * 100}%
                </div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Total Shares
                </div>
                <div style={{ fontSize: 16 }}>{selectedShare.totalShares}</div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Available Shares
                </div>
                <div style={{ fontSize: 16 }}>
                  {selectedShare.availableShares}
                </div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Investors
                </div>
                <div style={{ fontSize: 16 }}>{selectedShare.investors}</div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Created At
                </div>
                <div style={{ fontSize: 16 }}>
                  {new Date(selectedShare.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div>
                <div
                  style={{
                    marginBottom: 10,
                    fontWeight: 600,
                    color: "#cbd5e1",
                  }}
                >
                  Sold
                </div>
                <div style={{ fontSize: 16 }}>{selectedShare.sold}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CompanyLayout>
  );
};

export default Shares;
