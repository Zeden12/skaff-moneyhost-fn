import React, { useState, useMemo } from "react";
import StatCards from "../../components/user-shares/StatCards";
import SharesTable from "../../components/user-shares/SharesTable";
import MySharesTable from "../../components/user-shares/MySharesTable";
import SharesFilters from "../../components/user-shares/SharesFilters";
import MySharesFilters from "../../components/user-shares/MySharesFilters";
import OtpModal from "../../components/admin-common/OtpModal";
import TradingActions from "../../components/user-shares/TradingActions";

const mockShares = [
  { id: "s1", company: "Company A", available: 100, price: 52000, interest: 5 },
  { id: "s2", company: "Company B", available: 80, price: 42000, interest: 4 },
  { id: "s3", company: "Company C", available: 120, price: 63000, interest: 6 },
];
const mockMyShares = [
  {
    id: "ms1",
    company: "Company A",
    owned: 40,
    invested: 2080000,
    interest: 5,
  },
  {
    id: "ms2",
    company: "Company B",
    owned: 25,
    invested: 1050000,
    interest: 4,
  },
  { id: "ms3", company: "Company C", owned: 15, invested: 945000, interest: 6 },
];
const PAGE_SIZE_OPTIONS = [5, 10, 20];

const Shares: React.FC = () => {
  // Trading status state at top level
  const [tradingStatus, setTradingStatus] = useState<"buy" | "sell" | "closed">(
    "buy"
  );
  const [view, setView] = useState<"available" | "my">("my");
  const [availableFilters, setAvailableFilters] = useState({
    company: "",
    interest: "",
    price: "",
  });
  const [myFilters, setMyFilters] = useState({ company: "", interest: "" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Modal state
  const [showOtp, setShowOtp] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpAction, setOtpAction] = useState<"invest" | "sell" | null>(null);
  const [selectedShare, setSelectedShare] = useState<any>(null);
  const [showView, setShowView] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [detailsAction, setDetailsAction] = useState<"invest" | "sell" | null>(
    null
  );
  const [amount, setAmount] = useState(1);
  // Modal for trading status error
  const [showTradeStatusModal, setShowTradeStatusModal] = useState(false);
  const [tradeStatusMsg, setTradeStatusMsg] = useState("");

  // Filtering logic for available shares
  const filteredShares = useMemo(() => {
    return mockShares.filter((share) => {
      const companyMatch = share.company
        .toLowerCase()
        .includes(availableFilters.company.toLowerCase());
      const interestMatch = availableFilters.interest
        ? share.interest === Number(availableFilters.interest)
        : true;
      const priceMatch = availableFilters.price
        ? share.price <= Number(availableFilters.price)
        : true;
      return companyMatch && interestMatch && priceMatch;
    });
  }, [availableFilters]);

  // Filtering logic for my shares
  const filteredMyShares = useMemo(() => {
    return mockMyShares.filter((share) => {
      const companyMatch = share.company
        .toLowerCase()
        .includes(myFilters.company.toLowerCase());
      const interestMatch = myFilters.interest
        ? share.interest === Number(myFilters.interest)
        : true;
      return companyMatch && interestMatch;
    });
  }, [myFilters]);

  // Pagination logic
  const total =
    view === "available" ? filteredShares.length : filteredMyShares.length;
  const totalPages = Math.ceil(total / pageSize) || 1;
  const paginatedShares = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredShares.slice(start, start + pageSize);
  }, [filteredShares, page, pageSize]);
  const paginatedMyShares = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredMyShares.slice(start, start + pageSize);
  }, [filteredMyShares, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [availableFilters, myFilters, view, pageSize]);

  // Modal handlers
  const handleInvest = (share: any) => {
    if (tradingStatus !== "buy") {
      setTradeStatusMsg("Buying is not allowed at this time.");
      setShowTradeStatusModal(true);
      return;
    }
    setSelectedShare(share);
    setDetailsAction("invest");
    setShowDetails(true);
    setAmount(1);
  };
  const handleSell = (share: any) => {
    if (tradingStatus !== "sell") {
      setTradeStatusMsg("Selling is not allowed at this time.");
      setShowTradeStatusModal(true);
      return;
    }
    setSelectedShare(share);
    setDetailsAction("sell");
    setShowDetails(true);
    setAmount(1);
  };
  const handleView = (share: any) => {
    setSelectedShare(share);
    setShowView(true);
  };
  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedShare(null);
    setAmount(1);
  };
  const handleConfirmDetails = () => {
    setShowDetails(false);
    setShowOtp(true);
    setOtpError(undefined);
    setOtpLoading(false);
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
  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtp(false);
        setOtpLoading(false);
        setOtpError(undefined);
        alert(
          detailsAction === "invest"
            ? `Invested in ${selectedShare.company}!`
            : `Sold shares of ${selectedShare.company}!`
        );
        setSelectedShare(null);
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 800);
  };

  // Pagination controls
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
      {/* Trading status display */}
      <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 12 }}>
        Trading Status:{" "}
        <b
          style={{
            color:
              tradingStatus === "buy"
                ? "#22c55e"
                : tradingStatus === "sell"
                ? "#ef4444"
                : "#94a3b8",
          }}
        >
          {tradingStatus.toUpperCase()}
        </b>
      </div>
      {tradingStatus === "closed" && (
        <div style={{ color: "#ef4444", fontSize: 15, marginBottom: 12 }}>
          Trading is currently closed. Please wait for the next cycle.
        </div>
      )}
      {/* Demo controls for switching status (remove in prod) */}
      <div style={{ marginBottom: 18, display: "flex", gap: 8 }}>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => setTradingStatus("buy")}
        >
          Set BUY
        </button>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => setTradingStatus("sell")}
        >
          Set SELL
        </button>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => setTradingStatus("closed")}
        >
          Set CLOSED
        </button>
      </div>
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
            onInvest={handleInvest}
            onView={handleView}
            data={paginatedShares}
          />
          {Pagination}
        </>
      ) : (
        <>
          <MySharesFilters filters={myFilters} onFilter={setMyFilters} />
          <MySharesTable
            onSell={handleSell}
            onView={handleView}
            data={paginatedMyShares}
          />
          {Pagination}
        </>
      )}
      {/* OTP Modal for Invest/Sell */}
      {showOtp && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleCloseOtp}
          loading={otpLoading}
          error={otpError}
        />
      )}
      {/* Details Modal for Invest/Sell */}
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
              background: "#23263a",
              borderRadius: 16,
              padding: 40,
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
              onClick={handleCloseDetails}
              style={{
                position: "absolute",
                top: 18,
                right: 24,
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
                fontSize: 24,
                fontWeight: 800,
                marginBottom: 18,
                color: "#60a5fa",
                textAlign: "center",
              }}
            >
              {detailsAction === "invest" ? "Invest in Shares" : "Sell Shares"}
            </h2>
            <div
              style={{
                color: "#d1d5db",
                marginBottom: 18,
                textAlign: "center",
              }}
            >
              <div>
                <b>Company:</b> {selectedShare.company}
              </div>
              {detailsAction === "invest" && selectedShare.price && (
                <div>
                  <b>Price/Share:</b> {selectedShare.price.toLocaleString()} RWF
                </div>
              )}
              {detailsAction === "sell" && selectedShare.owned && (
                <div>
                  <b>Shares Owned:</b> {selectedShare.owned}
                </div>
              )}
              <div>
                <b>Interest:</b> {selectedShare.interest}%
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleConfirmDetails();
              }}
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <label
                style={{
                  color: "#94a3b8",
                  fontSize: 15,
                  fontWeight: 500,
                  marginBottom: 4,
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
                style={{
                  width: 120,
                  padding: 10,
                  borderRadius: 8,
                  border: "1.5px solid #334155",
                  background: "#181c2f",
                  color: "#fff",
                  fontSize: 18,
                  textAlign: "center",
                }}
                required
              />
              <div
                style={{
                  color: "#60a5fa",
                  fontWeight: 600,
                  fontSize: 16,
                  marginTop: 8,
                }}
              >
                {detailsAction === "invest"
                  ? `Total: ${(
                      selectedShare.price * amount
                    ).toLocaleString()} RWF`
                  : `Total: ${(selectedShare.price && amount
                      ? selectedShare.price * amount
                      : 0
                    ).toLocaleString()} RWF`}
              </div>
              <button
                type="submit"
                style={{
                  width: 180,
                  padding: "12px 0",
                  borderRadius: 8,
                  background: "#3b82f6",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 18,
                  border: "none",
                  cursor: "pointer",
                  marginTop: 8,
                  letterSpacing: 1,
                }}
              >
                Confirm
              </button>
            </form>
          </div>
        </div>
      )}
      {/* View Modal */}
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
              <b>Interest:</b> {selectedShare.interest}%
            </div>
          </div>
        </div>
      )}
      {/* Modal for trading status error */}
      {showTradeStatusModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowTradeStatusModal(false)}
        >
          <div
            style={{
              background: "#23263a",
              color: "#fff",
              borderRadius: 12,
              padding: 32,
              minWidth: 320,
              boxShadow: "0 4px 32px #0004",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              Notice
            </div>
            <div style={{ color: "#fff", fontSize: 15, marginBottom: 18 }}>
              {tradeStatusMsg}
            </div>
            <button
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
              onClick={() => setShowTradeStatusModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shares;
