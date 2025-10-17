import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StatCards from "./StatCards";
import Chart from "./Chart";
import PendingWithdrawalsCard from "./PendingWithdrawalsCard";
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


  return (
    <div className="flex min-h-screen w-full bg-slate-900">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen transition-all duration-200 md:ml-[10px] md:pl-0 pl-0">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 lg:p-6 w-full">
          <div className="flex flex-col gap-6 col-span-2">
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
                />
              </div>
            ) : null}
            <Chart />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Empty space for now - can add other components later */}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {/* Put the two pending cards on the right side */}
            <PendingDepositsCard />
            <PendingWithdrawalsCard />
          </div>
        </div>
        <ScrollToTop />
      </main>
    </div>
  );
};

export default AgentDashboard;
