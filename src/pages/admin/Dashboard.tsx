import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import PendingVerificationPanel from "../../components/admin-dashboard/PendingVerificationPanel";
import PendingWithdrawalsPanel from "../../components/admin-dashboard/PendingWithdrawalsPanel";
import PendingCompanySavingsPanel from "../../components/admin-dashboard/PendingCompanySavingsPanel";
//import PendingSellRequestsPanel from "../../components/admin-dashboard/PendingSellRequestsPanel";
// import UserActivityOverviewPanel from "../../components/admin-dashboard/UserActivityOverviewPanel";
// import RecentPlatformActivityPanel from "../../components/admin-dashboard/RecentPlatformActivityPanel";
import ShareTrendsWidget, {
  ShareTrendsWidgetData,
} from "../../components/ShareTrendsWidget";
import { useQuery } from "@tanstack/react-query";
import { getAdminDashboardStats } from "../../api/admin-dashboard";

// --- Mock Data for charts and activities ---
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

const AdminDashboard: React.FC = () => {
  // Fetch real admin dashboard statistics
  const { data: dashboardStats, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ['adminDashboardStats'],
    queryFn: getAdminDashboardStats,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // const [sellRequests, setSellRequests] = useState(initialSellRequests);

  // Format currency for display as full number
  const formatCurrency = (amount: number) => `RWF ${amount.toLocaleString()}`;

  // Create stat cards from real data
  const createStatCards = () => {
    if (statsLoading) {
      return [
        {
          title: "Loading...",
          value: "...",
          change: "0%",
          isPositive: true,
          chartColor: "#6b7280",
        },
      ];
    }

    if (statsError || !dashboardStats?.success) {
      return [
        {
          title: "Error",
          value: "Failed to load",
          change: "0%",
          isPositive: false,
          chartColor: "#ef4444",
        },
      ];
    }

    const stats = dashboardStats.data;
    
    return [
      {
        title: "Total Platform Balance",
        value: formatCurrency(stats.totalPlatformBalance.value),
        change: stats.totalPlatformBalance.change,
        isPositive: stats.totalPlatformBalance.isPositive,
        chartColor: "#2563eb",
      },
      {
        title: "Total Active Investments",
        value: formatCurrency(stats.totalActiveInvestments.value),
        change: stats.totalActiveInvestments.change,
        isPositive: stats.totalActiveInvestments.isPositive,
        chartColor: "#10b981",
      },
      {
        title: "Pending Withdrawals Value",
        value: formatCurrency(stats.pendingWithdrawalsValue.value),
        change: stats.pendingWithdrawalsValue.change,
        isPositive: stats.pendingWithdrawalsValue.isPositive,
        chartColor: "#f59e0b",
      },
      {
        title: "Active Users Count",
        value: stats.activeUsersCount.value.toLocaleString(),
        change: stats.activeUsersCount.change,
        isPositive: stats.activeUsersCount.isPositive,
        chartColor: "#3b82f6",
      },
      {
        title: "Company Savings Balance",
        value: formatCurrency(stats.companySavingsBalance.value),
        change: stats.companySavingsBalance.change,
        isPositive: stats.companySavingsBalance.isPositive,
        chartColor: "#8b5cf6",
      },
      {
        title: "Company Balance",
        value: formatCurrency(stats.companyBalance.value),
        change: stats.companyBalance.change,
        isPositive: stats.companyBalance.isPositive,
        chartColor: "#06b6d4",
      },
    ];
  };

  const statCards = createStatCards();

  // const handleApproveSellRequest = (requestId: string) => {
  //   setSellRequests((prev) =>
  //     prev.map((req) =>
  //       req.id === requestId ? { ...req, status: "approved" as const } : req
  //     )
  //   );
  // };
  // const handleRejectSellRequest = (requestId: string) => {
  //   setSellRequests((prev) =>
  //     prev.map((req) =>
  //       req.id === requestId ? { ...req, status: "rejected" as const } : req
  //     )
  //   );
  // };

  const shareTrendsData: ShareTrendsWidgetData = {
    status: "buy",
    endsIn: "2d 5h",
    nextPayout: "Sep 25, 2025",
    chart: {
      dates: ["Jul 10", "Jul 11", "Jul 12", "Jul 13", "Jul 14"],
      bought: [20, 35, 40, 30, 50],
      sold: [10, 15, 25, 20, 30],
    },
  };

  return (
    <div className="w-full min-h-screen bg-slate-900 px-2 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main content (left, spans 2 columns on desktop) */}
      <div className="flex flex-col gap-6 col-span-1 lg:col-span-2">
        {/* Stats Cards Row */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6 mb-6">
          {statCards.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>
        <div className="w-full overflow-x-auto">
          <div className="min-w-[340px] md:min-w-0 md:w-full">
            <AreaChart title="Share Prices" data={sharePriceData} />
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <div className="min-w-[340px] md:min-w-0 md:w-full">
            <ShareTrendsWidget data={shareTrendsData} />
          </div>
        </div>
        {/* On mobile/tablet, show right panels below main content */}
        <div className="block lg:hidden w-full">
          {/* <div className="w-full mt-6">
            <RecentPlatformActivityPanel
              title="Recent Platform Activity"
              activities={recentActivities}
            />
          </div> */}
          <div className="flex flex-col gap-6 mt-6">
            <PendingWithdrawalsPanel title="User Withdrawal Requests" />
            <PendingVerificationPanel title="Pending Verification Requests" />
            <PendingCompanySavingsPanel title="Company Savings Withdrawals" />
            {/* <VipRoomRequestsPanel /> */}
            {/* <PendingSellRequestsPanel
              title="Pending Sell Requests"
              requests={sellRequests}
              onApprove={handleApproveSellRequest}
              onReject={handleRejectSellRequest}
            /> */}
            {/* <UserActivityOverviewPanel
              title="User Activity Overview"
              activities={userActivities}
            /> */}
          </div>
        </div>
      </div>
      {/* Right sidebar for desktop */}
      <div className="hidden lg:flex flex-col gap-6">
        {/* <div className="w-full">
          <RecentPlatformActivityPanel
            title="Recent Platform Activity"
            activities={recentActivities}
          />
        </div> */}
        <PendingWithdrawalsPanel title="User Withdrawal Requests" />
        <PendingVerificationPanel title="Pending Verification Requests" />
        <PendingCompanySavingsPanel title="Company Savings Withdrawals" />
        {/* <VipRoomRequestsPanel /> */}
        {/* <PendingSellRequestsPanel
          title="Pending Sell Requests"
          requests={sellRequests}
          onApprove={handleApproveSellRequest}
          onReject={handleRejectSellRequest}
        /> */}
        {/* <UserActivityOverviewPanel
          title="User Activity Overview"
          activities={userActivities}
        /> */}
      </div>
    </div>
  );
};

export default AdminDashboard;
