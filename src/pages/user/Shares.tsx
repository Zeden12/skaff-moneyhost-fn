import { MyShare } from "../../types/MyShare";
import { purchaseInvestment } from "../../api/purchaseInvestment";
import React, { useState, useMemo } from "react";
import { useQueryClient } from '@tanstack/react-query';

import { SelectedShare } from "../../types/SelectedShare";
import StatCards from "../../components/user-shares/StatCards";
import MySharesTable from "../../components/user-shares/MySharesTable";
import OTPModal from "../../components/common/OTPModal";
import { useMyInvestments } from "../../hooks/useMyInvestments";
import { toast } from "sonner";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const Shares: React.FC = () => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Clean OTP modal state
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [selectedShare, setSelectedShare] = useState<SelectedShare | null>(
    null
  );
  const [showView, setShowView] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [detailsAction, setDetailsAction] = useState<"invest" | "sell" | null>(
    null
  );
  const [amount, setAmount] = useState(1);

  // Fetch my investments from API
  const { data: myInvestmentsData } = useMyInvestments({
    page,
    limit: pageSize,
  });

  const myInvestments = useMemo(() => {
    return (myInvestmentsData?.data?.investments || []).map(
      (inv: any) => ({
        id: inv._id,
        company: inv.companyId?.name || "Unknown",
        owned: inv.sharesOwned || 0,
        invested: inv.totalInvested || 0,
        plan: {
          duration: `${inv.investmentDuration}m`,
          rate: inv.interestRate || 0,
        },
        status: inv.status,
        investmentDate: inv.investmentDate,
        nextMaturityDate: inv.nextMaturityDate,
        totalInterestPaid: inv.totalInterestPaid || 0,
        pendingInterest: inv.pendingInterest || 0,
        companyType: inv.companyId?.type,
        companyLocation: inv.companyId?.location,
      })
    );
  }, [myInvestmentsData]);

  // Use data directly from API (no client-side filtering since backend handles pagination)
  const mySharesTableData: MyShare[] = myInvestments.map(
    (share: MyShare) => ({
      id: share.id,
      company: share.company,
      owned: typeof share.owned === "number" ? share.owned : 0,
      invested: typeof share.invested === "number" ? share.invested : 0,
      plan: share.plan
        ? { duration: share.plan.duration, rate: share.plan.rate }
        : { duration: "", rate: 0 },
    })
  );

  // Debug: Log the processed data
  React.useEffect(() => {
    if (mySharesTableData.length > 0) {
      console.log("🔍 My Shares Table Data:", mySharesTableData);
    }
  }, [mySharesTableData]);

  React.useEffect(() => {
    setPage(1); // Reset to page 1 when pageSize changes
  }, [pageSize]);

  const handleSell = (share: MyShare) => {
    setSelectedShare(share);
    setDetailsAction("sell");
    setShowDetails(true);
    setAmount(1);
  };

  const handleViewUser = (share: MyShare) => {
    setSelectedShare(share);
    setShowView(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedShare(null);
    setAmount(1);
  };

  const handleConfirmDetails = async () => {
    if (detailsAction === "invest" && selectedShare) {
      setShowDetails(false);
      setShowOtpModal(true);
    }
    // For sell, keep existing logic if any
  };

  // Handle successful OTP verification and process investment
  const handleOtpSuccess = async () => { 
    setShowOtpModal(false);
    
    try {
      let plan;
      if (selectedShare?.plans && Array.isArray(selectedShare.plans)) {
        // Ensure we have a valid plan index, default to 0 if invalid
        let planIndex = selectedShare.selectedPlanIdx ?? 0;
        if (planIndex < 0 || planIndex >= selectedShare.plans.length) {
          planIndex = 0;
        }
        
        plan = selectedShare.plans[planIndex];
      }
      
      if (plan) {
        const durationNum = typeof plan.duration === "string"
          ? parseInt(plan.duration.replace(/\D/g, ""), 10)
          : plan.duration;
          
        const investmentData = {
          companyId: typeof selectedShare?.companyId === "object"
            ? selectedShare?.companyId?._id ?? selectedShare?.id ?? ""
            : selectedShare?.companyId ?? selectedShare?.id ?? "",
          investmentDuration: durationNum,
          investmentAmount: amount,
        };
        
        await purchaseInvestment(investmentData);

        toast.success(`Successfully invested in ${selectedShare?.company}!`);
        
        // Invalidate queries to refresh the data
        queryClient.invalidateQueries(['myInvestments']);
        queryClient.invalidateQueries(['investmentOpportunities']);
      } else {

        toast.error("No investment plan selected");
      }
    } catch (error) {
      console.error("💥 Investment failed:", error);
      toast.error("Investment failed. Please try again.");
    } finally {
      setSelectedShare(null);
      setAmount(1);
    }
  };

  const handleCloseOtp = () => {
    setShowOtpModal(false);
    setSelectedShare(null);
  };

  const handleCloseView = () => {
    setShowView(false);
    setSelectedShare(null);
  };

  // Pagination data for My Shares only
  const paginationData = useMemo(() => {
    return {
      total: myInvestmentsData?.data?.pagination?.totalItems || myInvestments.length,
      totalPages: myInvestmentsData?.data?.pagination?.totalPages || 1,
      currentData: mySharesTableData,
    };
  }, [myInvestmentsData, myInvestments.length, mySharesTableData]);

  const Pagination = (
    <div className="flex items-center gap-3 mt-6 justify-end">
      <span className="text-slate-400 text-[15px]">
        Displaying {(page - 1) * pageSize + 1}-
        {Math.min(page * pageSize, paginationData.total)} of {paginationData.total}
      </span>
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
          page === 1
            ? "text-slate-500 cursor-not-allowed"
            : "text-white cursor-pointer"
        }`}
      >
        &#60;
      </button>
      <button
        onClick={() => setPage(page + 1)}
        disabled={page === paginationData.totalPages}
        className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
          page === paginationData.totalPages
            ? "text-slate-500 cursor-not-allowed"
            : "text-white cursor-pointer"
        }`}
      >
        &#62;
      </button>
      <select
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        className="px-3 py-1.5 rounded-md bg-[#23263a] text-white border border-[#334155]"
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-8">
        Invest in Shares
      </h1>

      <StatCards />

      {/* Removed trading status display and closed message */}

      {/* Removed Set BUY, Set SELL, and Set CLOSED buttons */}

      {/* Commented out view toggle and available shares section - functionality moved to Investment Opportunities page */}
      {/* 
      <div className="flex gap-3 mb-7">
        <button
          onClick={() => setView("my")}
          className={`px-7 py-2.5 font-bold text-[15px] rounded-lg transition-all border ${
            view === "my"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-transparent text-slate-400 border-[#334155]"
          }`}
        >
          My Shares
        </button>
        <button
          onClick={() => setView("available")}
          className={`px-7 py-2.5 font-bold text-[15px] rounded-lg transition-all border ${
            view === "available"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-transparent text-slate-400 border-[#334155]"
          }`}
        >
          Available Shares
        </button>
      </div>

      {view === "available" ? (
        <>
          <SharesFilters
            filters={availableFilters}
            onFilter={setAvailableFilters}
          />
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[400px] sm:min-w-[320px] sm:max-w-full">
              <SharesTable
                data={paginatedShares}
                onInvest={handleInvest}
                onView={handleViewAvailable}
              />
            </div>
          </div>
          {Pagination}
        </>
      ) : (
        <>
          <MySharesFilters filters={myFilters} onFilter={setMyFilters} />

          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[400px] sm:min-w-[320px] sm:max-w-full">
              <MySharesTable
                shares={mySharesTableData}
                onSell={handleSell}
                onView={handleViewUser}
              />
            </div>
          </div>

          {Pagination}
        </>
      )}
      */}

      {/* Only show My Shares section */}
      <>
        {/* <MySharesFilters filters={myFilters} onFilter={setMyFilters} /> */}

        <div className="overflow-x-auto w-full sm:w-auto">
          <div className="min-w-[400px] sm:min-w-[320px] sm:max-w-full">
            <MySharesTable
              shares={mySharesTableData}
              onSell={handleSell}
              onView={handleViewUser}
            />
          </div>
        </div>

        {Pagination}
      </>

      {/* Clean OTP Modal Integration */}
      <OTPModal
        isOpen={showOtpModal}
        onClose={handleCloseOtp}
        onSuccess={handleOtpSuccess}
        title="Investment Verification"
        description={`To complete your investment in ${selectedShare?.company}, please verify your identity with an OTP code.`}
        purpose="investment"
      />

      {showDetails && selectedShare && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[2100] flex items-center justify-center">
          <div className="bg-[#1e293b] rounded-2xl px-7 py-8 w-full max-w-[440px] shadow-2xl relative text-slate-50 flex flex-col gap-6">
            <button
              onClick={handleCloseDetails}
              className="absolute top-4 right-5 bg-none border-none text-white text-[26px] cursor-pointer"
            >
              &times;
            </button>

            <h2 className="text-[22px] font-bold text-center mb-2">
              {detailsAction === "invest" ? "Invest in Shares" : "Sell Shares"}
            </h2>

            <div className="flex flex-col gap-2">
              <div>
                <b>Company:</b> {selectedShare?.company}
              </div>
              {detailsAction === "invest" && selectedShare?.price && (
                <div>
                  <b>Price/Share:</b> {selectedShare?.price?.toLocaleString()}{" "}
                  RWF
                </div>
              )}
              {detailsAction === "sell" && "owned" in (selectedShare ?? {}) && (
                <div>
                  <b>Shares Owned:</b> {(selectedShare as MyShare).owned}
                </div>
              )}
              {detailsAction === "invest" &&
                selectedShare.plans?.length &&
                (() => {
                  const plan =
                    selectedShare.plans?.[selectedShare.selectedPlanIdx || 0];
                  if (!plan) return null;
                  return (
                    <div className="mt-2 bg-[#23263a] rounded-lg px-4 py-2 text-white">
                      <div>
                        <b>Duration:</b> {plan.duration} months
                      </div>
                      <div>
                        <b>Interest Rate:</b> {plan.rate}%
                      </div>
                      <div>
                        <b>Min Investment:</b> {plan.minInvestment} RWF
                      </div>
                      <div>
                        <b>Max Investment:</b> {plan.maxInvestment} RWF
                      </div>
                    </div>
                  );
                })()}
            </div>

            {detailsAction === "invest" && selectedShare.plans && (
              <div className="flex flex-col gap-3 mt-2">
                <label className="font-semibold text-[14px]">
                  Select Investment Plan
                </label>
                <select
                  value={selectedShare.selectedPlanIdx || 0}
                  onChange={(e) =>
                    setSelectedShare({
                      ...selectedShare,
                      selectedPlanIdx: Number(e.target.value),
                    })
                  }
                  className="px-4 py-2 rounded-md bg-[#0f172a] border border-[#334155] text-white text-[16px] font-semibold"
                >
                  {selectedShare.plans.map((plan, idx) => (
                    <option key={plan.id} value={idx}>
                      {plan.duration} months at {plan.rate}%
                    </option>
                  ))}
                </select>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleConfirmDetails();
              }}
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              <div>
                <label className="text-[14px] mb-1 font-semibold block">
                  {detailsAction === "invest"
                    ? "Number of Shares to Invest"
                    : "Number of Shares to Sell"}
                </label>
                <input
                  type="number"
                  min={1}
                  max={
                    detailsAction === "invest"
                      ? selectedShare.available || 100
                      : selectedShare.owned || 1
                  }
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                  className="w-full px-4 py-2 rounded-md border border-[#334155] bg-[#0f172a] text-white text-[16px] font-semibold text-center"
                />
              </div>

              <div className="font-bold text-[16px] text-blue-400 text-center">
                Total:{" "}
                {selectedShare.price?.toLocaleString &&
                selectedShare.price != null
                  ? (selectedShare.price * amount).toLocaleString("en-US", {
                      style: "currency",
                      currency: "RWF",
                      currencyDisplay: "code",
                    })
                  : "N/A"}
              </div>

              <button
                type="submit"
                className="bg-blue-500 px-5 py-3 rounded-lg text-white font-bold text-[17px] border-none cursor-pointer tracking-wider"
              >
                Confirm
              </button>
            </form>
          </div>
        </div>
      )}

      {showView && selectedShare && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[2100] flex items-center justify-center">
          <div className="bg-[#23263a] rounded-xl p-8 min-w-[340px] text-white max-w-[480px] shadow-lg relative flex flex-col items-start">
            <button
              onClick={handleCloseView}
              className="absolute top-4 right-4 bg-none border-none text-white text-[22px] cursor-pointer"
            >
              &times;
            </button>
            <h2 className="text-[22px] font-bold mb-4">
              {selectedShare.company} Investment Details
            </h2>
            <div className="mb-2">
              <b>Available Shares:</b> {selectedShare.available}
            </div>
            <div className="mb-2">
              <b>Price/Share:</b>{" "}
              {typeof selectedShare.price === "number"
                ? selectedShare.price.toLocaleString()
                : "N/A"}{" "}
              RWF
            </div>
            <div className="mb-3">
              <b>Total Invested:</b>{" "}
              {selectedShare.invested?.toLocaleString() ?? 0} RWF
            </div>
            <div className="mb-2">
              <b>Available Plans:</b>
            </div>
            <ul className="ml-4 mb-3">
              {Array.isArray(selectedShare.plans) &&
              selectedShare.plans.length > 0 ? (
                selectedShare.plans.map(
                  (plan: {
                    duration: string;
                    rate: number;
                    minInvestment?: number;
                    maxInvestment?: number;
                    id?: string;
                    selectedPlanIdx?: number;
                  }) => (
                    <li key={plan.id} className="mb-1">
                      {plan.duration} months at {plan.rate}% (Min{" "}
                      {plan.minInvestment}, Max {plan.maxInvestment})
                    </li>
                  )
                )
              ) : (
                <li className="mb-1">No plans available</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Removed trade status modal */}
    </div>
  );
};

export default Shares;
