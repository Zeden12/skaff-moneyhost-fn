import React from "react";
import DashboardStatCards from "../../components/user-dashboard/DashboardStatCards";
import QuickActions from "../../components/user-dashboard/QuickActions";
import AreaChart from "../../components/admin-dashboard/AreaChart";
import InterestTrendsChart from "../../components/user-dashboard/InterestTrendsChart";
import RecentActivityTable from "../../components/user-activity/RecentActivityTable";
import ActiveInvestmentsPanel from "../../components/user-dashboard/ActiveInvestmentsPanel";
import UpcomingPayoutsPanel from "../../components/user-dashboard/UpcomingPayoutsPanel";
import ShareTrendsWidget, {
  ShareTrendsWidgetData,
} from "../../components/ShareTrendsWidget";
// import { useResponsive } from "../../hooks/useResponsive";

import { SharePriceData } from "../../types/SharePriceData";

const sharePriceData: SharePriceData[] = [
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
  // return (
  //   <div className="bg-slate-900 min-h-screen w-full max-w-6xl mx-auto px-2 sm:px-6 flex flex-col gap-4">
  //     <h1 className="text-white font-bold mb-0 text-lg sm:text-2xl">
  return (
    <div className="bg-slate-900 min-h-screen w-full max-w-6xl mx-auto px-2 sm:px-6 flex flex-col gap-4">
      <h1 className="text-white font-bold mb-0 text-lg sm:text-2xl">
        Dashboard
      </h1>
      <div className="flex flex-col md:grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <DashboardStatCards
                compact={true}
                gap={4}
                padding={4}
                fontSize={14}
              />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <QuickActions compact={true} />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <AreaChart title="Share Prices" data={sharePriceData} />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <ShareTrendsWidget data={shareTrendsData} />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <InterestTrendsChart />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:col-span-1">
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <RecentActivityTable />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <ActiveInvestmentsPanel />
            </div>
          </div>
          <div className="overflow-x-auto w-full sm:w-auto">
            <div className="min-w-[320px] max-w-xs sm:max-w-full">
              <UpcomingPayoutsPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  {
    /* </div>
      </div>
    </div>
  ); */
  }
};

export default UserDashboard;
