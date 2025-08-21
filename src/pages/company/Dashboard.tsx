import React from "react";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import InterestChart from "../../components/company-dashboard/InterestChart";
import UpcomingPayoutsPanel from "../../components/company-dashboard/UpcomingPayoutsPanel";
import RecentTransactionsPanel from "../../components/company-dashboard/RecentTransactionsPanel";
import CompanyLayout from "../../layouts/CompanyLayout";
import {
  getCompanyDashboard,
  getCompanyUpcomingPayouts,
  getCompanyRecentTransactions,
  DashboardStats,
  UpcomingPayout,
  RecentTransaction,
} from "../../api/company/dashboard";

const dashboardGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: 32,
  padding: "24px 24px 0 24px",
  minHeight: "100vh",
  background: "#0f172a",
};
const mainColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 32,
};
const rightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 32,
};

const Dashboard: React.FC = () => {
  const [stats, setStats] = React.useState<DashboardStats | null>(null);
  const [upcomingPayouts, setUpcomingPayouts] = React.useState<UpcomingPayout[]>([]);
  const [recentTransactions, setRecentTransactions] = React.useState<RecentTransaction[]>([]);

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
        console.log("Loading dashboard data...");
        
        const statsData = await getCompanyDashboard();
        console.log("Stats data:", statsData);
        setStats(statsData);
        
        const payouts = await getCompanyUpcomingPayouts();
        console.log("Payouts data:", payouts);
        setUpcomingPayouts(payouts);
        
        const transactions = await getCompanyRecentTransactions();
        console.log("Transactions data:", transactions);
        setRecentTransactions(transactions);
      } catch (error) {
        console.error("Error loading company dashboard data:", error);
      }
    }
    loadData();
  }, []);

  // Add responsive styles
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerHTML = `
      html, body { 
        overflow-x: hidden !important; 
        max-width: 100vw !important;
        width: 100% !important;
      }
      .company-dashboard-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 24px;
        margin-bottom: 32px;
        width: 100%;
        max-width: 100%;
        min-width: 0;
      }
      .company-dashboard-bottom {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        width: 100%;
        max-width: 100%;
        min-width: 0;
      }
      @media (max-width: 1200px) {
        .company-dashboard-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .company-dashboard-bottom { grid-template-columns: 1fr; gap: 20px; }
      }
      @media (max-width: 700px) {
        .company-dashboard-grid { grid-template-columns: 1fr; gap: 16px; }
        .company-dashboard-bottom { gap: 16px; }
      }
      .company-dashboard-bg { 
        background: #0f172a !important; 
        width: 100% !important;
        max-width: 100% !important;
        overflow-x: hidden !important;
      }
    `;
    styleSheet.id = "company-dashboard-responsive-style";
    if (!document.head.querySelector("#company-dashboard-responsive-style")) {
      document.head.appendChild(styleSheet);
    }
    return () => {
      if (document.head.querySelector("#company-dashboard-responsive-style")) {
        document.head.removeChild(styleSheet);
      }
    };
  }, []);

  // Early return for loading state (after all hooks)
  if (!stats) {
    return <div>Loading...</div>;
  }

  const dashboardCards: StatCardData[] = [
    { title: "Wallet Balance", value: formatCurrency(stats.walletBalance), change: "", isPositive: true, chartColor: "#2563eb" },
    { title: "Shares Sold", value: stats.sharesSold.toLocaleString(), change: "", isPositive: true, chartColor: "#a78bfa" },
    { title: "Shares Remaining", value: stats.sharesRemaining.toLocaleString(), change: "", isPositive: false, chartColor: "#fbbf24" },
    { title: "Total Investors", value: stats.totalInvestors.toLocaleString(), change: "", isPositive: true, chartColor: "#10b981" },
  ];

  return (
    <CompanyLayout>
      <div className="dashboard-grid" style={dashboardGridStyle}>
        {/* Main Content */}
        <div className="dashboard-main" style={mainColStyle}>
          <h1
            style={{
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
              marginBottom: 0,
            }}
          >
            Dashboard
          </h1>
          <StatCards cards={dashboardCards} />
          <InterestChart />
        </div>
        {/* Right Sidebar Panels */}
        <div className="dashboard-right" style={rightColStyle}>
          <UpcomingPayoutsPanel payouts={upcomingPayouts} />
          <RecentTransactionsPanel transactions={recentTransactions} />
        </div>
      </div>
    </CompanyLayout>
  );
};

export default Dashboard;
