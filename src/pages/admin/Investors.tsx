import React, { useState, useMemo } from "react";
import { Investment } from "../../types/Investment";
import StatCard from "../../components/admin-dashboard/StatCard";
import InvestorDetailModal from "../../components/admin-investments/InvestorDetailModal";
import ReusableTable from "../../components/common/ReusableTable";
import type { TableColumn, TableAction } from "../../types/Table";
import { useInvestors } from "../../hooks/useInvestors";
import type { Investor } from "../../types/Investor";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Investors: React.FC = () => {
  const [selectedInvestor, setSelectedInvestor] = useState<Investor | null>(
    null
  );
  const [showInvestorDetail, setShowInvestorDetail] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Fetch investors from API
  const { data } = useInvestors({ page, limit: pageSize });
  const investors = useMemo(() => {
    return (data?.data || []).map((inv: Record<string, unknown>) => ({
      id: inv._id,
      name: inv.name ?? "",
      email: inv.email ?? "",
      phone: inv.phone ?? "",
      totalShares: typeof inv.totalShares === "number" ? inv.totalShares : 0,
      totalInvestments:
        typeof inv.totalInvestments === "number" ? inv.totalInvestments : 0,
      joinDate:
        typeof inv.joinDate === "string" && inv.joinDate.trim() !== ""
          ? new Date(inv.joinDate).toLocaleDateString()
          : "",
      investments: Array.isArray(inv.investments)
        ? (inv.investments as Investment[]).map((i) => ({
            companyName: typeof i.companyName === "string" ? i.companyName : "",
            shares: typeof i.shares === "number" ? i.shares : 0,
            amount: typeof i.amount === "number" ? i.amount : 0,
            date: typeof i.date === "string" ? i.date : "",
          }))
        : [],
    })) as Investor[];
  }, [data]);

  // Stat calculations
  const totalAmountInvested = investors.reduce(
    (sum: number, inv: Investor) =>
      sum +
      (inv.investments?.reduce(
        (s: number, i: { amount: number }) => s + (i.amount || 0),
        0
      ) || 0),
    0
  );

  // Table columns
  const columns: TableColumn<Investor>[] = [
    { key: "name", label: "Investor Name", align: "left" },
    { key: "email", label: "Email", align: "left" },
    { key: "phone", label: "Phone", align: "left" },
    { key: "totalShares", label: "Shares Bought", align: "right" },
    { key: "totalInvestments", label: "Investments", align: "right" },
    { key: "joinDate", label: "Join Date", align: "left" },
  ];

  // Table actions
  const actions: TableAction<Investor>[] = [
    {
      label: "View Details",
      onClick: (investor: Investor) => {
        setSelectedInvestor(investor);
        setShowInvestorDetail(true);
      },
      color: "#fff",
      backgroundColor: "#2563eb",
    },
  ];

  // Pagination controls
  const totalPages = data?.totalPages || 1;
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
          value={data?.total?.toString() || "0"}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Shares Bought"
          value={investors
            .reduce((sum: number, i: Investor) => sum + i.totalShares, 0)
            .toString()}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Investments"
          value={investors
            .reduce((sum: number, i: Investor) => sum + i.totalInvestments, 0)
            .toString()}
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
      <ReusableTable
        columns={columns}
        data={investors}
        actions={actions}
        emptyMessage="No investors found."
        showSearch={true}
        searchPlaceholder="Search investors..."
      />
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
