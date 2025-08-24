import React from "react";
import StatCards from "../../components/user-dashboard/StatCards";
import { getUserWallet } from "../../api/userWallet";
import QuickActions from "../../components/user-dashboard/QuickActions";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import InterestTrendsChart from "../../components/user-dashboard/InterestTrendsChart";
import RecentActivityTable from "../../components/user-activity/RecentActivityTable";
import PendingSellRequestsPanel from "../../components/user-dashboard/PendingSellRequestsPanel";
import PendingWithdrawalsPanel from "../../components/user-dashboard/PendingWithdrawalsPanel";
import ShareTrendsWidget, {
  ShareTrendsWidgetData,
} from "../../components/ShareTrendsWidget";
import { useResponsive, useResponsiveGrid } from "../../hooks/useResponsive";
import { useQuery } from "@tanstack/react-query";

const sharePriceData = [
  { name: "Company A", value: 150, previousValue: 120 },
  { name: "Company B", value: 180, previousValue: 140 },
  { name: "Company C", value: 220, previousValue: 180 },
  { name: "Company D", value: 195, previousValue: 160 },
  { name: "Company E", value: 165, previousValue: 135 },
  { name: "Company F", value: 240, previousValue: 200 },
  { name: "Company G", value: 175, previousValue: 145 },
  { name: "Company H", value: 200, previousValue: 170 },
  { name: "Company I", value: 185, previousValue: 155 },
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
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const rightGridColumns = useResponsiveGrid(1);

  const {
    data: walletData,
    isLoading: walletLoading,
    isError: walletError,
  } = useQuery({
    queryKey: ["userWallet"],
    queryFn: getUserWallet,
  });

  const dashboardGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: isDesktop ? "2fr 1fr" : "1fr",
    gap: isMobile ? 12 : isTablet ? 16 : 20,
    padding: isMobile ? "8px 8px 0 8px" : "16px 16px 0 16px",
    minHeight: "100vh",
    background: "#181c2f",
    width: "100%",
    maxWidth: "100%",
    overflowX: "hidden",
  };

  const mainColStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: isMobile ? 12 : isTablet ? 16 : 20,
    width: "100%",
    maxWidth: "100%",
  };

  const rightColStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: isMobile ? 12 : isTablet ? 16 : 20,
    width: "100%",
    maxWidth: "100%",
  };

  return (
    <div className="dashboard-grid container" style={dashboardGridStyle}>
      {/* Main Content */}
      <div className="dashboard-main main-content" style={mainColStyle}>
        <h1
          style={{
            color: "#fff",
            fontSize: isMobile ? 20 : isTablet ? 22 : 24,
            fontWeight: 700,
            marginBottom: 0,
          }}
        >
          Dashboard
        </h1>
        <StatCards walletBalance={walletData?.balance ?? 0} />
        <QuickActions />
        <AreaChart title="Share Prices" data={sharePriceData} />
        <ShareTrendsWidget data={shareTrendsData} />
        <InterestTrendsChart />
      </div>
      {/* Right Sidebar Panels */}
      <div className="dashboard-right flex flex-col" style={rightColStyle}>
        <PendingSellRequestsPanel />
        <PendingWithdrawalsPanel />
        <RecentActivityTable />
      </div>
    </div>
  );
};

export default UserDashboard;
