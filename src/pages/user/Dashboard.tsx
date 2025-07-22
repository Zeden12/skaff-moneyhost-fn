import React from "react";
import StatCards from "../../components/user-dashboard/StatCards";
import InterestTrendsChart from "../../components/user-dashboard/InterestTrendsChart";
import RecentActivityTable from "../../components/user-dashboard/RecentActivityTable";
import PendingSellRequestsPanel from "../../components/user-dashboard/PendingSellRequestsPanel";
import PendingWithdrawalsPanel from "../../components/user-dashboard/PendingWithdrawalsPanel";

const dashboardGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: 32,
  padding: "24px 24px 0 24px",
  minHeight: "100vh",
  background: "#181c2f",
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

const UserDashboard: React.FC = () => {
  return (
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
        <StatCards />
        <InterestTrendsChart />
        <RecentActivityTable />
      </div>
      {/* Right Sidebar Panels */}
      <div className="dashboard-right" style={rightColStyle}>
        <PendingSellRequestsPanel />
        <PendingWithdrawalsPanel />
      </div>
    </div>
  );
};

export default UserDashboard;
