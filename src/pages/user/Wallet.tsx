import React, { useState, useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import StatCards from "../../components/user-dashboard/StatCards";
import UserDepositForm from "../../components/user-deposit/UserDepositForm";
import UserWithdrawForm from "../../components/user-withdrawals/WithdrawForm";
import UserWalletHistoryTable from "../../components/user-wallet/UserWalletHistoryTable";
import { useResponsive } from "../../hooks/useResponsive";
import { useQuery } from "@tanstack/react-query";
import { getWalletOverview } from "../../api/wallet";
import { StatCardData } from "../../components/user-dashboard/StatCards";

const CURRENT_USER_ID = "your-actual-user-id";
const UserWallet: React.FC = () => {
  const { isMobile, isTablet } = useResponsive();
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit");
  // State for overview cards
  const [walletCards, setWalletCards] = useState<StatCardData[]>([]);

  const tabs = [
    {
      id: "deposit" as const,
      label: "Deposit",
      icon: TrendingUp,
      color: "#2563eb",
    },
    {
      id: "withdraw" as const,
      label: "Withdraw",
      icon: TrendingDown,
      color: "#2563eb",
    },
  ];

  const {
    data: overviewRes,
    isLoading: walletLoading,
    isError: walletError,
  } = useQuery({
    queryKey: ["walletOverview"],
    queryFn: getWalletOverview,
  });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

  // Build cards when data arrives
  useEffect(() => {
    if (overviewRes?.success && overviewRes.data) {
      const { availableBalance, totalDeposited, totalWithdrawn } = overviewRes.data;
      setWalletCards([
        { title: "Available Balance", value: formatCurrency(availableBalance), change: "", isPositive: true, chartColor: "#2563eb" },
        { title: "Total Deposited", value: formatCurrency(totalDeposited), change: "", isPositive: true, chartColor: "#2563eb" },
        { title: "Total Withdrawn", value: formatCurrency(totalWithdrawn), change: "", isPositive: false, chartColor: "#2563eb" },
      ]);
    }
  }, [overviewRes]);

  return (
    <div
      className="container"
      style={{
        padding: isMobile ? 16 : isTablet ? 24 : 32,
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: isMobile ? 24 : 32 }}>
        <h1
          style={{
            fontSize: isMobile ? 24 : isTablet ? 26 : 28,
            fontWeight: 700,
            color: "#fff",
            margin: "0 0 8px 0",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Wallet size={isMobile ? 24 : isTablet ? 26 : 28} color="#60a5fa" />
          My Wallet
        </h1>
      </div>

      {/* Stat Cards */}
      <StatCards cards={walletCards} />

      {/* Tabs */}
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: isMobile ? 16 : isTablet ? 20 : 24,
          border: "1px solid #334155",
          marginTop: isMobile ? 16 : 24,
          width: "100%",
          maxWidth: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: isMobile ? 4 : 8,
            marginBottom: isMobile ? 24 : 32,
            borderBottom: "1px solid #334155",
            paddingBottom: isMobile ? 12 : 16,
            flexWrap: isMobile ? "wrap" : "nowrap",
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? tab.color : "transparent",
                color: activeTab === tab.id ? "#fff" : "#94a3b8",
                border: "none",
                borderRadius: 8,
                padding: isMobile ? "8px 12px" : "12px 20px",
                fontSize: isMobile ? 12 : 14,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: isMobile ? 4 : 8,
                transition: "all 0.2s",
                flex: isMobile ? 1 : "auto",
                minWidth: isMobile ? "auto" : "fit-content",
              }}
            >
              <tab.icon size={isMobile ? 16 : 18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "deposit" && (
            <>
              <UserDepositForm />
              <UserWalletHistoryTable
                type="received"
                currentUserId={CURRENT_USER_ID}
              />
            </>
          )}
          {activeTab === "withdraw" && (
            <>
              <UserWithdrawForm />
              <UserWalletHistoryTable
                type="sent"
                currentUserId={CURRENT_USER_ID}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserWallet;
