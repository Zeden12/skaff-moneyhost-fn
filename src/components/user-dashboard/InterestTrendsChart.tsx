import React from "react";
import AreaChart from "../../components/admin-dashboard/AreaChart";

const interestTrendsData = [
  { name: "Jan", value: 10000, previousValue: 8000 },
  { name: "Feb", value: 12000, previousValue: 10000 },
  { name: "Mar", value: 15000, previousValue: 12000 },
  { name: "Apr", value: 18000, previousValue: 15000 },
  { name: "May", value: 20000, previousValue: 18000 },
  { name: "Jun", value: 22000, previousValue: 20000 },
];

const InterestTrendsChart: React.FC = () => (
  <AreaChart title="Interest Trends" data={interestTrendsData} />
);

export default InterestTrendsChart;
