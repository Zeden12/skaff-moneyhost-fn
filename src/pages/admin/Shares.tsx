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
import { TableShare, ModalShare } from "../../types/ShareTypes";

// Types moved to src/types/ShareTypes.ts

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
  const { data } = useCompanyShares({
    page,
    limit: pageSize,
  });
  // Map API data to table format expected by SharesTable and modals
  const shares: TableShare[] = useMemo(() => {
    // Define the API response type inline for mapping
    type ApiShare = {
      _id: string;
      companyId?: { name?: string };
      availableShares: number;
      totalShares: number;
      sharePrice: number;
      investmentOptions?: Array<{ duration: number; interestRate: number }>;
      status: string;
    };
    return (data?.data || []).map((share: ApiShare) => ({
      id: share._id,
      company: share.companyId?.name || "Unknown",
      availableShares: share.availableShares,
      totalShares: share.totalShares,
      costPerShare: share.sharePrice,
      plans: (share.investmentOptions || []).map((opt) => ({
        duration: `${opt.duration}m`,
        rate: opt.interestRate,
      })),
      sellingPrice: undefined,
      status: share.status === "active" ? "enabled" : "disabled",
      interestRate: share.investmentOptions?.[0]?.interestRate || 0,
    }));
  }, [data]);

  const totalItems =
    typeof data?.total === "number" ? data.total : shares.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const paginatedShares = shares;

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  const totalShares = shares.length;
  const totalAvailableShares = shares.reduce(
    (sum, s) => sum + (s.availableShares || 0),
    0
  );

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
  const handleDelete = () => {
    // API call to delete can be added here
    // For mock, do nothing
  };
  const handleCreate = () => {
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

  const handleSetSellingPrice = () => {
    // API call to set selling price can be added here
  };

  // Handler for new dynamic modal
  // const handleOpenSetSellingPriceModal = () => {
  //   setShowSelectShareModal(true);
  // };

  // Page size selector
  const pageSizeSelector = (
    <div className="flex items-center gap-2 my-2 justify-end w-full">
      <label
        htmlFor="page-size"
        className="text-slate-400 text-xs md:text-sm ml-2"
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white text-xs md:text-sm ml-2 min-w-[80px]"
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
    <div className="flex gap-3 justify-center items-center my-5">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-4 py-1 rounded border-none font-semibold text-xs md:text-sm ${
          page === 1
            ? "bg-slate-700 text-white cursor-not-allowed"
            : "bg-blue-600 text-white cursor-pointer"
        }`}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-1 rounded border-none text-xs md:text-sm font-${
            page === i + 1 ? "bold" : "medium"
          } ${
            page === i + 1
              ? "bg-blue-500 text-white"
              : "bg-slate-800 text-slate-400"
          } cursor-pointer mx-1`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className={`px-4 py-1 rounded border-none font-semibold text-xs md:text-sm ${
          page === totalPages
            ? "bg-slate-700 text-white cursor-not-allowed"
            : "bg-blue-600 text-white cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-4 bg-slate-900 min-h-screen box-border">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">Shares</h1>
      <div className="flex flex-row gap-2 mb-8 w-full">
        <div className="flex-1 min-w-[160px]">
          <StatCard
            title="Total Companies"
            value={totalShares.toString()}
            change=""
            isPositive={true}
            chartColor="#2563eb"
          />
        </div>
        <div className="flex-1 min-w-[160px]">
          <StatCard
            title="Available Shares"
            value={totalAvailableShares.toString()}
            change=""
            isPositive={true}
            chartColor="#3b82f6"
          />
        </div>
      </div>
      {/* <div className="flex flex-row gap-2  sm:w-full md:w-[55%] lg:w-[70%] mb-4">
        <button
          onClick={() => setShowCreate(true)}
          className="flex-1 px-4 py-2 md:px-2 md:py-2 bg-blue-600 text-white rounded-lg font-semibold text-xs md:text-base hover:bg-blue-700"
        >
          Add Share
        </button>
        <button
          onClick={() => setShowSpecifyValue(true)}
          className="flex-1  px-2 py-2 md:px-2 md:py-2 bg-blue-900 text-white rounded-lg font-semibold text-xs md:text-base hover:bg-blue-800"
        >
          Specify Share Value
        </button>
        <button
          onClick={handleOpenSetSellingPriceModal}
          className="flex-1  px-2 py-2 md:px-2 md:py-2 bg-blue-600 text-white rounded-lg font-semibold text-xs md:text-base hover:bg-blue-700"
        >
          Set Selling Price
        </button>
      </div> */}
      {pageSizeSelector}
      <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-[370px] max-w-xs sm:max-w-full">
          <SharesTable
            shares={paginatedShares}
            onViewProfile={handleViewProfile}
            onViewPlans={handleViewPlans}
            onEnable={handleEnable}
            onDisable={handleDisable}
            onDelete={handleDelete}
          />
        </div>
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
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-opacity-60 bg-transparent">
          <div className="bg-slate-800 rounded-xl p-8 min-w-[260px] max-w-md w-full text-white shadow-lg relative">
            <button
              onClick={() => setShowSelectShareModal(false)}
              className="absolute top-3 right-3 bg-none border-none text-white text-xl cursor-pointer"
            >
              &times;
            </button>
            <h2 className="text-lg font-bold mb-6">Select Share/Company</h2>
            <select
              value={selectedShareForSelling ? selectedShareForSelling.id : ""}
              onChange={(e) => {
                const found = shares.find((s) => s.id === e.target.value);
                setSelectedShareForSelling(found || null);
              }}
              className="w-full px-3 py-2 rounded border border-slate-700 bg-slate-900 text-white text-sm mb-5 outline-none"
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
            <div className="flex gap-4 justify-end">
              <button
                onClick={() => setShowSelectShareModal(false)}
                className="px-5 py-2 bg-slate-700 text-white rounded-lg cursor-pointer"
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
                className={`px-5 py-2 rounded-lg text-white ${
                  selectedShareForSelling
                    ? "bg-blue-600 cursor-pointer"
                    : "bg-slate-700 cursor-not-allowed"
                }`}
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
