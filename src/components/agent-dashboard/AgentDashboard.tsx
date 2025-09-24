import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StatCards from "./StatCards";
import Chart from "./Chart";
import PendingTable from "../../components/agent-pending/PendingTable";
import { useQuery } from "@tanstack/react-query";
import { getAgentPendingWithdrawals } from "../../api/withdrawal";
import PendingDepositsCard from "./PendingDepositsCard";
import ScrollToTop from "./ScrollToTop";
import { fetchAgentDashboard, AgentDashboardData } from "../../api/agent";

const AgentDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] =
    React.useState<AgentDashboardData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetchAgentDashboard()
      .then((data) => {
        setDashboardData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Pending withdrawals table state
  const [pendingPage, setPendingPage] = React.useState(1);
  const pendingRowsPerPage = 5;
  const pendingQuery = useQuery(
    ["agentDashboardPendingWithdrawals", pendingPage],
    () => getAgentPendingWithdrawals(pendingPage, pendingRowsPerPage),
    {
      keepPreviousData: true,
    }
  );
  const pendingItems = pendingQuery.data?.data?.data || [];
  const pendingTableData = pendingItems.map((item: any) => ({
    user: item.userId?.firstName
      ? `${item.userId.firstName} ${item.userId.lastName}`
      : item.companyId?.name || "Unknown",
    amount: `${item.amount.toLocaleString()} rwf`,
    date: new Date(item.createdAt).toLocaleDateString(),
    userId: item.userId ? item.userId._id : item.companyId?._id,
    time: `${new Date(item.createdAt).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })} – ${new Date(item.createdAt).toLocaleTimeString("en-US")}`,
    type: "Withdrawal",
    id: item._id,
  }));

  // ...existing code...

  return (
    <div className="flex min-h-screen w-full bg-slate-900">
      {/* Sidebar overlays on mobile, static on desktop */}
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen transition-all duration-200 md:ml-[220px] md:pl-0 pl-0">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 lg:p-6 w-full">
          {/* Left Main Content */}
          <div className="flex flex-col gap-6 col-span-2">
            {/* Stats Cards Row */}
            {loading ? (
              <div className="text-white">Loading dashboard...</div>
            ) : error ? (
              <div className="text-red-500">Error: {error}</div>
            ) : dashboardData ? (
              <div className="w-full flex flex-col lg:flex-row gap-4 lg:gap-6 mb-6">
                <StatCards
                  totalDeposits={dashboardData.totalDeposits}
                  totalWithdrawals={dashboardData.totalWithdrawals}
                  usersServed={dashboardData.usersServed}
                  cardClassName="w-full lg:w-64"
                />
              </div>
            ) : null}
            {/* Chart */}
            <Chart />
            {/* Bottom Row: (You can add more agent-specific panels here) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Placeholder for future widgets */}
            </div>
          </div>
          {/* Right Sidebar Panels */}
          <div className="flex flex-col gap-6">
            {/* You may want to update BalanceCard to use dashboardData if needed */}
            {/* <BalanceCard balanceData={dashboardData} /> */}
            <PendingDepositsCard />
            <PendingTable
              data={pendingTableData}
              page={pendingPage}
              rowsPerPage={pendingRowsPerPage}
              total={pendingQuery.data?.data?.total || 0}
              onPageChange={setPendingPage}
              onServe={() => {}}
              showTypeColumn={true}
            />
          </div>
        </div>
        <ScrollToTop />
      </main>
    </div>
  );
};

export default AgentDashboard;
