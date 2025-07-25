import React from "react";
import AreaChart from "../admin-dashboard/AreaChart";

interface InterestChartProps {
  title?: string;
}

const InterestChart: React.FC<InterestChartProps> = ({
  title = "INTEREST PAYOUTS TREND",
}) => {
  // Mock data for quarterly interest payouts in AreaChart format
  const data = [
    { name: "Q1", value: 230000, previousValue: 200000 },
    { name: "Q2", value: 415000, previousValue: 390000 },
    { name: "Q3", value: 320000, previousValue: 310000 },
    { name: "Q4", value: 540000, previousValue: 500000 },
    { name: "Q1", value: 380000, previousValue: 350000 },
    { name: "Q2", value: 450000, previousValue: 420000 },
  ];
  return (
    <AreaChart
      title={title}
      data={data}
      months={["Q1", "Q2", "Q3", "Q4"]}
      selectedMonth={"Q2"}
    />
  );
};

export default InterestChart;
