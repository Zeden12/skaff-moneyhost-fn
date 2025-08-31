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
        duration: `${plan.duration}m`,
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
      updatedAt: op.updatedAt,
      userAlreadyInvested: op.userAlreadyInvested,
      daysRemaining: op.daysRemaining,
      globalPeriodId: op.globalPeriodId,
      companyType: op.companyId?.type,
      companyLocation: op.companyId?.location,
      companyId: op.companyId,
      selectedPlanIdx: 0,
    }));
  }, [data]);

  // Fetch my investments from API
  const { data: myInvestmentsData } = useMyInvestments({
    page,
    limit: pageSize,
  });
  const myInvestments: ShareOpportunity[] = useMemo(() => {
    return (myInvestmentsData?.data?.investments || []).map(
      (inv: ApiOpportunity) => ({
        id: inv._id,
        company: inv.companyId?.name || "Unknown",
        available: inv.availableShares,
        price: inv.sharePrice,
        title: inv.title,
        description: inv.description,
        plans: (inv.investmentOptions || []).map((plan: ApiInvestmentPlan) => ({
          duration: `${plan.duration}m`,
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

  // Use API pagination fields
  const total = data?.data?.opportunities?.length || 0;
  const totalPages = data?.data?.totalPages || 1;
  const paginatedShares = opportunities;

  // Filtering and pagination for my shares
  const filteredMyShares = useMemo(() => {
    const filtered = myInvestments.filter((share) => {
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
  const mySharesTableData: MyShare[] = paginatedMyShares.map((share) => ({
    id: share.id,
    company: share.company,
    owned:
      "owned" in share &&
      typeof (share as { owned?: number }).owned === "number"
        ? (share as { owned?: number }).owned!
        : 0,
    invested:
      "invested" in share &&
      typeof (share as { invested?: number }).invested === "number"
        ? (share as { invested?: number }).invested!
        : 0,
    plan:
      share.plans && share.plans.length
        ? { duration: share.plans[0].duration, rate: share.plans[0].rate }
        : { duration: "", rate: 0 },
  }));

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
      setShowOtp(true);
      setOtpStep("info");
      setOtpError(undefined);
      setOtpLoading(false);
      setOtp("");
    }
    // For sell, keep existing logic if any
  };

  const handleCloseOtp = () => {
    setShowOtp(false);
    setSelectedShare(null);
    setOtpError(undefined);
    setOtpLoading(false);
  };

  const handleCloseView = () => {
    setShowView(false);
    setSelectedShare(null);
  };

  const Pagination = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginTop: 24,
        justifyContent: "flex-end",
      }}
    >
      <span style={{ color: "#94a3b8", fontSize: 15 }}>
        Displaying {(page - 1) * pageSize + 1}-
        {Math.min(page * pageSize, total)} of {total}
      </span>
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        style={{
          background: "#23263a",
          border: "none",
          color: page === 1 ? "#64748b" : "#fff",
          borderRadius: 8,
          padding: "6px 14px",
          fontSize: 18,
          cursor: page === 1 ? "not-allowed" : "pointer",
          transition: "background 0.2s",
        }}
      >
        &#60;
      </button>
      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        style={{
          background: "#23263a",
          border: "none",
          color: page === totalPages ? "#64748b" : "#fff",
          borderRadius: 8,
          padding: "6px 14px",
          fontSize: 18,
          cursor: page === totalPages ? "not-allowed" : "pointer",
          transition: "background 0.2s",
        }}
      >
        &#62;
      </button>
      <select
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          background: "#23263a",
          color: "#fff",
          border: "1px solid #334155",
        }}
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
    <div style={{ padding: 32 }}>
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 32,
        }}
      >
        Invest in Shares
      </h1>

      <StatCards />

      {/* Removed trading status display and closed message */}

      {/* Removed Set BUY, Set SELL, and Set CLOSED buttons */}

      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        <button
          onClick={() => setView("my")}
          style={{
            background: view === "my" ? "#2563eb" : "transparent",
            color: view === "my" ? "#fff" : "#94a3b8",
            border: view === "my" ? "2px solid #2563eb" : "1px solid #334155",
            borderRadius: 8,
            padding: "10px 28px",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "all 0.15s",
          }}
        >
          My Shares
        </button>
        <button
          onClick={() => setView("available")}
          style={{
            background: view === "available" ? "#2563eb" : "transparent",
            color: view === "available" ? "#fff" : "#94a3b8",
            border:
              view === "available" ? "2px solid #2563eb" : "1px solid #334155",
            borderRadius: 8,
            padding: "10px 28px",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            transition: "all 0.15s",
          }}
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
          <SharesTable
            data={paginatedShares}
            onInvest={handleInvest}
            onView={handleViewAvailable}
          />
          {Pagination}
        </>
      ) : (
        <>
          <MySharesFilters filters={myFilters} onFilter={setMyFilters} />
          <MySharesTable
            shares={mySharesTableData}
            onSell={handleSell}
            onView={handleViewUser}
          />
          {Pagination}
        </>
      )}

      {showOtp && detailsAction === "invest" && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 2200,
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
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <button
              onClick={handleCloseOtp}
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
            {otpStep === "info" && (
              <>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
                  This action requires OTP
                </h2>
                <p
                  style={{
                    color: "#94a3b8",
                    marginBottom: 18,
                    textAlign: "center",
                  }}
                >
                  To continue, please generate an OTP for investment.
                </p>
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 24px",
                    fontWeight: 700,
                    fontSize: 16,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                  }}
                  onClick={async () => {
                    setOtpLoading(true);
                    try {
                      await generateOtp("investment");
                      setOtpStep("input");
                      setOtpLoading(false);
                    } catch {
                      setOtpError("Failed to generate OTP. Please try again.");
                      setOtpLoading(false);
                    }
                  }}
                  disabled={otpLoading}
                >
                  {otpLoading ? "Generating..." : "Generate OTP"}
                </button>
                <button
                  style={{
                    background: "#334155",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    marginTop: 10,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                  }}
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
                  <div style={{ color: "#ef4444", marginTop: 12 }}>
                    {otpError}
                  </div>
                )}
              </>
            )}
            {otpStep === "input" && (
              <>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
                  Enter OTP
                </h2>
                <label
                  style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}
                >
                  Please enter the OTP sent to your email
                </label>
                <input
                  type="text"
                  maxLength={6}
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    background: "#22396a",
                    color: "#fff",
                    border: "1px solid #cbd5e1",
                    padding: 12,
                    fontSize: 16,
                    textAlign: "center",
                    letterSpacing: "2px",
                    marginBottom: 16,
                  }}
                  value={otp}
                  onChange={(e) => {
                    setOtpError(undefined);
                    setOtp(e.target.value);
                  }}
                  placeholder="Enter 6-digit OTP"
                  autoFocus
                />
                <button
                  style={{
                    background: "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 24px",
                    fontWeight: 700,
                    fontSize: 16,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                  }}
                  onClick={async () => {
                    setOtpLoading(true);
                    try {
                      // // Ensure correct body for verification
                      const res = await verifyOtp(otp, "investment");
                      // // If your verifyOtp expects an object, use:
                      // const res = await verifyOtp({ otp, purpose: "investment" });
                      if (res.data?.success) {
                        setOtpStep("verified");
                        setOtpLoading(false);
                        setOtpError(undefined);
                        // Now call purchaseInvestment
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
                          // Parse duration to number (remove 'm' if present)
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
                  style={{
                    background: "#334155",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 18px",
                    fontWeight: 600,
                    fontSize: 15,
                    marginTop: 10,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                  }}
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
                  <div style={{ color: "#ef4444", marginTop: 12 }}>
                    {otpError}
                  </div>
                )}
              </>
            )}
            {otpStep === "verified" && (
              <>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
                  Investment Successful
                </h2>
                <p
                  style={{
                    color: "#22c55e",
                    marginBottom: 18,
                    textAlign: "center",
                  }}
                >
                  You have successfully invested in {selectedShare?.company}!
                </p>
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "10px 24px",
                    fontWeight: 700,
                    fontSize: 16,
                    cursor: "pointer",
                  }}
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
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 2100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 16,
              padding: "32px 28px",
              width: "100%",
              maxWidth: 440,
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              position: "relative",
              color: "#f8fafc",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <button
              onClick={handleCloseDetails}
              style={{
                position: "absolute",
                top: 16,
                right: 20,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 26,
                cursor: "pointer",
              }}
            >
              &times;
            </button>

            <h2
              style={{
                fontSize: 22,
                fontWeight: 700,
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              {detailsAction === "invest" ? "Invest in Shares" : "Sell Shares"}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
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
                    <div
                      style={{
                        marginTop: 8,
                        background: "#23263a",
                        borderRadius: 8,
                        padding: "10px 16px",
                        color: "#fff",
                      }}
                    >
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

            {detailsAction === "invest" && selectedShare.plans?.length && (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                <label style={{ fontWeight: 600, fontSize: 14 }}>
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
                  style={{
                    padding: "10px 14px",
                    borderRadius: 6,
                    background: "#0f172a",
                    border: "1.5px solid #334155",
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {selectedShare.plans?.map((plan, idx) => (
                    <option key={idx} value={idx}>
                      {plan.duration} - {plan.rate}%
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
                <label
                  style={{
                    fontSize: 14,
                    marginBottom: 6,
                    fontWeight: 600,
                    display: "block",
                  }}
                >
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
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: 6,
                    border: "1.5px solid #334155",
                    background: "#0f172a",
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                />
              </div>

              <div
                style={{
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#60a5fa",
                  textAlign: "center",
                }}
              >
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
                style={{
                  background: "#3b82f6",
                  padding: "12px 20px",
                  borderRadius: 8,
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 17,
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: 1,
                }}
              >
                Confirm
              </button>
            </form>
          </div>
        </div>
      )}

      {showView && selectedShare && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 2100,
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
              maxWidth: 480,
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <button
              onClick={handleCloseView}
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
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
              Share Profile
            </h2>
            <div style={{ marginBottom: 10 }}>
              <b>Company:</b> {selectedShare.company}
            </div>
            {selectedShare.price && (
              <div style={{ marginBottom: 10 }}>
                <b>Price/Share:</b> {selectedShare.price.toLocaleString()} RWF
              </div>
            )}
            {selectedShare.owned && (
              <div style={{ marginBottom: 10 }}>
                <b>Shares Owned:</b> {selectedShare.owned}
              </div>
            )}
            {selectedShare.invested && (
              <div style={{ marginBottom: 10 }}>
                <b>Invested:</b> {selectedShare.invested.toLocaleString()} RWF
              </div>
            )}
            <div style={{ marginBottom: 10 }}>
              <b>Plan:</b>{" "}
              {selectedShare.selectedPlan
                ? `${selectedShare.selectedPlan.duration} @ ${selectedShare.selectedPlan.rate}%`
                : selectedShare.plans?.length
                ? `${selectedShare.plans?.[0]?.duration} @ ${selectedShare.plans?.[0]?.rate}%`
                : "-"}
            </div>
          </div>
        </div>
      )}

      {/* Removed trade status modal */}
    </div>
  );
};

export default Shares;
