import React, { useState, useMemo } from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import SharesTable from "../../components/admin-shares/SharesTable";
import ShareProfileModal from "../../components/admin-shares/ShareProfileModal";
import CreateShareModal from "../../components/admin-shares/CreateShareModal";
import EnableShareModal from "../../components/admin-shares/EnableShareModal";
import DisableShareModal from "../../components/admin-shares/DisableShareModal";
import SpecifyShareValueModal from "../../components/admin-shares/SpecifyShareValueModal";
import SetSellingPriceModal from "../../components/admin-shares/SetSellingPriceModal";
import ViewPlansModal from "../../components/admin-shares/ViewPlansModal";

type Share = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  plans: { duration: string; rate: number }[];
  sellingPrice?: number;
  status: "enabled" | "disabled";
  interestRate: number;
};

const mockShares = [
  {
    id: "s1",
    company: "Company A",
    availableShares: 100,
    totalShares: 200,
    costPerShare: 50,
    plans: [
      { duration: "3m", rate: 5 },
      { duration: "6m", rate: 5.5 },
      { duration: "1y", rate: 6 },
    ],
    sellingPrice: 52000,
    status: "enabled" as const,
    interestRate: 5.5,
  },
  {
    id: "s2",
    company: "Company B",
    availableShares: 80,
    totalShares: 150,
    costPerShare: 40,
    plans: [
      { duration: "3m", rate: 4 },
      { duration: "6m", rate: 4.5 },
    ],
    sellingPrice: 42000,
    status: "enabled" as const,
    interestRate: 4.2,
  },
  {
    id: "s3",
    company: "Company C",
    availableShares: 120,
    totalShares: 180,
    costPerShare: 60,
    plans: [
      { duration: "1y", rate: 6 },
      { duration: "2y", rate: 7 },
    ],
    sellingPrice: 63000,
    status: "disabled" as const,
    interestRate: 6.5,
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const companies = [
  { id: "a", name: "Company A", shares: 1000 },
  { id: "b", name: "Company B", shares: 800 },
  { id: "c", name: "Company C", shares: 1200 },
  { id: "d", name: "Company D", shares: 950 },
  { id: "e", name: "Company E", shares: 1100 },
  { id: "f", name: "Company F", shares: 700 },
  { id: "g", name: "Company G", shares: 600 },
  { id: "h", name: "Company H", shares: 900 },
  { id: "i", name: "Company I", shares: 1050 },
  { id: "j", name: "Company J", shares: 1150 },
];

const Shares: React.FC = () => {
  const [shares, setShares] = useState<Share[]>(mockShares);
  const [filters] = useState({ name: "", company: "", status: "" });
  const [selectedShare, setSelectedShare] = useState<{
    id: string;
    name: string;
    company: string;
    value: number;
    status: "enabled" | "disabled";
    transactions: number;
  } | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [showSpecifyValue, setShowSpecifyValue] = useState(false);
  const [showSetSellingPriceModal, setShowSetSellingPriceModal] =
    useState(false);
  const [showViewPlans, setShowViewPlans] = useState(false);
  const [selectedShareForPlans, setSelectedShareForPlans] =
    useState<Share | null>(null);
  const [selectedShareForSelling, setSelectedShareForSelling] =
    useState<Share | null>(null);
  const [showSelectShareModal, setShowSelectShareModal] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredShares = useMemo(() => {
    return shares.filter((share) => {
      const companyMatch = share.company
        .toLowerCase()
        .includes(filters.company.toLowerCase());
      return companyMatch;
    });
  }, [shares, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredShares.length / pageSize) || 1;
  const paginatedShares = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredShares.slice(start, start + pageSize);
  }, [filteredShares, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalShares = shares.length;
  const totalValue = shares.reduce(
    (sum, s) => sum + s.totalShares * s.costPerShare,
    0
  );
  const totalAvailableShares = shares.reduce(
    (sum, s) => sum + s.availableShares,
    0
  );

  // Handlers
  const handleViewProfile = (share: Share) => {
    // Map the share to the expected fields for ShareProfileModal
    const mappedShare = {
      id: share.id,
      name: share.company,
      company: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0, // Default value since this field isn't in our Share type
    };
    setSelectedShare(mappedShare);
    setShowProfile(true);
  };
  const handleEnable = (share: Share) => {
    // Map the share to the expected fields for EnableShareModal
    const mappedShare = {
      id: share.id,
      name: share.company,
      company: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0,
    };
    setSelectedShare(mappedShare);
    setShowEnable(true);
  };
  const handleDisable = (share: Share) => {
    // Map the share to the expected fields for DisableShareModal
    const mappedShare = {
      id: share.id,
      name: share.company,
      company: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0,
    };
    setSelectedShare(mappedShare);
    setShowDisable(true);
  };
  const handleViewPlans = (share: Share) => {
    setSelectedShareForPlans(share);
    setShowViewPlans(true);
  };
  const handleDelete = (share: Share) => {
    setShares((prev) => prev.filter((s) => s.id !== share.id));
  };
  const handleCreate = (share: Share) => {
    setShares((prev) => [...prev, share]);
    setShowCreate(false);
  };
  const handleCloseModal = () => {
    setShowProfile(false);
    setShowEnable(false);
    setShowDisable(false);
    setShowViewPlans(false);
    setSelectedShare(null);
    setSelectedShareForPlans(null);
  };

  const handleSetSellingPrice = (shareId: string, sellingPrice: number) => {
    setShares((prev) =>
      prev.map((share) =>
        share.id === shareId ? { ...share, sellingPrice } : share
      )
    );
  };

  // Handler for new dynamic modal
  const handleOpenSetSellingPriceModal = () => {
    setShowSelectShareModal(true);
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
        Shares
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
          value={totalShares.toString()}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Value"
          value={`$${totalValue.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Available Shares"
          value={totalAvailableShares.toString()}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <button
          onClick={() => setShowCreate(true)}
          style={{
            padding: "10px 24px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Add Share
        </button>
        <button
          onClick={() => setShowSpecifyValue(true)}
          style={{
            padding: "10px 24px",
            background: "#1e40af",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Specify Share Value
        </button>
        <button
          onClick={handleOpenSetSellingPriceModal}
          style={{
            padding: "10px 24px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Set Selling Price
        </button>
      </div>
      {pageSizeSelector}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <SharesTable
          shares={paginatedShares}
          onViewProfile={handleViewProfile}
          onViewPlans={handleViewPlans}
          onEnable={handleEnable}
          onDisable={handleDisable}
          onDelete={handleDelete}
          // Removed onSetSellingPrice from here
        />
      </div>
      {pagination}
      {showProfile && selectedShare && (
        <ShareProfileModal share={selectedShare} onClose={handleCloseModal} />
      )}
      {showCreate && (
        <CreateShareModal
          onCreate={handleCreate}
          onClose={() => setShowCreate(false)}
          companies={companies}
        />
      )}
      {showEnable && selectedShare && (
        <EnableShareModal share={selectedShare} onClose={handleCloseModal} />
      )}
      {showDisable && selectedShare && (
        <DisableShareModal share={selectedShare} onClose={handleCloseModal} />
      )}
      {showViewPlans && selectedShareForPlans && (
        <ViewPlansModal
          share={selectedShareForPlans}
          onClose={handleCloseModal}
        />
      )}
      {showSpecifyValue && (
        <SpecifyShareValueModal
          companies={companies}
          onSetValue={() => setShowSpecifyValue(false)}
          onClose={() => setShowSpecifyValue(false)}
        />
      )}
      {showSelectShareModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 32,
              minWidth: 340,
              color: "#fff",
              maxWidth: 400,
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setShowSelectShareModal(false)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 22,
                cursor: "pointer",
              }}
            >
              &times;
            </button>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
              Select Share/Company
            </h2>
            <select
              value={selectedShareForSelling ? selectedShareForSelling.id : ""}
              onChange={(e) => {
                const found = shares.find((s) => s.id === e.target.value);
                setSelectedShareForSelling(found || null);
              }}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 20,
              }}
            >
              <option value="" disabled>
                Select a share/company
              </option>
              {shares.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.company}
                </option>
              ))}
            </select>
            <div
              style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}
            >
              <button
                onClick={() => setShowSelectShareModal(false)}
                style={{
                  padding: "8px 18px",
                  background: "#334155",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (selectedShareForSelling) {
                    setShowSetSellingPriceModal(true);
                    setShowSelectShareModal(false);
                  }
                }}
                disabled={!selectedShareForSelling}
                style={{
                  padding: "8px 18px",
                  background: selectedShareForSelling ? "#2563eb" : "#334155",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: selectedShareForSelling ? "pointer" : "not-allowed",
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
      {showSetSellingPriceModal && selectedShareForSelling && (
        <SetSellingPriceModal
          share={selectedShareForSelling}
          onSetSellingPrice={handleSetSellingPrice}
          onClose={() => {
            setShowSetSellingPriceModal(false);
            setSelectedShareForSelling(null);
          }}
        />
      )}
    </div>
  );
};

export default Shares;
