import React, { useState, useEffect } from "react";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import {
  getCompanyShares,
  CompanySharesResponse,
} from "../../api/company/shares";
import SharesTable from "../../components/company-shares/SharesTable";

const Shares: React.FC = () => {
  const [data, setData] = useState<CompanySharesResponse | null>(null);

  useEffect(() => {
    async function fetchShares() {
      try {
        const resp = await getCompanyShares();
        setData(resp);
      } catch (err) {
        console.error("Failed to load shares data", err);
      }
    }
    fetchShares();
  }, []);

  if (!data) {
    return <div className="text-white p-6 text-center">Loading shares...</div>;
  }

  const cards: StatCardData[] = [
    {
      title: "Share Price",
      value: `RWF ${data.sharePrice.toLocaleString()}`,
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Shares",
      value: data.totalShares.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#a78bfa",
    },
    {
      title: "Available Shares",
      value: data.availableShares.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Sold Shares",
      value: data.soldShares.toLocaleString(),
      change: "",
      isPositive: false,
      chartColor: "#fbbf24",
    },
    {
      title: "Total Invested",
      value: `RWF ${data.totalInvestmentAmount.toLocaleString()}`,
      change: "",
      isPositive: true,
      chartColor: "#f97316",
    },
  ];

  // Map investmentOptions to CompanyShare objects for the table
  const sharesData = data.investmentOptions.map((opt) => ({
    id: opt._id,
    name: data.title ?? "",
    pricePerShare: data.sharePrice,
    interestRate: opt.interestRate,
    totalShares: data.totalShares,
    availableShares: data.availableShares,
    investors: 0,
    createdAt: new Date().toISOString(),
    sold: data.soldShares,
  }));

  return (
    <div className="bg-slate-900 min-h-screen w-full px-4 py-6">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">
        Share Offerings
      </h1>
      <div className="mb-8">
        <StatCards cards={cards} />
      </div>
      <SharesTable shares={sharesData} onView={() => {}} onDelete={() => {}} />
    </div>
  );
};

export default Shares;
