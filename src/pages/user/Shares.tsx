import { MyShare } from "../../types/MyShare";
import { purchaseInvestment } from "../../api/purchaseInvestment";
import { generateOtp, resendOtp, verifyOtp } from "../../api/otp";
import React, { useState, useMemo } from "react";

import { ShareOpportunity } from "../../types/ShareOpportunity";
import { SelectedShare } from "../../types/SelectedShare";
import StatCards from "../../components/user-shares/StatCards";
import SharesTable from "../../components/user-shares/SharesTable";
import MySharesTable from "../../components/user-shares/MySharesTable";
import SharesFilters from "../../components/user-shares/SharesFilters";
import MySharesFilters from "../../components/user-shares/MySharesFilters";
import { useInvestmentOpportunities } from "../../hooks/useInvestmentOpportunities";
import { useMyInvestments } from "../../hooks/useMyInvestments";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const Shares: React.FC = () => {
  const [otpStep, setOtpStep] = useState<"info" | "input" | "verified">("info");
  const [otp, setOtp] = useState("");
  // Removed tradingStatus state
  const [view, setView] = useState<"available" | "my">("my");
  const [availableFilters, setAvailableFilters] = useState({
    company: "",
    interest: "",
    price: "",
  });
  const [myFilters, setMyFilters] = useState({ company: "", interest: "" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  const [showOtp, setShowOtp] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpSuccess, setOtpSuccess] = useState<string | undefined>(undefined);
  const [selectedShare, setSelectedShare] = useState<SelectedShare | null>(
    null
  );
  const [showView, setShowView] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [detailsAction, setDetailsAction] = useState<"invest" | "sell" | null>(
    null
  );
  const [amount, setAmount] = useState(1);
  // Removed showTradeStatusModal and tradeStatusMsg state

  // Fetch investment opportunities from API
  const { data } = useInvestmentOpportunities({ page, limit: pageSize });
  type ApiOpportunity = {
    _id: string;
    companyId?: { name?: string; type?: string; location?: string };
    availableShares: number;
    sharePrice: number;
    title: string;
    description: string;
    investmentOptions?: ApiInvestmentPlan[];
    status: string;
    totalShares: number;
    soldShares: number;
    totalInvestmentAmount: number;
    createdAt: string;
    updatedAt: string;
    userAlreadyInvested: boolean;
    daysRemaining: number;
    globalPeriodId: string;
  };
  type ApiInvestmentPlan = {
    duration: number;
    interestRate: number;
    minInvestment: number;
    maxInvestment: number;
    _id: string;
  };

  const opportunities: ShareOpportunity[] = useMemo(() => {
    return (data?.data?.opportunities || []).map((op: ApiOpportunity) => ({
      id: op._id,
      company: op.companyId?.name || "Unknown",
      available: op.availableShares,
      price: op.sharePrice,
      title: op.title,
      description: op.description,
      plans: (op.investmentOptions || []).map((plan: ApiInvestmentPlan) => ({
        duration: plan.duration,
        label: `${plan.duration} months`,
        rate: plan.interestRate,
        minInvestment: plan.minInvestment,
        maxInvestment: plan.maxInvestment,
        id: plan._id,
      })),
      status: op.status,
      totalShares: op.totalShares,
      soldShares: op.soldShares,
      totalInvestmentAmount: op.totalInvestmentAmount,
      createdAt: op.createdAt,
      daysRemaining: op.daysRemaining,
      globalPeriodId: op.globalPeriodId,
      companyType: op.companyId?.type,
      companyLocation: op.companyId?.location,
      companyId: op.companyId,
      selectedPlanIdx: 0,
    }));
  }, [data]);
  // Pagination (using API fields or defaults)
  const total = data?.data?.totalItems || opportunities.length;
  const totalPages = data?.data?.totalPages || 1;
  const paginatedShares = opportunities;

  // Fetch my investments from API
  const { data: myInvestmentsData } = useMyInvestments({
    page,
    limit: pageSize,
  });
  const myInvestments = useMemo(() => {
    return (myInvestmentsData?.data?.investments || []).map(
      (inv: ApiOpportunity) => ({
        id: inv._id,
        company: inv.companyId?.name || "Unknown",
        available: inv.availableShares,
        price: inv.sharePrice,
        title: inv.title,
        description: inv.description,
        plans: (inv.investmentOptions || []).map((plan: ApiInvestmentPlan) => ({
          duration: plan.duration,
          label: `${plan.duration}m`,
          rate: plan.interestRate,
          minInvestment: plan.minInvestment,
          maxInvestment: plan.maxInvestment,
          id: plan._id,
        })),
        status: inv.status,
        totalShares: inv.totalShares,
        soldShares: inv.soldShares,
        totalInvestmentAmount: inv.totalInvestmentAmount,
        createdAt: inv.createdAt,
        updatedAt: inv.updatedAt,
        userAlreadyInvested: inv.userAlreadyInvested,
        daysRemaining: inv.daysRemaining,
        globalPeriodId: inv.globalPeriodId,
        companyType: inv.companyId?.type,
        companyLocation: inv.companyId?.location,
      })
    );
  }, [myInvestmentsData]);

  // Filtering and pagination for my shares
  const filteredMyShares = useMemo(() => {
    const filtered = myInvestments.filter((share: MyShare) => {
      const companyMatch = share.company
        .toLowerCase()
        .includes(myFilters.company.toLowerCase());
      return companyMatch;
    });
    return filtered.length > 0 ? filtered : myInvestments;
  }, [myInvestments, myFilters]);

  const paginatedMyShares = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredMyShares.slice(start, start + pageSize);
  }, [filteredMyShares, page, pageSize]);

  // Map ShareOpportunity[] to MyShare[] for MySharesTable
  const mySharesTableData: MyShare[] = paginatedMyShares.map(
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

  React.useEffect(() => {
    setPage(1);
  }, [availableFilters, myFilters, view, pageSize]);

  const handleInvest = (share: ShareOpportunity) => {
    setSelectedShare(share);
    setDetailsAction("invest");
    setShowDetails(true);
    setAmount(1);
  };

  const handleSell = (share: MyShare) => {
    setSelectedShare(share);
    setDetailsAction("sell");
    setShowDetails(true);
    setAmount(1);
  };

  const handleViewAvailable = (share: ShareOpportunity) => {
    setSelectedShare(share);
    setShowView(true);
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
      setOtpError(undefined);
      setOtpSuccess(undefined);
      setOtpLoading(true);
      try {
        const res = await generateOtp("investment");
        if (res?.data?.success) {
          setShowOtp(true);
          setOtpSuccess(
            res?.data?.message || "OTP generated and sent to your email."
          );
        } else {
          setOtpError(
            res?.data?.message || "Failed to generate OTP. Please try again."
          );
        }
      } catch (err: unknown) {
        if (
          typeof err === "object" &&
          err !== null &&
          "response" in err &&
          typeof (err as { response?: unknown }).response === "object" &&
          (err as { response?: unknown }).response !== null &&
          "data" in ((err as { response?: { data?: unknown } }).response ?? {})
        ) {
          const response = (
            err as { response?: { data?: { message?: string } } }
          ).response;
          const message =
            response?.data &&
            typeof response.data === "object" &&
            "message" in response.data
              ? (response.data as { message?: string }).message
              : undefined;
          setOtpError(message || "Failed to generate OTP. Please try again.");
        } else {
          setOtpError("Failed to generate OTP. Please try again.");
        }
      } finally {
        setOtpLoading(false);
      }
    }
    // For sell, keep existing logic if any
  };

  const handleCloseOtp = () => {
    setShowOtp(false);
    setSelectedShare(null);
    setOtpError(undefined);
    setOtpSuccess(undefined);
    setOtpLoading(false);
  };

  const handleCloseView = () => {
    setShowView(false);
    setSelectedShare(null);
  };

  const Pagination = (
    <div className="flex items-center gap-3 mt-6 justify-end">
      <span className="text-slate-400 text-[15px]">
        Displaying {(page - 1) * pageSize + 1}-
        {Math.min(page * pageSize, total)} of {total}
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
        disabled={page === totalPages}
        className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
          page === totalPages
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

      {showOtp && detailsAction === "invest" && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[2200] flex items-center justify-center">
          <div className="bg-[#23263a] rounded-xl p-8 min-w-[340px] text-white max-w-[400px] shadow-lg relative flex flex-col items-center">
            <button
              onClick={handleCloseOtp}
              className="absolute top-4 right-4 bg-none border-none text-white text-[22px] cursor-pointer"
            >
              &times;
            </button>
            {otpStep === "info" && (
              <>
                <h2 className="text-[20px] font-bold mb-4">
                  This action requires OTP
                </h2>
                <p className="text-slate-400 mb-4 text-center">
                  To continue, please generate an OTP for investment.
                </p>
                <button
                  className={`bg-blue-600 text-white border-none rounded-lg px-6 py-2 font-bold text-[16px] ${
                    otpLoading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  onClick={async () => {
                    setOtpLoading(true);
                    setOtpError(undefined);
                    setOtpSuccess(undefined);
                    try {
                      const res = await generateOtp("investment");
                      if (res?.data?.success) {
                        setOtpStep("input"); // Open verify modal
                        setShowOtp(true); // Ensure modal is open
                        setOtpSuccess(
                          res?.data?.message ||
                            "OTP generated and sent to your email."
                        );
                      } else {
                        setOtpError(
                          res?.data?.message ||
                            "Failed to generate OTP. Please try again."
                        );
                      }
                    } catch {
                      setOtpError("Failed to generate OTP. Please try again.");
                    } finally {
                      setOtpLoading(false);
                    }
                  }}
                  disabled={otpLoading}
                >
                  {otpLoading ? "Generating..." : "Generate OTP"}
                </button>
                <button
                  className={`bg-[#334155] text-white border-none rounded-lg px-5 py-2 font-semibold text-[15px] mt-2 ${
                    otpLoading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  onClick={async () => {
                    setOtpLoading(true);
                    try {
                      await resendOtp("investment");
                      setOtpLoading(false);
                      setOtpError("OTP resent successfully.");
                    } catch {
                      setOtpError("Failed to resend OTP. Please try again.");
                      setOtpLoading(false);
                    }
                  }}
                  disabled={otpLoading}
                >
                  Resend OTP
                </button>
                {otpError && (
                  <div className="text-red-500 mt-3">{otpError}</div>
                )}
              </>
            )}
            {otpStep === "input" && (
              <>
                {otpSuccess && (
                  <div className="text-green-500 mt-3">{otpSuccess}</div>
                )}
                <h2 className="text-[20px] font-bold mb-4">Enter OTP</h2>
                <label className="font-semibold text-[15px] mb-2 block">
                  Please enter the OTP sent to your email
                </label>
                <input
                  type="text"
                  maxLength={6}
                  className="w-full rounded-lg bg-[#22396a] text-white border border-slate-300 px-4 py-3 text-[16px] text-center tracking-widest mb-4"
                  value={otp}
                  onChange={(e) => {
                    setOtpError(undefined);
                    setOtp(e.target.value);
                  }}
                  placeholder="Enter 6-digit OTP"
                  autoFocus
                />
                <button
                  className={`bg-emerald-500 text-white border-none rounded-lg px-6 py-2 font-bold text-[16px] ${
                    otpLoading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  onClick={async () => {
                    setOtpLoading(true);
                    try {
                      const res = await verifyOtp(otp, "investment");
                      if (res.data?.success) {
                        setOtpStep("verified");
                        setOtpLoading(false);
                        setOtpError(undefined);
                        let plan;
                        if (
                          selectedShare?.plans &&
                          Array.isArray(selectedShare.plans)
                        ) {
                          plan =
                            selectedShare.plans[
                              selectedShare.selectedPlanIdx ?? 0
                            ];
                        }
                        if (plan) {
                          const durationNum =
                            typeof plan.duration === "string"
                              ? parseInt(plan.duration.replace(/\D/g, ""), 10)
                              : plan.duration;
                          await purchaseInvestment({
                            companyId:
                              typeof selectedShare?.companyId === "object"
                                ? selectedShare?.companyId?._id ??
                                  selectedShare?.id ??
                                  ""
                                : selectedShare?.companyId ??
                                  selectedShare?.id ??
                                  "",
                            investmentDuration: durationNum,
                            investmentAmount: amount,
                          });
                        }
                      } else {
                        setOtpError("Invalid OTP. Please try again.");
                        setOtpLoading(false);
                      }
                    } catch {
                      setOtpError("OTP verification failed. Please try again.");
                      setOtpLoading(false);
                    }
                  }}
                  disabled={otpLoading || !otp}
                >
                  Verify OTP
                </button>
                <button
                  className={`bg-[#334155] text-white border-none rounded-lg px-5 py-2 font-semibold text-[15px] mt-2 ${
                    otpLoading ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                  onClick={async () => {
                    setOtpLoading(true);
                    try {
                      await resendOtp("investment");
                      setOtpLoading(false);
                      setOtpError("OTP resent successfully.");
                    } catch {
                      setOtpError("Failed to resend OTP. Please try again.");
                      setOtpLoading(false);
                    }
                  }}
                  disabled={otpLoading}
                >
                  Resend OTP
                </button>
                {otpError && (
                  <div className="text-red-500 mt-3">{otpError}</div>
                )}
              </>
            )}
            {otpStep === "verified" && (
              <>
                <h2 className="text-[20px] font-bold mb-4">
                  Investment Successful
                </h2>
                <p className="text-green-500 mb-4 text-center">
                  You have successfully invested in {selectedShare?.company}!
                </p>
                <button
                  className="bg-blue-600 text-white border-none rounded-lg px-6 py-2 font-bold text-[16px] cursor-pointer"
                  onClick={handleCloseOtp}
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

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
