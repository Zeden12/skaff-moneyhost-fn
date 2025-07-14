import React from "react";
import CompanyLayout from "../../layouts/CompanyLayout";
import StatCard from "../../components/company-dashboard/StatCard";
import InterestChart from "../../components/company-dashboard/InterestChart";
import UpcomingPayoutsPanel from "../../components/company-dashboard/UpcomingPayoutsPanel";
import RecentTransactionsPanel from "../../components/company-dashboard/RecentTransactionsPanel";
import { Wallet, PieChart, PackageCheck, Users } from "lucide-react";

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
      <div
        className="company-dashboard-bg"
        style={{
          minHeight: "100vh",
          width: "100%",
          background: "#0f172a",
          padding: "24px 24px 0 24px",
          overflowX: "hidden",
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 24,
            color: "#fff",
          }}
        >
          Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="company-dashboard-grid">
          <StatCard
            title="Wallet Balance"
            value={formatCurrency(walletBalance)}
            chartColor="#2563eb"
            icon={<Wallet size={24} />}
          />
          <StatCard
            title="Shares Sold"
            value={sharesSold.toLocaleString()}
            chartColor="#22d3ee"
            icon={<PieChart size={24} />}
          />
          <StatCard
            title="Shares Remaining"
            value={sharesRemaining.toLocaleString()}
            chartColor="#f59e0b"
            icon={<PackageCheck size={24} />}
          />
          <StatCard
            title="Total Investors"
            value={totalInvestors.toLocaleString()}
            chartColor="#10b981"
            icon={<Users size={24} />}
          />
        </div>

        {/* Interest Chart */}
        <div style={{ marginBottom: 32 }}>
          <InterestChart />
        </div>

        {/* Bottom Section: Upcoming Payouts and Recent Transactions */}
        <div className="company-dashboard-bottom">
          <UpcomingPayoutsPanel payouts={upcomingPayouts} />
          <RecentTransactionsPanel transactions={recentTransactions} />
        </div>
      </div>
    </CompanyLayout>
  );
};

export default Dashboard;
