import React, { useState } from "react";
import { Calculator, X, DollarSign, TrendingUp } from "lucide-react";

interface ReturnsCalculatorProps {
  opportunity: any;
  onClose: () => void;
}

const ReturnsCalculator: React.FC<ReturnsCalculatorProps> = ({ 
  opportunity, 
  onClose 
}) => {
  const [selectedDuration, setSelectedDuration] = useState<number>(6);
  const [investmentAmount, setInvestmentAmount] = useState<string>('5000');
  
  // Get the selected investment option
  const selectedOption = opportunity?.investmentOptions.find(
    (opt: any) => opt.duration === selectedDuration
  ) || opportunity?.investmentOptions[0];

  // Calculate returns
  const principal = parseFloat(investmentAmount) || 0;
  const annualRate = selectedOption?.interestRate || 0;
  const monthlyRate = annualRate / 100 / 12;
  const totalInterest = principal * (annualRate / 100) * (selectedDuration / 12);
  const totalReturn = principal + totalInterest;
  const monthlyPayout = totalInterest / selectedDuration;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: '#1e293b',
        borderRadius: '16px',
        padding: '32px',
        width: '100%',
        maxWidth: '500px',
        border: '1px solid #334155',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Calculator style={{ width: '20px', height: '20px', color: '#3b82f6' }} />
              <h3 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
                Returns Calculator
              </h3>
            </div>
            {opportunity && (
              <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>
                {opportunity.companyName} • {opportunity.roundTitle}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        {/* Input Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8', fontWeight: '500' }}>
              Investment Amount ($)
            </label>
            <input
              type="number"
              value={investmentAmount}
              onChange={(e) => setInvestmentAmount(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#334155',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              placeholder="Enter amount"
              min={selectedOption?.minInvestment || 1000}
              max={selectedOption?.maxInvestment || 1000000}
            />
            {selectedOption && (
              <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
                Min: ${selectedOption.minInvestment.toLocaleString()} 
                {selectedOption.maxInvestment && ` • Max: $${selectedOption.maxInvestment.toLocaleString()}`}
              </p>
            )}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8', fontWeight: '500' }}>
              Investment Term
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {opportunity?.investmentOptions.map((option: any) => (
                <button
                  key={option.duration}
                  onClick={() => setSelectedDuration(option.duration)}
                  style={{
                    background: selectedDuration === option.duration ? '#3b82f6' : '#334155',
                    border: selectedDuration === option.duration ? '1px solid #3b82f6' : '1px solid #475569',
                    borderRadius: '8px',
                    padding: '10px 16px',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    minWidth: '80px'
                  }}
                >
                  {option.duration}m
                  <div style={{ fontSize: '12px', opacity: 0.8 }}>
                    {option.interestRate}%
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div style={{ 
          background: '#0f172a', 
          borderRadius: '12px', 
          padding: '20px',
          border: '1px solid #334155'
        }}>
          <h4 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 16px 0', color: '#fff' }}>
            Projected Returns
          </h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <DollarSign style={{ width: '14px', height: '14px', color: '#64748b' }} />
                <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Principal</span>
              </div>
              <p style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>
                ${principal.toLocaleString()}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <TrendingUp style={{ width: '14px', height: '14px', color: '#64748b' }} />
                <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Total Interest</span>
              </div>
              <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#10b981' }}>
                ${totalInterest.toLocaleString()}
              </p>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #334155', paddingTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>Total Return</span>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
                ${totalReturn.toLocaleString()}
              </span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>Monthly Interest Payout</span>
              <span style={{ fontSize: '16px', fontWeight: '600' }}>
                ${monthlyPayout.toLocaleString()}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>Investment Period</span>
              <span style={{ fontSize: '16px', fontWeight: '600' }}>
                {selectedDuration} months
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            // TODO: Trigger investment flow
            onClose();
          }}
          style={{
            width: '100%',
            background: '#10b981',
            border: 'none',
            borderRadius: '8px',
            padding: '14px 20px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            marginTop: '24px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#059669';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#10b981';
          }}
        >
          Proceed to Invest ${principal.toLocaleString()}
        </button>
      </div>
    </div>
  );
};

export default ReturnsCalculator;
