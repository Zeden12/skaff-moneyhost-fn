import React from "react";
import AreaChart from "../admin-dashboard/AreaChart";

const Chart: React.FC = () => {
  // Mock data for monthly withdrawals in AreaChart format
  const data = [
    { name: "Jan", value: 100000, previousValue: 90000 },
    { name: "Feb", value: 120000, previousValue: 110000 },
    { name: "Mar", value: 180000, previousValue: 150000 },
    { name: "Apr", value: 150000, previousValue: 140000 },
    { name: "May", value: 170000, previousValue: 160000 },
    { name: "Jun", value: 130000, previousValue: 120000 },
  ];
  return (
    <div className="w-full max-w-full overflow-x-auto md:overflow-x-visible">
      <div className="min-w-[340px] md:min-w-0 md:w-full">
        <AreaChart
          title="WITHDRAWAL TREND"
          data={data}
          months={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
          selectedMonth={"Jun"}
        />
      </div>
    </div>
  );
};

export default Chart;
