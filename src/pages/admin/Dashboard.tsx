import React, { useState } from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import PendingVerificationPanel from "../../components/admin-dashboard/PendingVerificationPanel";
import PendingWithdrawalsPanel from "../../components/admin-dashboard/PendingWithdrawalsPanel";
import PendingSellRequestsPanel from "../../components/admin-dashboard/PendingSellRequestsPanel";
import UserActivityOverviewPanel from "../../components/admin-dashboard/UserActivityOverviewPanel";
import RecentPlatformActivityPanel from "../../components/admin-dashboard/RecentPlatformActivityPanel";
import ShareTrendsWidget, {
  ShareTrendsWidgetData,
} from "../../components/ShareTrendsWidget";
import VipRoomRequestsPanel from "../../components/admin-dashboard/VipRoomRequestsPanel";

// --- Mock Data ---
const mockInvestments = [
  { id: "i1", value: 1000 },
  { id: "i2", value: 2000 },
  { id: "i3", value: 1500 },
  { id: "i4", value: 600 },
  { id: "i5", value: 3000 },
  { id: "i6", value: 2500 },
  { id: "i7", value: 5000 },
  { id: "i8", value: 800 },
  { id: "i9", value: 1200 },
  { id: "i10", value: 400 },
];
const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.value, 0);

const sellingStats = {
  totalSellRequests: 12500000, // $12.5M
  approvedSales: 11300000, // $11.3M
  rejectedSales: 1200000, // $1.2M
  pendingRequests: 1500000, // $1.5M
};

const statCards = [
  {
    title: "Total Balance",
    value: "$ 19,750",
    change: "11.94%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Total Expense",
    value: "$ 11,375",
    change: "19.91%",
    isPositive: false,
    chartColor: "#1e40af",
  },
  {
    title: "Total Amount Invested",
    value: `$${totalInvested.toLocaleString()}`,
    change: "21.17%",
    isPositive: true,
    chartColor: "#3b82f6",
  },
  {
    title: "Total Sell Requests",
    value: `$${(sellingStats.totalSellRequests / 1000000).toFixed(1)}M`,
    change: "15.2%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Approved Sales",
    value: `$${(sellingStats.approvedSales / 1000000).toFixed(1)}M`,
    change: "12.8%",
    isPositive: true,
    chartColor: "#10b981",
  },
  {
    title: "Pending Sell Requests",
    value: `$${(sellingStats.pendingRequests / 1000000).toFixed(1)}M`,
    change: "8.5%",
    isPositive: false,
    chartColor: "#f59e0b",
  },
];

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

const pendingWithdrawals = [
  {
    id: "w1",
    userId: "1",
    userName: "John Doe",
    userEmail: "john@example.com",
    agentId: "a1",
    agentName: "Agent Branch A",
    amount: 500,
    status: "pending" as const,
    createdAt: "2024-06-15T10:30:00Z",
  },
  {
    id: "w2",
    userId: "2",
    userName: "Alice Smith",
    userEmail: "alice@example.com",
    agentId: "a2",
    agentName: "Agent Branch B",
    amount: 1200,
    status: "pending" as const,
    createdAt: "2024-06-15T09:15:00Z",
  },
  {
    id: "w3",
    userId: "3",
    userName: "Bob Brown",
    userEmail: "bob@example.com",
    agentId: "a1",
    agentName: "Agent Branch A",
    amount: 750,
    status: "pending" as const,
    createdAt: "2024-06-15T08:45:00Z",
  },
];

const userActivities = [
  { label: "New Users", color: "#2563eb", percentage: 85 },
  { label: "Approved verifications", color: "#1e40af", percentage: 70 },
  { label: "Shares bought", color: "#3b82f6", percentage: 65 },
  { label: "Withdrawals", color: "#2563eb", percentage: 45 },
  { label: "Deposits", color: "#1e40af", percentage: 80 },
];

const recentActivities = [
  {
    action: "Withdrawal by John Doe",
    user: "John Doe",
    amount: "-$200",
    type: "withdrawal" as const,
  },
  {
    action: "Share bought by Alice",
    user: "Alice Johnson",
    amount: "+$1,000",
    type: "purchase" as const,
  },
  {
    action: "Interest distributed to users",
    user: "System",
    amount: "-$875",
    type: "distribution" as const,
  },
];

