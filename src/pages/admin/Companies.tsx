import React, { useState, useMemo, useEffect } from "react";
import { AdminCompany } from "../../types/AdminCompany";
import CompanyTable from "../../components/admin-company/CompanyTable";
import CompanyFilters from "../../components/admin-company/CompanyFilters";
import CompanyProfileModal from "../../components/admin-company/CompanyProfileModal";
import CreateCompanyModal from "../../components/admin-company/CreateCompanyModal";
import EnableCompanyModal from "../../components/admin-company/EnableCompanyModal";
import DisableCompanyModal from "../../components/admin-company/DisableCompanyModal";
import StatCard from "../../components/admin-dashboard/StatCard";
import { fetchCompanies } from "../../api/company";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Companies: React.FC = () => {
  const [companies, setCompanies] = useState<AdminCompany[]>([]);
  const [filters, setFilters] = useState({ name: "", email: "", status: "" });
  const [selectedCompany, setSelectedCompany] = useState<AdminCompany | null>(
    null
  );
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchCompanies()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) {
          // Define API response type for mapping
          type ApiCompany = {
            _id: string;
            name: string;
            email: string;
            status?: string;
            shareInfo?: {
              totalShares?: number;
              availableShares?: number;
              soldShares?: number;
            };
            wallet?: { balance?: number };
            savingsBalance?: number;
            type?: string;
            location?: string;
            createdAt?: string;
            updatedAt?: string;
          };
          setCompanies(
            res.data.map((company: ApiCompany) => ({
              id: company._id,
              name: company.name,
              email: company.email,
              status: company.status === "active" ? "enabled" : "disabled",
              shares: company.shareInfo?.totalShares ?? 0,
              availableShares: company.shareInfo?.availableShares ?? 0,
              balance: company.wallet?.balance ?? 0,
              moneyEarnedFromShares: company.shareInfo?.soldShares ?? 0,
              savings: company.savingsBalance ?? 0,
              expenses: 0,
              depositedMoney: 0,
              type: company.type,
              location: company.location,
              createdAt: company.createdAt,
              updatedAt: company.updatedAt,
            }))
          );
        } else {
          setError("Failed to fetch companies");
        }
      })
      .catch(() => setError("Failed to fetch companies"))
      .finally(() => setLoading(false));
  }, []);

  // Filtering logic
  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const nameMatch = company.name
        ?.toLowerCase()
        .includes(filters.name.toLowerCase());
      const emailMatch = company.email
        ?.toLowerCase()
        .includes(filters.email.toLowerCase());
      const statusMatch = filters.status
        ? String(company.status) === String(filters.status)
        : true;
      return nameMatch && emailMatch && statusMatch;
    });
  }, [companies, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredCompanies.length / pageSize) || 1;
  const paginatedCompanies = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredCompanies.slice(start, start + pageSize);
  }, [filteredCompanies, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalCompanies = filteredCompanies.length;
  const totalMoney = filteredCompanies.reduce(
    (sum, c) => sum + (typeof c.balance === "number" ? c.balance : 0),
    0
  );
  const totalMoneyEarned = filteredCompanies.reduce(
    (sum, c) =>
      sum +
      (typeof c.moneyEarnedFromShares === "number"
        ? c.moneyEarnedFromShares
        : 0),
    0
  );
  const totalSavings = filteredCompanies.reduce(
    (sum, c) => sum + (typeof c.savings === "number" ? c.savings : 0),
    0
  );
  const totalExpenses = filteredCompanies.reduce(
    (sum, c) => sum + (typeof c.expenses === "number" ? c.expenses : 0),
    0
  );
  const totalAvailableShares = filteredCompanies.reduce(
    (sum, c) =>
      sum + (typeof c.availableShares === "number" ? c.availableShares : 0),
    0
  );
  // Removed unused: totalShares

  // Handlers
  const handleViewProfile = (company: AdminCompany) => {
    setSelectedCompany(company);
    setShowProfile(true);
  };
  const handleEnable = (company: AdminCompany) => {
    setSelectedCompany(company);
    setShowEnable(true);
  };
  const handleDisable = (company: AdminCompany) => {
    setSelectedCompany(company);
    setShowDisable(true);
  };
  const handleDelete = (company: AdminCompany) => {
    setCompanies((prev) => prev.filter((c) => c.id !== company.id));
  };
  const handleCreate = (company: AdminCompany) => {
    setCompanies((prev) => [...prev, company]);
    setShowCreate(false);
  };
  const handleCloseModal = () => {
    setShowProfile(false);
    setShowEnable(false);
    setShowDisable(false);
    setSelectedCompany(null);
  };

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

  if (loading)
    return <div style={{ color: "#fff", padding: 32 }}>Loading...</div>;
  if (error) return <div style={{ color: "red", padding: 32 }}>{error}</div>;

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
        Companies
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Total Companies"
            value={totalCompanies.toString()}
            change=""
            isPositive={true}
            chartColor="#2563eb"
          />
        </div>
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Total Money Held"
            value={`Rwf ${totalMoney.toLocaleString()}`}
            change=""
            isPositive={true}
            chartColor="#1e40af"
          />
        </div>
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Money Earned from Shares"
            value={`Rwf ${totalMoneyEarned.toLocaleString()}`}
            change=""
            isPositive={true}
            chartColor="#3b82f6"
          />
        </div>
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Total Company Savings"
            value={`Rwf ${totalSavings.toLocaleString()}`}
            change=""
            isPositive={true}
            chartColor="#2563eb"
          />
        </div>
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Total Company Expenses"
            value={`Rwf ${totalExpenses.toLocaleString()}`}
            change=""
            isPositive={false}
            chartColor="#1e40af"
          />
        </div>
        <div className="w-full max-w-[180px] mx-auto">
          <StatCard
            title="Total Available Shares"
            value={totalAvailableShares.toLocaleString()}
            change=""
            isPositive={true}
            chartColor="#3b82f6"
          />
        </div>
      </div>
      <button
        className="mb-5 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold text-base cursor-pointer"
        onClick={() => setShowCreate(true)}
      >
        + Create Company
      </button>
      <div className="mb-4">
        <CompanyFilters onFilter={setFilters} />
      </div>
      {pageSizeSelector}
      <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-[320px] max-w-xs sm:max-w-full">
          <CompanyTable
            companies={paginatedCompanies}
            onViewProfile={handleViewProfile}
            onEnable={handleEnable}
            onDisable={handleDisable}
            onDelete={handleDelete}
          />
        </div>
      </div>
      {pagination}
      {showProfile && selectedCompany && (
        <CompanyProfileModal
          company={selectedCompany}
          onClose={handleCloseModal}
        />
      )}
      {showCreate && (
        <CreateCompanyModal
          onCreate={handleCreate}
          onClose={() => setShowCreate(false)}
        />
      )}
      {showEnable && selectedCompany && (
        <EnableCompanyModal
          company={selectedCompany}
          onClose={handleCloseModal}
        />
      )}
      {showDisable && selectedCompany && (
        <DisableCompanyModal
          company={selectedCompany}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Companies;
