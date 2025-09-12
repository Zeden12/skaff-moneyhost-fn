import React, { useState, useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import StatCards from "../../components/user-dashboard/StatCards";
import UserDepositForm from "../../components/user-deposit/UserDepositForm";
import UserWithdrawForm from "../../components/user-withdrawals/WithdrawForm";
import UserWalletHistoryTable from "../../components/user-wallet/UserWalletHistoryTable";
import { useQuery } from "@tanstack/react-query";
import { getWalletOverview } from "../../api/wallet";
import { StatCardData } from "../../components/user-dashboard/StatCards";

const CURRENT_USER_ID = "your-actual-user-id";
const UserWallet: React.FC = () => {
  // Pagination state
  const PAGE_SIZE_OPTIONS = [5, 10, 20];
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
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
    // isLoading: walletLoading,
    // isError: walletError,
  } = useQuery({
    queryKey: ["walletOverview"],
    queryFn: getWalletOverview,
  });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  // Build cards when data arrives
  useEffect(() => {
    if (overviewRes?.success && overviewRes.data) {
      const { availableBalance, totalDeposited, totalWithdrawn } =
        overviewRes.data;
      setWalletCards([
        {
          title: "Available Balance",
          value: formatCurrency(availableBalance),
          change: "",
          isPositive: true,
          chartColor: "#2563eb",
        },
        {
          title: "Total Deposited",
          value: formatCurrency(totalDeposited),
          change: "",
          isPositive: true,
          chartColor: "#2563eb",
        },
        {
          title: "Total Withdrawn",
          value: formatCurrency(totalWithdrawn),
          change: "",
          isPositive: false,
          chartColor: "#2563eb",
        },
      ]);
    }
  }, [overviewRes]);

  return (
    <div className="w-full max-w-full px-4 md:px-8 overflow-x-hidden">
      {/* Header */}
      <div className="mb-8">
        <h1 className="flex items-center gap-3 text-white text-2xl md:text-3xl font-bold mb-2">
          <Wallet size={28} color="#60a5fa" />
          My Wallet
        </h1>
      </div>

      {/* Stat Cards */}
      <StatCards cards={walletCards} />

      {/* Tabs */}
      <div className="bg-[#23263a] rounded-xl p-4 md:p-6 border border-[#334155] mt-6 w-full max-w-full">
        <div className="flex gap-2 md:gap-4 mb-6 border-b border-[#334155] pb-3 flex-wrap md:flex-nowrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 md:gap-3 rounded-lg px-3 md:px-5 py-2 md:py-3 font-semibold text-sm md:text-base transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-transparent text-slate-400"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "deposit" && (
            <>
              <UserDepositForm />
              <div className="overflow-x-auto w-full sm:w-auto">
                <div className="min-w-[320px] max-w-xs sm:max-w-full">
                  <UserWalletHistoryTable
                    type="received"
                    currentUserId={CURRENT_USER_ID}
                    page={page}
                    pageSize={pageSize}
                    onPageChange={setPage}
                    onPageSizeChange={(size) => {
                      setPageSize(size);
                      setPage(1);
                    }}
                    total={undefined} // Will be set in the table from filtered data
                  />
                </div>
              </div>
            </>
          )}
          {activeTab === "withdraw" && (
            <>
              <UserWithdrawForm />
              <div className="overflow-x-auto w-full">
                <div className="min-w-[320px]">
                  <UserWalletHistoryTable
                    type="sent"
                    currentUserId={CURRENT_USER_ID}
                    page={page}
                    pageSize={pageSize}
                    onPageChange={setPage}
                    onPageSizeChange={(size) => {
                      setPageSize(size);
                      setPage(1);
                    }}
                    total={undefined} // Will be set in the table from filtered data
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserWallet;
