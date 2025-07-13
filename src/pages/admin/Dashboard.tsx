import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import BarChart from "../../components/admin-dashboard/BarChart";
import PendingVerificationPanel from "../../components/admin-dashboard/PendingVerificationPanel";
import PendingWithdrawalsPanel from "../../components/admin-dashboard/PendingWithdrawalsPanel";
import UserActivityOverviewPanel from "../../components/admin-dashboard/UserActivityOverviewPanel";
import RecentPlatformActivityPanel from "../../components/admin-dashboard/RecentPlatformActivityPanel";

const Dashboard: React.FC = () => {
  // Add mock investments for demo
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
  const totalInvested = mockInvestments.reduce(
    (sum, inv) => sum + inv.value,
    0
  );

  // These would come from backend/api in a real app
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
  ];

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

  const shareData = [
    { month: "Jan", value: 20000 },
    { month: "Feb", value: 25000 },
    { month: "Mar", value: 18000 },
    { month: "Apr", value: 22000 },
    { month: "May", value: 28000 },
    { month: "Jun", value: 24000 },
    { month: "Jul", value: 30000 },
    { month: "Aug", value: 26000 },
    { month: "Sep", value: 32000 },
    { month: "Oct", value: 28000 },
    { month: "Nov", value: 25000 },
    { month: "Dec", value: 27000 },
  ];

  const pendingUsers = [
    {
      id: "1",
      name: "John Smith",
      avatar: "JS",
      email: "john.smith@example.com",
      phoneNumber: "+1234567890",
      verificationStatus: "pending" as const,
      documents: [
        {
          id: "doc1",
          type: "ID Card",
          status: "pending" as const,
          url: "#",
        },
        {
          id: "doc2",
          type: "Selfie",
          status: "pending" as const,
          url: "#",
        },
      ],
      createdAt: "2024-06-10T10:30:00Z",
    },
    {
      id: "2",
      name: "Mary Alice",
      avatar: "MA",
      email: "mary.alice@example.com",
      phoneNumber: "+1234567891",
      verificationStatus: "pending" as const,
      documents: [
        {
          id: "doc3",
          type: "Passport",
          status: "pending" as const,
          url: "#",
        },
        {
          id: "doc4",
          type: "Selfie",
          status: "pending" as const,
          url: "#",
        },
      ],
      createdAt: "2024-06-12T14:15:00Z",
    },
    {
      id: "3",
      name: "Axcel Linda",
      avatar: "AL",
      email: "axcel.linda@example.com",
      phoneNumber: "+1234567892",
      verificationStatus: "pending" as const,
      documents: [
        {
          id: "doc5",
          type: "Driver's License",
          status: "pending" as const,
          url: "#",
        },
        {
          id: "doc6",
          type: "Selfie",
          status: "pending" as const,
          url: "#",
        },
      ],
      createdAt: "2024-06-14T09:45:00Z",
    },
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

  // Responsive styles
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
  const statRowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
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

  // Media queries for responsiveness
  const styleSheet = document.createElement("style");
  styleSheet.innerHTML = `
    @media (max-width: 1200px) {
      .dashboard-grid { grid-template-columns: 1fr; gap: 24px !important; }
      .dashboard-main { gap: 24px !important; }
      .dashboard-stat-row { grid-template-columns: 1fr !important; gap: 24px !important; }
      .dashboard-bottom-row { grid-template-columns: 1fr !important; gap: 24px !important; }
      .dashboard-right { flex-direction: row !important; gap: 24px !important; }
    }
    @media (max-width: 700px) {
      .dashboard-grid { padding: 12px !important; gap: 12px !important; }
      .dashboard-main { gap: 12px !important; }
      .dashboard-stat-row { gap: 12px !important; }
      .dashboard-bottom-row { gap: 12px !important; }
      .dashboard-right { gap: 12px !important; }
    }
  `;
  if (!document.head.querySelector("#dashboard-responsive-style")) {
    styleSheet.id = "dashboard-responsive-style";
    document.head.appendChild(styleSheet);
  }

  return (
    <div className="dashboard-grid" style={dashboardGridStyle}>
      {/* Left Main Content */}
      <div className="dashboard-main" style={mainColStyle}>
        {/* Stats Cards Row */}
        <div className="dashboard-stat-row" style={statRowStyle}>
          {statCards.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>
        {/* Investments Chart */}
        <AreaChart title="Investments" data={investmentData} />
        {/* Bottom Row: BarChart and RecentPlatformActivityPanel */}
        <div className="dashboard-bottom-row" style={bottomRowStyle}>
          <BarChart title="Share Purchases Over Time" data={shareData} />
          <RecentPlatformActivityPanel
            title="Recent Platform Activity"
            activities={recentActivities}
          />
        </div>
      </div>
      {/* Right Sidebar Panels */}
      <div className="dashboard-right" style={rightColStyle}>
        <PendingVerificationPanel
          title="Pending Verification Requests"
          users={pendingUsers}
        />
        <PendingWithdrawalsPanel
          title="Pending Withdrawal Requests"
          withdrawals={pendingWithdrawals}
        />
        <UserActivityOverviewPanel
          title="User Activity Overview"
          activities={userActivities}
        />
      </div>
    </div>
  );
};

export default Dashboard;
