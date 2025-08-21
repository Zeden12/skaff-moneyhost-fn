import React, { useState, useEffect } from "react";
import InvestmentsTable from "../../components/company-investments/InvestmentsTable";
import CompanyLayout from "../../layouts/CompanyLayout";
import StatCards, { StatCardData } from "../../components/company-dashboard/StatCards";
import { getCompanyInvestmentSummary, CompanyInvestmentSummary } from "../../api/company/investments";

const Investment: React.FC = () => {
  const [summary, setSummary] = useState<CompanyInvestmentSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedInv, setSelectedInv] = useState<any | null>(null);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const data = await getCompanyInvestmentSummary();
        setSummary(data);
      } catch (err) {
        console.error("Failed to load investment summary", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);

  if (loading || !summary) {
    return (
      <CompanyLayout>
        <div style={{ color: "#fff", padding: 24 }}>Loading investments...</div>
      </CompanyLayout>
    );
  }

  // Cards from summary
  const investmentCards: StatCardData[] = [
    {
      title: "Total Invested",
      value: `RWF ${summary.totalInvested.toLocaleString()}`,
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Investors",
      value: summary.totalInvestors.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Total Shares Sold",
      value: summary.totalSharesSold.toLocaleString(),
      change: "",
      isPositive: true,
      chartColor: "#a78bfa",
    },
  ];

  // Map investors to table rows
  const rows = summary.investors.map((inv) => ({
    id: inv._id,
    investor: `${inv.userId.firstName} ${inv.userId.lastName}`,
    email: inv.userId.email,
    sharePrice: inv.sharePrice,
    amountInvested: inv.totalInvested,
    sharesOwned: inv.sharesOwned,
    dateInvested: inv.investmentDate,
    totalInterestPaid: inv.totalInterestPaid,
    nextPayout: inv.nextMaturityDate,
    status: inv.status,
    raw: inv
  }));

  return (
    <CompanyLayout>
      <div style={{ padding: 16, background: "#181c2f", minHeight: "100vh" }}>
        <h1 style={{ color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          Investments
        </h1>
        <StatCards cards={investmentCards} />
        <div style={{ background: "#23263a", border: "1.5px solid #334155", borderRadius: 14, padding: 24, marginTop: 32 }}>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <InvestmentsTable investments={rows} onView={(inv) => setSelectedInv(inv)} />
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedInv && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#23263a', border: '1.5px solid #334155', borderRadius: 14,
            padding: 24, width: 500, maxHeight: '80vh', overflowY: 'auto'
          }}>
            <h2 style={{ color: '#fff', marginBottom: 16 }}>Investment Details</h2>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Shares Owned:</strong> {selectedInv.sharesOwned}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Share Price:</strong> RWF {selectedInv.sharePrice.toLocaleString()}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Total Invested:</strong> RWF {selectedInv.totalInvested.toLocaleString()}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Investment Duration:</strong> {selectedInv.investmentDuration} months</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Interest Rate:</strong> {selectedInv.interestRate}%</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Status:</strong> {selectedInv.status}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Investment Date:</strong> {new Date(selectedInv.investmentDate).toLocaleDateString()}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Next Maturity Date:</strong> {new Date(selectedInv.nextMaturityDate).toLocaleDateString()}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 8 }}><strong>Total Interest Paid:</strong> RWF {selectedInv.totalInterestPaid.toLocaleString()}</p>
            <p style={{ color: '#cbd5e1', marginBottom: 16 }}><strong>Capital Withdrawal Status:</strong> {selectedInv.capitalWithdrawalStatus}</p>
            <h3 style={{ color: '#fff', marginBottom: 8 }}>Payout History</h3>
            <ul style={{ color: '#cbd5e1', marginBottom: 16 }}>
              {selectedInv.payoutHistory.map((p: any) => (
                <li key={p._id} style={{ marginBottom: 4 }}>
                  {new Date(p.payoutDate).toLocaleDateString()} - RWF {p.interestPaid.toLocaleString()}
                </li>
              ))}
            </ul>
            <button onClick={() => setSelectedInv(null)} style={{ marginTop: 16, padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
              Close
            </button>
          </div>
        </div>
      )}
    </CompanyLayout>
  );
};

export default Investment;
