import React from "react";
import StatCards from "../../components/user-dashboard/StatCards";
import QuickActions from "../../components/user-dashboard/QuickActions";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import InterestTrendsChart from "../../components/user-dashboard/InterestTrendsChart";
import RecentActivityTable from "../../components/user-dashboard/RecentActivityTable";
import PendingSellRequestsPanel from "../../components/user-dashboard/PendingSellRequestsPanel";
import PendingWithdrawalsPanel from "../../components/user-dashboard/PendingWithdrawalsPanel";
import ShareTrendsWidget, {
  ShareTrendsWidgetData,
} from "../../components/ShareTrendsWidget";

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

const shareTrendsData: ShareTrendsWidgetData = {
  status: "sell",
  endsIn: "1d 12h",
  nextPayout: "Sep 30, 2025",
  chart: {
    dates: ["Jul 10", "Jul 11", "Jul 12", "Jul 13", "Jul 14"],
    bought: [12, 18, 22, 17, 25],
    sold: [8, 10, 15, 12, 18],
  },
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
        <QuickActions />
        <AreaChart title="Investments" data={investmentData} />
        <ShareTrendsWidget data={shareTrendsData} />
        <InterestTrendsChart />
      </div>
      {/* Right Sidebar Panels */}
      <div className="dashboard-right" style={rightColStyle}>
        <PendingSellRequestsPanel />
        <PendingWithdrawalsPanel />
        <RecentActivityTable />
      </div>
    </div>
  );
};

export default UserDashboard;
