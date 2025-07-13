import React, { useState, useMemo } from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import InvestorDetailModal from "../../components/admin-investments/InvestorDetailModal";

const mockInvestments = [
  {
    id: "i1",
    company: "Company A",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 10,
    value: 1000,
    date: "2024-06-01",
  },
  {
    id: "i2",
    company: "Company B",
    investor: "Alice Smith",
    email: "alice@example.com",
    sharesBought: 5,
    value: 2000,
    date: "2024-05-15",
  },
  {
    id: "i3",
    company: "Company A",
    investor: "Bob Lee",
    email: "bob@example.com",
    sharesBought: 7,
    value: 1500,
    date: "2024-05-20",
  },
  {
    id: "i4",
    company: "Company C",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 3,
    value: 600,
    date: "2024-04-20",
  },
  {
    id: "i5",
    company: "Company B",
    investor: "Diana Prince",
    email: "diana@example.com",
    sharesBought: 12,
    value: 3000,
    date: "2024-06-10",
  },
  {
    id: "i6",
    company: "Company D",
    investor: "Alice Smith",
    email: "alice@example.com",
    sharesBought: 8,
    value: 2500,
    date: "2024-06-12",
  },
  {
    id: "i7",
    company: "Company E",
    investor: "Eve Adams",
    email: "eve@example.com",
    sharesBought: 15,
    value: 5000,
    date: "2024-06-15",
  },
  {
    id: "i8",
    company: "Company C",
    investor: "Frank Miller",
    email: "frank@example.com",
    sharesBought: 4,
    value: 800,
    date: "2024-06-18",
  },
  {
    id: "i9",
    company: "Company D",
    investor: "Diana Prince",
    email: "diana@example.com",
    sharesBought: 6,
    value: 1200,
    date: "2024-06-20",
  },
  {
    id: "i10",
    company: "Company E",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 2,
    value: 400,
    date: "2024-06-22",
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Investors: React.FC = () => {
  const [investments] = useState(mockInvestments);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selectedInvestor, setSelectedInvestor] = useState(null);
  const [showInvestorDetail, setShowInvestorDetail] = useState(false);

  // Group investments by investor
  const investorMap: Record<
    string,
    { name: string; email: string; investments: any[] }
  > = {};
  investments.forEach((inv) => {
    if (!investorMap[inv.investor]) {
      investorMap[inv.investor] = {
        name: inv.investor,
        email:
          inv.email ||
          inv.investor.toLowerCase().replace(/ /g, "") + "@mail.com",
        investments: [],
      };
    }
    investorMap[inv.investor].investments.push(inv);
  });
  const investors = Object.values(investorMap).map((inv) => ({
    name: inv.name,
    email: inv.email,
    totalShares: inv.investments.reduce(
      (sum, i) => sum + (i.sharesBought || 1),
      0
    ),
    companies: new Set(inv.investments.map((i) => i.company)).size,
    investments: inv.investments,
  }));

  // Total amount invested
  const totalAmountInvested = investments.reduce(
    (sum, inv) => sum + (inv.value || 0),
    0
  );

  const totalPages = Math.ceil(investors.length / pageSize) || 1;
  const paginatedInvestors = useMemo(() => {
    const start = (page - 1) * pageSize;
    return investors.slice(start, start + pageSize);
  }, [investors, page, pageSize]);

  // Page size selector
  const pageSizeSelector = (
    <div
      className="admin-page-size-row"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "8px 0 16px 0",
        justifyContent: "flex-end",
      }}
    >
      <label
        className="admin-page-size-label"
        htmlFor="page-size"
        style={{ color: "#94a3b8", fontSize: 15, marginLeft: 8 }}
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          padding: "8px 12px",
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 15,
          marginLeft: 8,
          minWidth: 80,
        }}
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  // Pagination controls
  const pagination = (
    <div
      className="admin-pagination"
      style={{
        display: "flex",
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
        margin: "20px 0",
      }}
    >
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === 1 ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: page === i + 1 ? "#3b82f6" : "#23263a",
            color: page === i + 1 ? "#fff" : "#94a3b8",
            fontWeight: page === i + 1 ? 700 : 500,
            cursor: "pointer",
            margin: "0 2px",
          }}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === totalPages ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === totalPages ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      style={{
        padding: 16,
        background: "#181c2f",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        Investors
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <StatCard
          title="Total Investors"
          value={investors.length.toString()}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Shares Bought"
          value={investors
            .reduce((sum, i) => sum + i.totalShares, 0)
            .toString()}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Companies Invested In"
          value={investors
            .reduce((set, i) => {
              i.investments.forEach((inv) => set.add(inv.company));
              return set;
            }, new Set())
            .size.toString()}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
        <StatCard
          title="Total Amount Invested"
          value={`$${totalAmountInvested.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#f59e42"
        />
      </div>
      {pageSizeSelector}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#1e293b",
            borderRadius: 12,
            padding: 24,
            minWidth: 900,
          }}
        >
          <thead>
            <tr style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
              <th style={{ textAlign: "left", padding: 12 }}>Investor Name</th>
              <th style={{ textAlign: "left", padding: 12 }}>Email</th>
              <th style={{ textAlign: "right", padding: 12 }}>Shares Bought</th>
              <th style={{ textAlign: "right", padding: 12 }}>
                Companies Invested In
              </th>
              <th style={{ textAlign: "center", padding: 12 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedInvestors.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  style={{ textAlign: "center", color: "#fff", padding: 24 }}
                >
                  No investors found.
                </td>
              </tr>
            ) : (
              paginatedInvestors.map((inv, idx) => (
                <tr
                  key={idx}
                  style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
                >
                  <td style={{ padding: 12 }}>{inv.name}</td>
                  <td style={{ padding: 12 }}>{inv.email}</td>
                  <td style={{ padding: 12, textAlign: "right" }}>
                    {inv.totalShares}
                  </td>
                  <td style={{ padding: 12, textAlign: "right" }}>
                    {inv.companies}
                  </td>
                  <td style={{ padding: 12, textAlign: "center" }}>
                    <button
                      style={{
                        padding: "6px 12px",
                        background: "#2563eb",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setSelectedInvestor(inv);
                        setShowInvestorDetail(true);
                      }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {pagination}
      {showInvestorDetail && selectedInvestor && (
        <InvestorDetailModal
          investor={selectedInvestor}
          onClose={() => setShowInvestorDetail(false)}
        />
      )}
    </div>
  );
};

export default Investors;
