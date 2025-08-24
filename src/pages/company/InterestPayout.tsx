import React, { useState, useEffect } from "react";
import CompanyLayout from "../../layouts/CompanyLayout";
import StatCards, {
  StatCardData,
} from "../../components/company-dashboard/StatCards";
import { Calendar, DollarSign } from "lucide-react";
import { getCompanyAllInvestments, CompanyInvestmentResponse } from "../../api/company/investments";

// Alias for fetched data type
type InvestmentData = CompanyInvestmentResponse;

const InterestPayout: React.FC = () => {
  // Fetch and state
  const [investmentData, setInvestmentData] = useState<InvestmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCompanyAllInvestments()
      .then((data) => {
        console.log('API Response:', data); // Debug log
        setInvestmentData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('API Error:', err); // Debug log
        setError('Failed to load payouts');
        setLoading(false);
      });
  }, []);

  // Filter state
  const [activeFilter, setActiveFilter] = useState<'upcoming' | 'paid'>('upcoming');

  // Derived data from fetched investment data
  const upcomingPayouts = investmentData?.upcoming || [];
  const paidPayouts = investmentData?.past || [];
  const filteredPayouts = activeFilter === 'upcoming' ? upcomingPayouts : paidPayouts;

  // Stat card values
  // totals using fetched data
   const totalUpcomingAmount = upcomingPayouts.reduce((sum, p) => sum + p.amountDue, 0);
   const totalPaidAmount = paidPayouts.reduce((sum, p) => sum + p.totalInterestPaid, 0);

   const payoutCards: StatCardData[] = [
     {
       title: "Upcoming Payouts",
       value: `RWF ${totalUpcomingAmount.toLocaleString()}`,
       change: "+2.0%",
       isPositive: true,
       chartColor: "#2563eb",
     },
     {
       title: "Investors Pending",
       value: upcomingPayouts.length.toString(),
       change: "+1.1%",
       isPositive: true,
       chartColor: "#a78bfa",
     },
     {
       title: "Total Paid This Month",
       value: `RWF ${totalPaidAmount.toLocaleString()}`,
       change: "+1.5%",
       isPositive: true,
       chartColor: "#10b981",
     },
     {
       title: "Total Investors",
       value: (investmentData?.counts.total || 0).toString(),
       change: "",
       isPositive: true,
       chartColor: "#fbbf24",
     },
   ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency", 
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric", 
      year: "numeric",
    });
  };

  return (
    <CompanyLayout>
      <div style={{ padding: 32 }}>
        <h1
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 28,
          }}
        >
          Interest Payouts
        </h1>
        {loading && <div style={{ color: '#94a3b8' }}>Loading...</div>}
        {error && <div style={{ color: '#ef4444' }}>{error}</div>}
        
        <StatCards cards={payoutCards} />
        
        {/* Payout Table */}
        <div
          style={{
            background: "#1e293b",
            borderRadius: 12,
            padding: 24,
            border: "1px solid #334155",
            marginTop: 24,
          }}
        >
          {/* Filter Buttons */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between",
            marginBottom: 24 
          }}>
            <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
              Interest Payouts
            </h3>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setActiveFilter('upcoming')}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: activeFilter === 'upcoming' ? "#2563eb" : "transparent",
                  color: activeFilter === 'upcoming' ? "#fff" : "#94a3b8",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <Calendar size={16} />
                Upcoming ({upcomingPayouts.length})
              </button>
              <button
                onClick={() => setActiveFilter('paid')}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: activeFilter === 'paid' ? "#10b981" : "transparent",
                  color: activeFilter === 'paid' ? "#fff" : "#94a3b8",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <DollarSign size={16} />
                Paid ({paidPayouts.length})
              </button>
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid #334155" }}>
                  <th style={{ textAlign: "left", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Investor
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Shares
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Total Invested
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Duration (months)
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Interest Rate
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    {activeFilter === 'upcoming' ? 'Next Payout' : 'Last Payout'}
                  </th>
                  <th style={{ textAlign: "right", padding: "12px 0", color: "#94a3b8", fontWeight: 500 }}>
                    Amount {activeFilter === 'upcoming' ? 'Due' : 'Paid'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPayouts.map((payout) => (
                  <tr
                    key={payout.id}
                    style={{
                      borderBottom: "1px solid #334155",
                      transition: "background 0.2s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = "#334155")}
                    onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ padding: "16px 0", color: "#fff" }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{payout.investor}</div>
                        <div style={{ fontSize: 12, color: "#94a3b8" }}>{payout.email}</div>
                      </div>
                    </td>
                    <td style={{ padding: "16px 0", color: "#fff", textAlign: "right" }}>
                      {payout.sharesOwned.toLocaleString()}
                    </td>
                    <td style={{ padding: "16px 0", color: "#fff", textAlign: "right" }}>
                      {formatCurrency(payout.totalInvested)}
                    </td>
                    <td style={{ padding: "16px 0", color: "#fff", textAlign: "right" }}>
                      {payout.investmentDuration}
                    </td>
                    <td style={{ padding: "16px 0", color: "#fff", textAlign: "right" }}>
                      {payout.interestRate}%
                    </td>
                    <td style={{ padding: "16px 0", color: "#fff", textAlign: "right" }}>
                      {formatDate(
                        activeFilter === 'upcoming' && payout.nextPayoutDate
                          ? payout.nextPayoutDate
                          : payout.lastPayoutDate
                       )}
                    </td>
                    <td style={{ 
                      padding: "16px 0", 
                      color: activeFilter === 'upcoming' ? "#f59e0b" : "#10b981", 
                      textAlign: "right",
                      fontWeight: 600
                    }}>
                      {formatCurrency(
                        activeFilter === 'upcoming' ? payout.amountDue : payout.totalInterestPaid
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPayouts.length === 0 && (
            <div style={{ 
              textAlign: "center", 
              padding: "40px 0", 
              color: "#94a3b8" 
            }}>
              No {activeFilter} payouts found
            </div>
          )}
        </div>
      </div>
    </CompanyLayout>
  );
};

export default InterestPayout;
