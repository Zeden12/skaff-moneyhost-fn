import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StatCards from "./StatCards";
import BalanceCard from "./BalanceCard";
import Chart from "./Chart";
import PendingWithdrawalsTable from "./PendingWithdrawalsTable";
import PendingDepositsCard from "./PendingDepositsCard";
import ScrollToTop from "./ScrollToTop";

const AgentDashboard: React.FC = () => {
  // Mock balance data for the agent
  const balanceData = {
    currentBalance: 1250000,
    totalDeposits: 3500000,
    totalWithdrawals: 2250000,
    todayDeposits: 450000,
    todayWithdrawals: 300000,
  };

  // Responsive styles for grid layout
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerHTML = `
      @media (max-width: 1200px) {
        .agent-dashboard-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        .agent-dashboard-main { gap: 24px !important; }
        .agent-dashboard-stat-row { grid-template-columns: 1fr !important; gap: 24px !important; }
        .agent-dashboard-bottom-row { grid-template-columns: 1fr !important; gap: 24px !important; }
        .agent-dashboard-right { flex-direction: row !important; gap: 24px !important; }
      }
      @media (max-width: 700px) {
        .agent-dashboard-grid { padding: 12px !important; gap: 12px !important; }
        .agent-dashboard-main { gap: 12px !important; }
        .agent-dashboard-stat-row { gap: 12px !important; }
        .agent-dashboard-bottom-row { gap: 12px !important; }
        .agent-dashboard-right { gap: 12px !important; }
      }
    `;
    styleSheet.id = "agent-dashboard-responsive-style";
    if (!document.head.querySelector("#agent-dashboard-responsive-style")) {
      document.head.appendChild(styleSheet);
    }
    return () => {
      if (document.head.querySelector("#agent-dashboard-responsive-style")) {
        document.head.removeChild(styleSheet);
      }
    };
  }, []);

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
  const statRowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 32,
  };
  const bottomRowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 32,
  };
  const rightColStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 32,
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        background: "#0f172a",
      }}
    >
      <Sidebar />
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Header />
        <div className="agent-dashboard-grid" style={dashboardGridStyle}>
          {/* Left Main Content */}
          <div className="agent-dashboard-main" style={mainColStyle}>
            {/* Stats Cards Row */}
            <StatCards />
            {/* Chart */}
            <Chart />
            {/* Bottom Row: (You can add more agent-specific panels here) */}
            <div className="agent-dashboard-bottom-row" style={bottomRowStyle}>
              {/* For now, just repeat Chart or add more agent widgets if needed */}
              {/* <Chart /> */}
              {/* Placeholder for future widgets */}
            </div>
          </div>
          {/* Right Sidebar Panels */}
          <div className="agent-dashboard-right" style={rightColStyle}>
            <BalanceCard balanceData={balanceData} />
            <PendingDepositsCard />
            <PendingWithdrawalsTable />
          </div>
        </div>
        <ScrollToTop />
      </main>
    </div>
  );
};

export default AgentDashboard;
