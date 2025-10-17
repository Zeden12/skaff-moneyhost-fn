import React from "react";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import InterestChart from "../../components/company-dashboard/InterestChart";
import UpcomingPayoutsPanel from "../../components/company-dashboard/UpcomingPayoutsPanel";
import RecentTransactionsPanel from "../../components/company-dashboard/RecentTransactionsPanel";
import {
  getCompanyDashboard,
  getCompanyUpcomingPayouts,
  getCompanyRecentTransactions,
  DashboardStats,
  UpcomingPayout,
  RecentTransaction,
} from "../../api/company/dashboard";

// ...existing code...

const Dashboard: React.FC = () => {
  const [stats, setStats] = React.useState<DashboardStats | null>(null);
  const [upcomingPayouts, setUpcomingPayouts] = React.useState<
    UpcomingPayout[]
  >([]);
  const [recentTransactions, setRecentTransactions] = React.useState<
    RecentTransaction[]
  >([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Load dashboard data
  React.useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        
        const statsData = await getCompanyDashboard();
        setStats(statsData);

        const payouts = await getCompanyUpcomingPayouts();
        setUpcomingPayouts(payouts);

        const transactions = await getCompanyRecentTransactions();
        setRecentTransactions(transactions);
        
        setLoading(false);
      } catch (error) {
        console.error("Error loading company dashboard data:", error);
        setError(error instanceof Error ? error.message : "Failed to load dashboard data");
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // ...existing code...

  // Early return for loading state
  if (loading) {
    return (
      <div className="bg-slate-900 min-h-screen w-full flex items-center justify-center">
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    );
  }

  // Early return for error state
  if (error) {
    return (
      <div className="bg-slate-900 min-h-screen w-full flex items-center justify-center">
        <div className="text-red-500 text-xl">Error: {error}</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="bg-slate-900 min-h-screen w-full flex items-center justify-center">
        <div className="text-white text-xl">No data available</div>
      </div>
    );
  }

  const dashboardCards: StatCardData[] = [
    {
      title: "Wallet Balance",
      value: formatCurrency(stats.walletBalance),
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Shares Sold",
      value: stats.sharesSold.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Shares Remaining",
      value: stats.sharesRemaining.toLocaleString(),
      change: "",
      isPositive: false,
      chartColor: "#fbbf24",
    },
    {
      title: "Total Investors",
      value: stats.totalInvestors.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#10b981",
    },
  ];

  return (
    <div className="bg-slate-900 min-h-screen w-full px-4 py-4 overflow-auto max-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <h1 className="text-white text-2xl md:text-3xl font-bold mb-0">
            Dashboard
          </h1>
          <StatCards cards={dashboardCards} />
          <InterestChart />
        </div>
        {/* Right Sidebar Panels */}
        <div className="flex flex-col gap-6">
          <UpcomingPayoutsPanel payouts={upcomingPayouts} />
          <RecentTransactionsPanel transactions={recentTransactions} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
