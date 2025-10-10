import React, { useState, useEffect } from "react";
import { Wallet } from "lucide-react";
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
  // State for overview cards
  const [walletCards, setWalletCards] = useState<StatCardData[]>([]);

  const {
    data: overviewRes,
    // isLoading: walletLoading,
    // isError: walletError,
  } = useQuery({
    queryKey: ["walletOverview"],
    queryFn: getWalletOverview,
  });

  const formatCurrency = (amount: number) =>
    `RWF ${new Intl.NumberFormat("en-US").format(amount)}`;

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
        <p className="text-gray-400 text-sm">
          Manage your deposits, withdrawals, and view transaction history
        </p>
      </div>

      {/* Stat Cards */}
      <StatCards cards={walletCards} />

      {/* Action Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 mb-8">
        {/* Deposit Card */}
        <div className="bg-[#23263a] rounded-xl p-6 border border-[#334155]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-600/20 rounded-lg">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold">Deposit Funds</h3>
              <p className="text-gray-400 text-sm">Add money to your wallet</p>
            </div>
          </div>
          <UserDepositForm />
        </div>

        {/* Withdraw Card */}
        <div className="bg-[#23263a] rounded-xl p-6 border border-[#334155]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-600/20 rounded-lg">
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold">Withdraw Funds</h3>
              <p className="text-gray-400 text-sm">Transfer money from your account</p>
            </div>
          </div>
          <UserWithdrawForm />
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="bg-[#23263a] rounded-xl p-6 border border-[#334155]">
        <div className="mb-6">
          <h3 className="text-white text-xl font-semibold mb-2">Transaction History</h3>
          <p className="text-gray-400 text-sm">
            View all your deposits, withdrawals, and transaction records
          </p>
        </div>
        
        <UserWalletHistoryTable
          type="all"
          currentUserId={CURRENT_USER_ID}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          total={undefined}
        />
      </div>
    </div>
  );
};

export default UserWallet;