// --- Sell Requests State and Handlers ---
const initialSellRequests = [
  {
    id: "sr1",
    userId: "u1",
    userName: "John Doe",
    userEmail: "john@example.com",
    shareId: "s1",
    shareName: "Company A",
    sharesToSell: 5,
    currentPrice: 100000,
    sellingPrice: 105000,
    totalValue: 525000,
    requestDate: "2024-06-15T10:30:00Z",
    status: "pending" as const,
    holdingPeriod: 4,
  },
  {
    id: "sr2",
    userId: "u2",
    userName: "Alice Smith",
    userEmail: "alice@example.com",
    shareId: "s2",
    shareName: "Company B",
    sharesToSell: 3,
    currentPrice: 80000,
    sellingPrice: 85000,
    totalValue: 255000,
    requestDate: "2024-06-14T14:20:00Z",
    status: "approved" as const,
    holdingPeriod: 6,
  },
  {
    id: "sr3",
    userId: "u3",
    userName: "Bob Brown",
    userEmail: "bob@example.com",
    shareId: "s1",
    shareName: "Company A",
    sharesToSell: 2,
    currentPrice: 100000,
    sellingPrice: 95000,
    totalValue: 190000,
    requestDate: "2024-06-13T09:15:00Z",
    status: "rejected" as const,
    holdingPeriod: 2,
  },
  {
    id: "sr4",
    userId: "u4",
    userName: "Maria Garcia",
    userEmail: "maria@example.com",
    shareId: "s3",
    shareName: "Company C",
    sharesToSell: 8,
    currentPrice: 120000,
    sellingPrice: 125000,
    totalValue: 1000000,
    requestDate: "2024-06-12T16:45:00Z",
    status: "pending" as const,
    holdingPeriod: 5,
  },
  {
    id: "sr5",
    userId: "u5",
    userName: "David Kim",
    userEmail: "david@example.com",
    shareId: "s2",
    shareName: "Company B",
    sharesToSell: 4,
    currentPrice: 80000,
    sellingPrice: 82000,
    totalValue: 328000,
    requestDate: "2024-06-11T11:30:00Z",
    status: "pending" as const,
    holdingPeriod: 3,
  },
];

const AdminDashboard: React.FC = () => {
  const [sellRequests, setSellRequests] = useState(initialSellRequests);

  const handleApproveSellRequest = (requestId: string) => {
    setSellRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "approved" as const } : req
      )
    );
  };
  const handleRejectSellRequest = (requestId: string) => {
    setSellRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "rejected" as const } : req
      )
    );
  };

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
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
          <div className="w-full mt-6">
            <RecentPlatformActivityPanel
              title="Recent Platform Activity"
              activities={recentActivities}
            />
          </div>
          <div className="flex flex-col gap-6 mt-6">
            <VipRoomRequestsPanel />
            <PendingVerificationPanel title="Pending Verification Requests" />
            <PendingWithdrawalsPanel
              title="Pending Withdrawal Requests"
              withdrawals={pendingWithdrawals}
            />
            <PendingSellRequestsPanel
              title="Pending Sell Requests"
              requests={sellRequests}
              onApprove={handleApproveSellRequest}
              onReject={handleRejectSellRequest}
            />
            <UserActivityOverviewPanel
              title="User Activity Overview"
              activities={userActivities}
            />
          </div>
        </div>
      </div>
      {/* Right sidebar for desktop */}
      <div className="hidden lg:flex flex-col gap-6">
        <div className="w-full">
          <RecentPlatformActivityPanel
            title="Recent Platform Activity"
            activities={recentActivities}
          />
        </div>
        <VipRoomRequestsPanel />
        <PendingVerificationPanel title="Pending Verification Requests" />
        <PendingWithdrawalsPanel
          title="Pending Withdrawal Requests"
          withdrawals={pendingWithdrawals}
        />
        <PendingSellRequestsPanel
          title="Pending Sell Requests"
          requests={sellRequests}
          onApprove={handleApproveSellRequest}
          onReject={handleRejectSellRequest}
        />
        <UserActivityOverviewPanel
          title="User Activity Overview"
          activities={userActivities}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
