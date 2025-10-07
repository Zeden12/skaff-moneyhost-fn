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
    <div className="flex gap-2 justify-center items-center my-5">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-3 py-1 rounded bg-${
          page === 1 ? "slate-700" : "blue-600"
        } text-white font-semibold ${
          page === 1 ? "cursor-not-allowed" : "cursor-pointer"
        }`}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-2 py-1 rounded ${
            page === i + 1
              ? "bg-blue-500 text-white font-bold"
              : "bg-slate-800 text-slate-400 font-medium"
          } cursor-pointer mx-0.5`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className={`px-3 py-1 rounded bg-${
          page === totalPages ? "slate-700" : "blue-600"
        } text-white font-semibold ${
          page === totalPages ? "cursor-not-allowed" : "cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-4 bg-slate-900 min-h-screen box-border">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">
        Investors
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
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
          value={`RWF ${totalAmountInvested.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#f59e42"
        />
      </div>
      <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-[350px] max-w-xs sm:max-w-full">
          <ReusableTable
            columns={columns}
            data={investors}
            actions={actions}
            emptyMessage="No investors found."
            showSearch={true}
            searchPlaceholder="Search investors..."
          />
        </div>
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
