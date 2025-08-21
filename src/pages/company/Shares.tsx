import React, { useState, useEffect } from "react";
import CompanyLayout from "../../layouts/CompanyLayout";
import StatCards, { StatCardData } from "../../components/company-dashboard/StatCards";
import { getCompanyShares, CompanySharesResponse, InvestmentOption } from "../../api/company/shares";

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
    return (
      <CompanyLayout>
        <div style={{ color: "#fff", padding: 24 }}>Loading shares...</div>
      </CompanyLayout>
    );
  }

  // Stats cards based on API response
  const cards: StatCardData[] = [
    { title: "Share Price", value: `RWF ${data.sharePrice.toLocaleString()}`, change: "", isPositive: true, chartColor: "#2563eb" },
    { title: "Total Shares", value: data.totalShares.toLocaleString(), change: "", isPositive: true, chartColor: "#a78bfa" },
    { title: "Available Shares", value: data.availableShares.toLocaleString(), change: "", isPositive: true, chartColor: "#10b981" },
    { title: "Sold Shares", value: data.soldShares.toLocaleString(), change: "", isPositive: false, chartColor: "#fbbf24" },
    { title: "Total Invested", value: `RWF ${data.totalInvestmentAmount.toLocaleString()}`, change: "", isPositive: true, chartColor: "#f97316" },
  ];

  const options: InvestmentOption[] = data.investmentOptions;

  return (
    <CompanyLayout>
      <div style={{ padding: 24, background: "#181c2f" }}>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
          Share Offerings
        </h1>
        <div style={{ marginBottom: 32 }}>
          <StatCards cards={cards} />
        </div>
        <div style={{ background: "#23263a", border: "1.5px solid #334155", borderRadius: 14, padding: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#fff", fontWeight: 600 }}>
                <th style={{ textAlign: "left", padding: 12 }}>Duration (months)</th>
                <th style={{ textAlign: "left", padding: 12 }}>Interest Rate (%)</th>
                <th style={{ textAlign: "left", padding: 12 }}>Min Investment</th>
                <th style={{ textAlign: "left", padding: 12 }}>Max Investment</th>
              </tr>
            </thead>
            <tbody>
              {options.map((opt) => (
                <tr key={opt._id} style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}>
                  <td style={{ padding: 12 }}>{opt.duration}</td>
                  <td style={{ padding: 12 }}>{opt.interestRate}%</td>
                  <td style={{ padding: 12 }}>RWF {opt.minInvestment.toLocaleString()}</td>
                  <td style={{ padding: 12 }}>RWF {opt.maxInvestment.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CompanyLayout>
  );
};

export default Shares;
