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
import { useCompanyShares } from "../../hooks/useCompanyShares";

type TableShare = {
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

type ModalShare = {
  id: string;
  company: string;
  name: string;
  value: number;
  status: "enabled" | "disabled";
  transactions: number;
};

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
  const [filters] = useState({ name: "", company: "", status: "" });
  const [selectedShare, setSelectedShare] = useState<ModalShare | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [showSpecifyValue, setShowSpecifyValue] = useState(false);
  const [showSetSellingPriceModal, setShowSetSellingPriceModal] =
    useState(false);
  const [showViewPlans, setShowViewPlans] = useState(false);
  const [selectedShareForPlans, setSelectedShareForPlans] =
    useState<TableShare | null>(null);
  const [selectedShareForSelling, setSelectedShareForSelling] =
    useState<TableShare | null>(null);
  const [showSelectShareModal, setShowSelectShareModal] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Fetch shares from API (mock)
  const { data, isLoading, isError } = useCompanyShares({
    page,
    limit: pageSize,
  });
  // Map API data to table format expected by SharesTable and modals
  const shares: TableShare[] = useMemo(() => {
    return (data?.data || []).map((share: any) => ({
      id: share._id,
      company: share.companyId?.name || "Unknown",
      availableShares: share.availableShares,
      totalShares: share.totalShares,
      costPerShare: share.sharePrice,
      plans: (share.investmentOptions || []).map((opt: any) => ({
        duration: `${opt.duration}m`,
        rate: opt.interestRate,
      })),
      sellingPrice: undefined,
      status: share.status === "active" ? "enabled" : "disabled",
      interestRate: share.investmentOptions?.[0]?.interestRate || 0,
    }));
  }, [data]);

  // Filtering logic
  const filteredShares = useMemo(() => {
    return shares.filter((share) => {
      const companyMatch = share.company
        .toLowerCase()
        .includes(filters.company.toLowerCase());
      return companyMatch;
    });
  }, [shares, filters]);

  // Use API pagination fields
  const currentPage = data?.page || 1;
  const totalPages = data?.totalPages || 1;
  const totalItems = data?.total || shares.length;

  // No local slicing needed, API already paginates
  const paginatedShares = shares;

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalShares = shares.length;
  const totalValue = shares.reduce(
    (sum, s) => sum + (s.totalShares || 0) * (s.costPerShare || 0),
    0
  );
  const totalAvailableShares = shares.reduce(
    (sum, s) => sum + (s.availableShares || 0),
    0
  );

  // Handlers
  const handleViewProfile = (share: TableShare) => {
    const mappedShare: ModalShare = {
      id: share.id,
      company: share.company,
      name: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0,
    };
    setSelectedShare(mappedShare);
    setShowProfile(true);
  };
  const handleEnable = (share: TableShare) => {
    const mappedShare: ModalShare = {
      id: share.id,
      company: share.company,
      name: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0,
    };
    setSelectedShare(mappedShare);
    setShowEnable(true);
  };
  const handleDisable = (share: TableShare) => {
    const mappedShare: ModalShare = {
      id: share.id,
      company: share.company,
      name: share.company,
      value: share.totalShares * share.costPerShare,
      status: share.status,
      transactions: 0,
    };
    setSelectedShare(mappedShare);
    setShowDisable(true);
  };
  const handleViewPlans = (share: TableShare) => {
    setSelectedShareForPlans(share);
    setShowViewPlans(true);
  };
  const handleDelete = (_share: TableShare) => {
    // API call to delete can be added here
    // For mock, do nothing
  };
  const handleCreate = (_share: TableShare) => {
    // API call to create can be added here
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

  const handleSetSellingPrice = (_shareId: string, _sellingPrice: number) => {
    // API call to set selling price can be added here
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
