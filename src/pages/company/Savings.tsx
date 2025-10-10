import React, { useState, useEffect } from "react";
import { PiggyBank, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import StatCards, { StatCardData } from "../../components/company-dashboard/StatCards";
import CompanySavingsDepositForm from "../../components/company-savings/CompanySavingsDepositForm";
import CompanySavingsWithdrawForm from "../../components/company-savings/CompanySavingsWithdrawForm";
import CompanySavingsHistoryTable from "../../components/company-savings/CompanySavingsHistoryTable";
import PendingWithdrawalsTable from "../../components/company-savings/PendingWithdrawalsTable";
import { getSavingsOverview, SavingsBalance } from "../../api/company/savings";
import { showWarningToast } from "../../utils/errorHandler";

const CompanySavings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tabs = [
    {
      id: "deposit" as const,
      label: "Deposit to Savings",
      icon: TrendingUp,
      color: "#2563eb",
    },
    {
      id: "withdraw" as const,
      label: "Request Withdrawal",
      icon: TrendingDown,
      color: "#2563eb",
    },
  ];

  // State for overview cards
  const [savingsCards, setSavingsCards] = useState<StatCardData[]>([]);
  const [savingsData, setSavingsData] = useState<SavingsBalance | null>(null);

  // Helper to format currency
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);

  // Fetch savings overview on mount
  useEffect(() => {
    loadSavingsOverview();
  }, []);

  const loadSavingsOverview = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Try to load real data from API
      const data = await getSavingsOverview();
      setSavingsData(data);

      setSavingsCards([
        { 
          title: "Total Savings", 
          value: formatCurrency(data.totalSavings), 
          change: "", 
          isPositive: true, 
          chartColor: "#2563eb" 
        },
        { 
          title: "Total Deposits", 
          value: formatCurrency(data.totalDeposits), 
          change: "", 
          isPositive: true, 
          chartColor: "#10b981" 
        },
        { 
          title: "Total Withdrawals", 
          value: formatCurrency(data.totalWithdrawals), 
          change: "", 
          isPositive: false, 
          chartColor: "#ef4444" 
        },
        { 
          title: "Pending Withdrawals", 
          value: formatCurrency(data.pendingWithdrawals), 
          change: "", 
          isPositive: true, 
          chartColor: "#f59e0b" 
        },
      ]);
      
      // Trigger refresh for all child components
      setRefreshTrigger(prev => prev + 1);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load savings overview', error);
      
      // Fallback to mock data if API fails
      const mockData = {
        totalSavings: 125000,
        totalDeposits: 200000,
        totalWithdrawals: 75000,
        pendingWithdrawals: 5000,
        availableBalance: 125000,
      };
      
      setSavingsData(mockData);
      setSavingsCards([
        { 
          title: "Total Savings", 
          value: formatCurrency(mockData.totalSavings), 
          change: "", 
          isPositive: true, 
          chartColor: "#2563eb" 
        },
        { 
          title: "Total Deposits", 
          value: formatCurrency(mockData.totalDeposits), 
          change: "", 
          isPositive: true, 
          chartColor: "#10b981" 
        },
        { 
          title: "Total Withdrawals", 
          value: formatCurrency(mockData.totalWithdrawals), 
          change: "", 
          isPositive: false, 
          chartColor: "#ef4444" 
        },
        { 
          title: "Pending Withdrawals", 
          value: formatCurrency(mockData.pendingWithdrawals), 
          change: "", 
          isPositive: true, 
          chartColor: "#f59e0b" 
        },
      ]);
      
      // Show warning that connection failed
      showWarningToast("Unable to connect to server. Please check your connection and try again.");
      setError("Connection failed - please refresh to try again");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-900 min-h-screen w-full flex items-center justify-center">
        <div className="text-white text-xl">Loading savings data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-900 min-h-screen w-full flex items-center justify-center">
        <div className="text-red-400 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 min-h-screen w-full px-4 py-4 overflow-auto max-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Header */}
          <div className="flex items-center gap-3">
            <PiggyBank size={32} className="text-blue-400" />
            <div>
              <h1 className="text-white text-2xl md:text-3xl font-bold mb-0">
                Company Savings
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Manage your company savings and withdrawal requests
              </p>
            </div>
          </div>

          {/* Stat Cards */}
          <StatCards cards={savingsCards} />

          {/* Pending Withdrawals Section */}
          <PendingWithdrawalsTable refreshTrigger={refreshTrigger} />

          {/* Savings Transaction History */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign size={24} className="text-blue-400" />
              <h2 className="text-white text-xl font-semibold">
                Savings Transactions
              </h2>
            </div>
            <CompanySavingsHistoryTable key={`${savingsData?.totalSavings}-${Date.now()}`} />
          </div>
        </div>

        {/* Right Sidebar - Action Forms */}
        <div className="flex flex-col gap-6">
          {/* Tab Navigation */}
          <div className="bg-slate-800 rounded-xl p-1 border border-slate-700">
            <div className="grid grid-cols-2 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center justify-center gap-2 py-3 px-4 rounded-lg 
                    text-sm font-medium transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700'
                    }
                  `}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">
                    {tab.id === "deposit" ? "Deposit" : "Withdraw"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Form Panel */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 min-h-[400px]">
            {activeTab === "deposit" ? (
              <CompanySavingsDepositForm onSuccess={loadSavingsOverview} />
            ) : (
              <CompanySavingsWithdrawForm onSuccess={loadSavingsOverview} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanySavings;
