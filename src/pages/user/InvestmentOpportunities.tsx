import React, { useState, useEffect } from "react";
import { TrendingUp, Clock, DollarSign, AlertCircle } from "lucide-react";
import OpportunityCard from "../../components/investment/OpportunityCard";
import InvestmentPurchaseModal from "../../components/investment/InvestmentPurchaseModal";
import { getInvestmentOpportunities } from "../../api/user-investments";

// Investment opportunities data structure from API
interface InvestmentOpportunity {
  _id: string;
  companyId: {
    _id: string;
    name: string;
    type: string;
    location: string;
  };
  roundTitle: string;
  description: string;
  sharePrice: number;
  totalShares: number;
  availableShares: number;
  soldShares: number;
  investmentOptions: Array<{
    duration: number;
    interestRate: number;
    minInvestment: number;
    maxInvestment: number;
  }>;
  status: string;
  userAlreadyInvested: boolean;
  daysRemaining: number;
}

interface GlobalPeriod {
  _id: string;
  title: string;
  description: string;
  investmentStartDate: string;
  investmentEndDate: string;
  payoutDate: string;
  status: string;
  isActive: boolean;
}

const InvestmentOpportunities: React.FC = () => {
  const [opportunities, setOpportunities] = useState<InvestmentOpportunity[]>([]);
  const [globalPeriod, setGlobalPeriod] = useState<GlobalPeriod | null>(null);
  const [isInvestmentWindowOpen, setIsInvestmentWindowOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<InvestmentOpportunity | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  useEffect(() => {
    loadInvestmentOpportunities();
  }, []);

  const loadInvestmentOpportunities = async () => {
    try {
      setLoading(true);
      setError(undefined);
      
      const response = await getInvestmentOpportunities();
      const data = response.data.data;
      
      setGlobalPeriod(data.globalPeriod);
      setOpportunities(data.opportunities || []);
      setIsInvestmentWindowOpen(data.isInvestmentWindowOpen || false);
    } catch (err: any) {
      console.error('Failed to load investment opportunities:', err);
      setError(err.response?.data?.message || 'Failed to load investment opportunities');
    } finally {
      setLoading(false);
    }
  };

  const handleInvestment = (opportunityWithPlan: any) => {
    setSelectedOpportunity(opportunityWithPlan.opportunity);
    setSelectedPlan(opportunityWithPlan.plan);
    setShowPurchaseModal(true);
  };

  const handleInvestmentSuccess = () => {
    // Reload opportunities to get updated data
    loadInvestmentOpportunities();
  };

  const getTotalInvestmentValue = () => {
    return opportunities.reduce((total, opp) => {
      return total + (opp.soldShares * opp.sharePrice);
    }, 0);
  };

  const getActiveOpportunities = () => {
    return opportunities.filter(opp => opp.availableShares > 0).length;
  };

  const getDaysRemaining = () => {
    if (!globalPeriod) return 0;
    const now = new Date();
    const endDate = new Date(globalPeriod.investmentEndDate);
    const timeDiff = endDate.getTime() - now.getTime();
    return Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));
  };

  return (
    <div style={{ padding: '24px', background: '#0f172a', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
            Investment Opportunities
          </h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            {globalPeriod ? globalPeriod.description : 'Discover and invest in promising companies with guaranteed returns'}
          </p>
        </div>

        {/* Global Period Status */}
        {globalPeriod && (
          <div style={{
            backgroundColor: isInvestmentWindowOpen ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${isInvestmentWindowOpen ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: isInvestmentWindowOpen ? '#10b981' : '#ef4444'
              }} />
              <span style={{
                color: isInvestmentWindowOpen ? '#10b981' : '#ef4444',
                fontWeight: '600'
              }}>
                {isInvestmentWindowOpen ? 'Investment Window Open' : 'Investment Window Closed'}
              </span>
              <span style={{ color: '#94a3b8', marginLeft: '8px' }}>
                • {getDaysRemaining()} days remaining
              </span>
            </div>
            <p style={{ margin: '8px 0 0 16px', color: '#94a3b8', fontSize: '14px' }}>
              {globalPeriod.title} - Investment period ends on {new Date(globalPeriod.investmentEndDate).toLocaleDateString()}
            </p>
          </div>
        )}

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Total Investment</span>
              <DollarSign size={20} color="#10b981" />
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
              RWF {getTotalInvestmentValue().toLocaleString()}
            </div>
          </div>

          <div style={{ background: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Active Opportunities</span>
              <TrendingUp size={20} color="#10b981" />
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
              {getActiveOpportunities()}
            </div>
          </div>

          <div style={{ background: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Days Remaining</span>
              <Clock size={20} color="#10b981" />
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
              {getDaysRemaining()}
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #334155',
            borderTop: '3px solid #10b981',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <p style={{ color: '#94a3b8' }}>Loading investment opportunities...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <AlertCircle size={20} color="#ef4444" />
          <div>
            <h4 style={{ margin: '0 0 4px 0', color: '#ef4444', fontSize: '16px' }}>
              Failed to load opportunities
            </h4>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px' }}>
              {error}
            </p>
          </div>
          <button
            onClick={loadInvestmentOpportunities}
            style={{
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              fontSize: '14px',
              cursor: 'pointer',
              marginLeft: 'auto'
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* No Global Period State */}
      {!loading && !error && !globalPeriod && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{
            backgroundColor: '#1e293b',
            borderRadius: '12px',
            padding: '40px',
            border: '1px solid #334155'
          }}>
            <TrendingUp size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
            <h3 style={{ margin: '0 0 8px 0', color: '#e2e8f0', fontSize: '20px' }}>
              No Active Investment Period
            </h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>
              There are currently no active investment opportunities. Check back later.
            </p>
          </div>
        </div>
      )}

      {/* Investment Window Closed */}
      {!loading && !error && globalPeriod && !isInvestmentWindowOpen && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '24px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#ef4444', fontSize: '18px' }}>
            Investment Window Closed
          </h3>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            The investment period for {globalPeriod.title} has ended. Please wait for the next investment period.
          </p>
        </div>
      )}

      {/* Opportunities Grid */}
      {!loading && !error && opportunities.length > 0 && isInvestmentWindowOpen && (
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: '#fff' }}>
            Available Opportunities ({opportunities.length})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {opportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity._id}
                opportunity={{
                  id: opportunity._id,
                  companyName: opportunity.companyId.name,
                  roundTitle: opportunity.roundTitle,
                  description: opportunity.description,
                  sharePrice: opportunity.sharePrice,
                  totalShares: opportunity.totalShares,
                  availableShares: opportunity.availableShares,
                  soldShares: opportunity.soldShares,
                  investmentOptions: opportunity.investmentOptions,
                  status: opportunity.status
                }}
                onInvest={(data) => handleInvestment({ opportunity, plan: data.plan })}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State for Available Window */}
      {!loading && !error && opportunities.length === 0 && isInvestmentWindowOpen && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{
            backgroundColor: '#1e293b',
            borderRadius: '12px',
            padding: '40px',
            border: '1px solid #334155'
          }}>
            <TrendingUp size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
            <h3 style={{ margin: '0 0 8px 0', color: '#e2e8f0', fontSize: '20px' }}>
              No Opportunities Available
            </h3>
            <p style={{ color: '#94a3b8', margin: 0 }}>
              All investment opportunities have been fully funded for this period.
            </p>
          </div>
        </div>
      )}

      {/* Investment Purchase Modal */}
      {selectedOpportunity && selectedPlan && (
        <InvestmentPurchaseModal
          isOpen={showPurchaseModal}
          onClose={() => setShowPurchaseModal(false)}
          onSuccess={handleInvestmentSuccess}
          opportunity={{
            id: selectedOpportunity._id,
            companyId: selectedOpportunity.companyId._id,
            companyName: selectedOpportunity.companyId.name,
            roundTitle: selectedOpportunity.roundTitle,
            sharePrice: selectedOpportunity.sharePrice,
            availableShares: selectedOpportunity.availableShares
          }}
          selectedPlan={selectedPlan}
        />
      )}

      {/* Spinner Animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default InvestmentOpportunities;
