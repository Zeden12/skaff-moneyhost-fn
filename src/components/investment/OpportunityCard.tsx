import React from "react";
import { TrendingUp, Users, Target, ArrowRight } from "lucide-react";

interface InvestmentOption {
  duration: number;
  interestRate: number;
  minInvestment: number;
  maxInvestment?: number;
}

interface OpportunityCardProps {
  opportunity: {
    id: string;
    companyName: string;
    roundTitle: string;
    description: string;
    sharePrice: number;
    totalShares: number;
    availableShares: number;
    soldShares: number;
    investmentOptions: InvestmentOption[];
    status: string;
  };
  onInvest: (opportunity: any) => void;
  onCalculate: (opportunity: any) => void;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ 
  opportunity, 
  onInvest, 
  onCalculate 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'upcoming': return '#f59e0b';
      case 'closed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const utilizationPercentage = (opportunity.soldShares / opportunity.totalShares) * 100;
  const bestRate = Math.max(...opportunity.investmentOptions.map(opt => opt.interestRate));

  return (
    <div style={{
      background: '#1e293b',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #334155',
      transition: 'all 0.2s ease',
      cursor: 'default'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 4px 0' }}>
            {opportunity.roundTitle}
          </h3>
          <p style={{ color: '#94a3b8', margin: '0 0 8px 0', fontSize: '16px' }}>
            {opportunity.companyName}
          </p>
          <p style={{ color: '#64748b', margin: '0 0 12px 0', fontSize: '14px' }}>
            {opportunity.description}
          </p>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: getStatusColor(opportunity.status),
            color: '#fff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '500'
          }}>
            {opportunity.status.toUpperCase()}
          </div>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            Up to {bestRate}%
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Annual Return
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <Target style={{ width: '14px', height: '14px', color: '#64748b' }} />
            <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Share Price</span>
          </div>
          <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>${opportunity.sharePrice}</p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <Users style={{ width: '14px', height: '14px', color: '#64748b' }} />
            <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Available</span>
          </div>
          <p style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#10b981' }}>
            {opportunity.availableShares.toLocaleString()} shares
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <TrendingUp style={{ width: '14px', height: '14px', color: '#64748b' }} />
            <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Progress</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '60px',
              height: '4px',
              background: '#334155',
              borderRadius: '2px',
              position: 'relative'
            }}>
              <div style={{
                width: `${utilizationPercentage}%`,
                height: '100%',
                background: '#f59e0b',
                borderRadius: '2px'
              }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>
              {utilizationPercentage.toFixed(1)}%
            </span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>
            Min Investment
          </div>
          <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
            ${Math.min(...opportunity.investmentOptions.map(opt => opt.minInvestment)).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Investment Options */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ fontSize: '14px', color: '#94a3b8', margin: '0 0 12px 0', textTransform: 'uppercase' }}>
          Investment Terms
        </h4>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {opportunity.investmentOptions.map((option, index) => (
            <div
              key={index}
              style={{
                background: '#334155',
                borderRadius: '8px',
                padding: '12px 16px',
                minWidth: '120px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                {option.duration} months
              </div>
              <div style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>
                {option.interestRate}% APR
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={() => onCalculate(opportunity)}
          style={{
            flex: 1,
            background: 'transparent',
            border: '1px solid #475569',
            borderRadius: '8px',
            padding: '12px 20px',
            color: '#94a3b8',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#64748b';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#475569';
            e.currentTarget.style.color = '#94a3b8';
          }}
        >
          Calculate Returns
        </button>
        
        <button
          onClick={() => onInvest(opportunity)}
          style={{
            flex: 1,
            background: '#10b981',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 20px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#059669';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#10b981';
          }}
        >
          Invest Now
          <ArrowRight style={{ width: '16px', height: '16px' }} />
        </button>
      </div>
    </div>
  );
};

export default OpportunityCard;
