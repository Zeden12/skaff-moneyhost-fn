import React, { useState } from "react";
import { TrendingUp, Calculator, Clock, DollarSign } from "lucide-react";
import OpportunityCard from "../../components/investment/OpportunityCard";
import ReturnsCalculator from "../../components/investment/ReturnsCalculator";

// Mock data for now
const mockOpportunities = [
  {
    id: "1",
    companyName: "TechCorp Solutions",
    roundTitle: "Series A Expansion",
    description: "Expanding tech operations globally",
    sharePrice: 50,
    totalShares: 10000,
    availableShares: 7500,
    soldShares: 2500,
    investmentOptions: [
      { duration: 3, interestRate: 8, minInvestment: 1000, maxInvestment: 50000 },
      { duration: 6, interestRate: 10, minInvestment: 1000, maxInvestment: 50000 },
      { duration: 12, interestRate: 12, minInvestment: 1000, maxInvestment: 50000 },
      { duration: 24, interestRate: 15, minInvestment: 1000, maxInvestment: 50000 }
    ],
    status: "active"
  },
  {
    id: "2",
    companyName: "HealthFirst Inc",
    roundTitle: "Medical Equipment Funding",
    description: "New medical equipment acquisition",
    sharePrice: 75,
    totalShares: 5000,
    availableShares: 3000,
    soldShares: 2000,
    investmentOptions: [
      { duration: 6, interestRate: 9, minInvestment: 2000, maxInvestment: 100000 },
      { duration: 12, interestRate: 11, minInvestment: 2000, maxInvestment: 100000 },
      { duration: 24, interestRate: 14, minInvestment: 2000, maxInvestment: 100000 }
    ],
    status: "active"
  }
];

const InvestmentOpportunities: React.FC = () => {
  const [showCalculator, setShowCalculator] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null);

  return (
    <div style={{ padding: '24px', background: '#0f172a', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
              Investment Opportunities
            </h1>
            <p style={{ color: '#94a3b8', margin: 0 }}>
              Discover and invest in promising companies with guaranteed returns
            </p>
          </div>
          <button
            onClick={() => setShowCalculator(true)}
            style={{
              background: '#3b82f6',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 20px',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            <Calculator style={{ width: '16px', height: '16px' }} />
            Calculate Returns
          </button>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '16px',
            border: '1px solid #334155'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <TrendingUp style={{ width: '16px', height: '16px', color: '#10b981' }} />
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>Active Rounds</span>
            </div>
            <p style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
              {mockOpportunities.length}
            </p>
          </div>

          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '16px',
            border: '1px solid #334155'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <DollarSign style={{ width: '16px', height: '16px', color: '#f59e0b' }} />
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>Min Investment</span>
            </div>
            <p style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
              $1,000
            </p>
          </div>

          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '16px',
            border: '1px solid #334155'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Clock style={{ width: '16px', height: '16px', color: '#8b5cf6' }} />
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>Best Rate</span>
            </div>
            <p style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
              15% APR
            </p>
          </div>
        </div>
      </div>

      {/* Investment Opportunities List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {mockOpportunities.map((opportunity) => (
          <OpportunityCard 
            key={opportunity.id} 
            opportunity={opportunity}
            onInvest={(opp) => setSelectedOpportunity(opp)}
            onCalculate={(opp) => {
              setSelectedOpportunity(opp);
              setShowCalculator(true);
            }}
          />
        ))}
      </div>

      {/* Returns Calculator Modal */}
      {showCalculator && (
        <ReturnsCalculator
          opportunity={selectedOpportunity}
          onClose={() => {
            setShowCalculator(false);
            setSelectedOpportunity(null);
          }}
        />
      )}
    </div>
  );
};

export default InvestmentOpportunities;
