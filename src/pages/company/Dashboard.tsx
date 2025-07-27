import React from "react";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import InterestChart from "../../components/company-dashboard/InterestChart";
import UpcomingPayoutsPanel from "../../components/company-dashboard/UpcomingPayoutsPanel";
import RecentTransactionsPanel from "../../components/company-dashboard/RecentTransactionsPanel";
import { Wallet, PieChart, PackageCheck, Users } from "lucide-react";
import CompanyLayout from "../../layouts/CompanyLayout";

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

const investmentData = [
  { name: "Company A", value: 3000, previousValue: 2500 },
  { name: "Company B", value: 2800, previousValue: 3200 },
  { name: "Company C", value: 3500, previousValue: 2800 },
  { name: "Company D", value: 3719, previousValue: 3200 },
  { name: "Company E", value: 3200, previousValue: 2900 },
  { name: "Company F", value: 3800, previousValue: 3500 },
  { name: "Company G", value: 3400, previousValue: 3100 },
  { name: "Company H", value: 3600, previousValue: 3300 },
  { name: "Company I", value: 3900, previousValue: 3700 },
  { name: "Company J", value: 4100, previousValue: 3900 },
];

const dashboardCards: StatCardData[] = [
  {
    title: "Wallet Balance",
    value: "1,200,000 RWF",
    change: "+3.2%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Shares Sold",
    value: "3,500",
    change: "+2.1%",
    isPositive: true,
    chartColor: "#a78bfa",
  },
  {
    title: "Shares Remaining",
    value: "1,500",
    change: "-1.5%",
    isPositive: false,
    chartColor: "#fbbf24",
  },
  {
    title: "Total Investors",
    value: "120",
    change: "+0.8%",
    isPositive: true,
    chartColor: "#10b981",
  },
];

const Dashboard: React.FC = () => {
  // Mock data for stat cards
  const walletBalance = 1200000;
  const sharesSold = 3500;
  const sharesRemaining = 1500;
  const totalInvestors = 120;

  // Mock data for upcoming payouts
  const upcomingPayouts = [
    {
      shareName: "Inzozi Motors",
      investors: 42,
      interestRate: 15,
      nextPayoutDate: "2025-10-02",
      totalDue: 420000,
    },
    {
      shareName: "Saka Microtech",
      investors: 25,
      interestRate: 12,
      nextPayoutDate: "2025-10-10",
      totalDue: 210000,
    },
    {
      shareName: "GreenEnergy Ltd",
      investors: 38,
      interestRate: 18,
      nextPayoutDate: "2025-10-15",
      totalDue: 380000,
    },
  ];

  // Mock data for recent transactions
  const recentTransactions = [
    {
      user: "Alex M.",
      amount: 50000,
      share: "Inzozi Motors",
      date: "2025-07-10",
    },
    {
      user: "Diane K.",
      amount: 75000,
      share: "GreenEnergy",
      date: "2025-07-08",
    },
    {
      user: "John S.",
      amount: 100000,
      share: "Saka Microtech",
      date: "2025-07-05",
    },
    {
      user: "Sarah L.",
      amount: 60000,
      share: "Inzozi Motors",
      date: "2025-07-03",
    },
    {
      user: "Mike R.",
      amount: 45000,
      share: "GreenEnergy",
      date: "2025-07-01",
    },
  ];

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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
