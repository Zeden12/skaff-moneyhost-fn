import React, { useState, useMemo } from "react";
import CompanyTable from "../../components/admin-company/CompanyTable";
import CompanyFilters from "../../components/admin-company/CompanyFilters";
import CompanyProfileModal from "../../components/admin-company/CompanyProfileModal";
import CreateCompanyModal from "../../components/admin-company/CreateCompanyModal";
import EnableCompanyModal from "../../components/admin-company/EnableCompanyModal";
import DisableCompanyModal from "../../components/admin-company/DisableCompanyModal";
import StatCard from "../../components/admin-dashboard/StatCard";

import {
  addFundsToCompany,
  getCompanyWallet,
  getCompanyMaturedInvestments,
  processCompanyPayouts,
} from "../../api/companyWallet";

// Mock company data (replace with API integration later)
const mockCompanies = [
  {
    id: "c1",
    name: "Company A",
    email: "contact@companya.com",
    status: "enabled" as const,
    shares: 1200,
    availableShares: 300,
    balance: 50000,
    moneyEarnedFromShares: 12000,
    savings: 8000,
    expenses: 4000,
    depositedMoney: 20000,
  },
  {
    id: "c2",
    name: "Company B",
    email: "info@companyb.com",
    status: "disabled" as const,
    shares: 800,
    availableShares: 200,
    balance: 32000,
    moneyEarnedFromShares: 8000,
    savings: 5000,
    expenses: 2000,
    depositedMoney: 12000,
  },
  {
    id: "c3",
    name: "Company C",
    email: "hello@companyc.com",
    status: "enabled" as const,
    shares: 1500,
    availableShares: 500,
    balance: 75000,
    moneyEarnedFromShares: 20000,
    savings: 12000,
    expenses: 6000,
    depositedMoney: 30000,
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Companies: React.FC = () => {
  // Example usage of wallet APIs (replace with real UI integration as needed)
  // Add funds to a company
  const handleAddFunds = async (companyId: string, amount: number) => {
    try {
      const result = await addFundsToCompany(companyId, amount);
      console.log("Funds added:", result);
    } catch (err) {
      console.error("Failed to add funds", err);
    }
  };

  // Get wallet info for a company
  const handleGetWallet = async (companyId: string) => {
    try {
      const wallet = await getCompanyWallet(companyId);
      console.log("Company wallet:", wallet);
    } catch (err) {
      console.error("Failed to get wallet info", err);
    }
  };

  // Get matured investments for a company
  const handleGetMaturedInvestments = async (companyId: string) => {
    try {
      const matured = await getCompanyMaturedInvestments(companyId);
      console.log("Matured investments:", matured);
    } catch (err) {
      console.error("Failed to get matured investments", err);
    }
  };

  // Process payouts for a company
  const handleProcessPayouts = async (companyId: string) => {
    try {
      const result = await processCompanyPayouts(companyId);
      console.log("Payouts processed:", result);
    } catch (err) {
      console.error("Failed to process payouts", err);
    }
  };
  const [companies, setCompanies] = useState(mockCompanies);
  const [filters, setFilters] = useState({ name: "", email: "", status: "" });
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const nameMatch = company.name
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const emailMatch = company.email
        .toLowerCase()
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
  const totalCompanies = companies.length;
  const totalMoney = companies.reduce(
    (sum, c) => sum + (typeof c.balance === "number" ? c.balance : 0),
    0
  );
  const totalMoneyEarned = companies.reduce(
    (sum, c) =>
      sum +
      (typeof c.moneyEarnedFromShares === "number"
        ? c.moneyEarnedFromShares
        : 0),
    0
  );
  const totalSavings = companies.reduce(
    (sum, c) => sum + (typeof c.savings === "number" ? c.savings : 0),
    0
  );
  const totalExpenses = companies.reduce(
    (sum, c) => sum + (typeof c.expenses === "number" ? c.expenses : 0),
    0
  );
  const totalAvailableShares = companies.reduce(
    (sum, c) =>
      sum + (typeof c.availableShares === "number" ? c.availableShares : 0),
    0
  );
  const totalShares = companies.reduce(
    (sum, c) => sum + (typeof c.shares === "number" ? c.shares : 0),
    0
  );

  // Handlers
  const handleViewProfile = (company: any) => {
    setSelectedCompany(company);
    setShowProfile(true);
  };
  const handleEnable = (company: any) => {
    setSelectedCompany(company);
    setShowEnable(true);
  };
  const handleDisable = (company: any) => {
    setSelectedCompany(company);
    setShowDisable(true);
  };
  const handleDelete = (company: any) => {
    setCompanies((prev) => prev.filter((c) => c.id !== company.id));
  };
  const handleCreate = (company: any) => {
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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <StatCard
          title="Total Companies"
          value={totalCompanies.toString()}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Money Held"
          value={`$${totalMoney.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Money Earned from Shares"
          value={`$${totalMoneyEarned.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
        <StatCard
          title="Total Company Savings"
          value={`$${totalSavings.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Company Expenses"
          value={`$${totalExpenses.toLocaleString()}`}
          change=""
          isPositive={false}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Available Shares"
          value={totalAvailableShares.toLocaleString()}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
      </div>
      <button
        style={{
          marginBottom: 20,
          background: "#3b82f6",
          color: "#fff",
          padding: "10px 24px",
          borderRadius: 8,
          border: "none",
          fontWeight: 600,
          fontSize: 16,
          cursor: "pointer",
        }}
        onClick={() => setShowCreate(true)}
      >
        + Create Company
      </button>
      <div style={{ marginBottom: 16 }}>
        <CompanyFilters onFilter={setFilters} />
      </div>
      {pageSizeSelector}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <CompanyTable
          companies={paginatedCompanies}
          onViewProfile={handleViewProfile}
          onEnable={handleEnable}
          onDisable={handleDisable}
          onDelete={handleDelete}
        />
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
