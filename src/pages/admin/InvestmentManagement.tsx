import React, { useState, useEffect } from "react";
import { Plus, Calendar, TrendingUp, Building, Edit, Eye, Trash2, DollarSign, Users, Target } from "lucide-react";
import { toast } from "sonner";
import { 
  getActiveGlobalPeriod, 
  createGlobalPeriod, 
  updateGlobalPeriod, 
  getGlobalPeriodStats,
  GlobalInvestmentPeriod,
  CreateGlobalPeriodData,
  GlobalPeriodStats 
} from "../../api/globalInvestmentPeriod";

// Types for our components
interface GlobalPeriod {
  _id: string;
  title: string;
  description?: string;
  investmentStartDate: string;
  investmentEndDate: string;
  status: 'upcoming' | 'active' | 'closed' | 'completed';
  isActive: boolean;
}

interface InvestmentOption {
  duration: 3 | 6 | 12 | 24;
  interestRate: number;
  minInvestment: number;
  maxInvestment?: number;
}

interface InvestmentRound {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  sharePrice: number;
  totalShares: number;
  availableShares: number;
  soldShares: number;
  investmentOptions: InvestmentOption[];
  status: 'upcoming' | 'active' | 'closed' | 'matured' | 'paid_out';
  totalInvestmentAmount: number;
  createdAt: string;
}

interface Company {
  id: string;
  name: string;
  type: string;
  location: string;
  hasActiveRound: boolean;
}

// Mock data for investment rounds (we'll integrate this later)
const mockInvestmentRounds: InvestmentRound[] = [
  {
    id: "1",
    companyId: "1",
    companyName: "TechCorp Solutions",
    title: "Series A Expansion Round",
    description: "Expanding tech operations globally",
    sharePrice: 50,
    totalShares: 10000,
    availableShares: 7500,
    soldShares: 2500,
    investmentOptions: [
      { duration: 3, interestRate: 8, minInvestment: 1000 },
      { duration: 6, interestRate: 10, minInvestment: 1000 },
      { duration: 12, interestRate: 12, minInvestment: 1000 },
      { duration: 24, interestRate: 15, minInvestment: 1000 }
    ],
    status: "active",
    totalInvestmentAmount: 125000,
    createdAt: "2025-09-01"
  },
  {
    id: "2",
    companyId: "3",
    companyName: "HealthFirst Inc",
    title: "Medical Equipment Funding",
    description: "New medical equipment acquisition",
    sharePrice: 75,
    totalShares: 5000,
    availableShares: 3000,
    soldShares: 2000,
    investmentOptions: [
      { duration: 6, interestRate: 9, minInvestment: 2000 },
      { duration: 12, interestRate: 11, minInvestment: 2000 },
      { duration: 24, interestRate: 14, minInvestment: 2000 }
    ],
    status: "active",
    totalInvestmentAmount: 150000,
    createdAt: "2025-08-15"
  }
];

const InvestmentManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'period' | 'rounds'>('period');
  const [showCreatePeriod, setShowCreatePeriod] = useState(false);
  const [showEditPeriod, setShowEditPeriod] = useState(false);
  const [showCreateRound, setShowCreateRound] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  
  // State for global period data
  const [currentPeriod, setCurrentPeriod] = useState<GlobalInvestmentPeriod | null>(null);
  const [periodStats, setPeriodStats] = useState<GlobalPeriodStats | null>(null);
  
  // Form states
  const [periodForm, setPeriodForm] = useState({
    title: '',
    description: '',
    investmentStartDate: '',
    investmentEndDate: ''
  });

  const [roundForm, setRoundForm] = useState({
    companyId: '',
    title: '',
    description: '',
    sharePrice: '',
    totalShares: '',
    investmentOptions: [
      { duration: 3 as const, interestRate: '', minInvestment: '', maxInvestment: '' }
    ]
  });

  // Load data on component mount
  useEffect(() => {
    loadCurrentPeriod();
    loadPeriodStats();
  }, []);

  // Load current global period
  const loadCurrentPeriod = async () => {
    try {
      setLoading(true);
      const response = await getActiveGlobalPeriod();
      if (response.success && response.data) {
        setCurrentPeriod(response.data);
        // Pre-fill edit form with current period data
        setPeriodForm({
          title: response.data.title,
          description: response.data.description || '',
          investmentStartDate: response.data.investmentStartDate.split('T')[0],
          investmentEndDate: response.data.investmentEndDate.split('T')[0]
        });
      }
    } catch (error: any) {
      console.error('Error loading current period:', error);
      if (error.response?.status !== 404) {
        toast.error('Failed to load current investment period');
      }
    } finally {
      setLoading(false);
    }
  };

  // Load period statistics
  const loadPeriodStats = async () => {
    try {
      setStatsLoading(true);
      const response = await getGlobalPeriodStats();
      if (response.success) {
        setPeriodStats(response.data);
      }
    } catch (error: any) {
      console.error('Error loading period stats:', error);
      // Don't show error for stats as it's not critical
    } finally {
      setStatsLoading(false);
    }
  };

  // Handle create period
  const handleCreatePeriod = async () => {
    try {
      if (!periodForm.title || !periodForm.investmentStartDate || !periodForm.investmentEndDate) {
        toast.error('Please fill in all required fields');
        return;
      }

      setLoading(true);
      const response = await createGlobalPeriod({
        title: periodForm.title,
        description: periodForm.description,
        investmentStartDate: periodForm.investmentStartDate,
        investmentEndDate: periodForm.investmentEndDate
      });

      if (response.success) {
        toast.success('Global investment period created successfully!');
        setShowCreatePeriod(false);
        setPeriodForm({ title: '', description: '', investmentStartDate: '', investmentEndDate: '' });
        loadCurrentPeriod();
        loadPeriodStats();
      }
    } catch (error: any) {
      console.error('Error creating period:', error);
      toast.error(error.response?.data?.message || 'Failed to create investment period');
    } finally {
      setLoading(false);
    }
  };

  // Handle update period
  const handleUpdatePeriod = async () => {
    if (!currentPeriod) return;

    try {
      if (!periodForm.title || !periodForm.investmentStartDate || !periodForm.investmentEndDate) {
        toast.error('Please fill in all required fields');
        return;
      }

      setLoading(true);
      const response = await updateGlobalPeriod(currentPeriod._id, {
        title: periodForm.title,
        description: periodForm.description,
        investmentStartDate: periodForm.investmentStartDate,
        investmentEndDate: periodForm.investmentEndDate
      });

      if (response.success) {
        toast.success('Global investment period updated successfully!');
        setShowEditPeriod(false);
        loadCurrentPeriod();
        loadPeriodStats();
      }
    } catch (error: any) {
      console.error('Error updating period:', error);
      toast.error(error.response?.data?.message || 'Failed to update investment period');
    } finally {
      setLoading(false);
    }
  };

  // Mock companies data (we'll integrate this later)
  const mockCompanies: Company[] = [
    { id: "1", name: "TechCorp Solutions", type: "Technology", location: "New York", hasActiveRound: true },
    { id: "2", name: "GreenEnergy Ltd", type: "Energy", location: "California", hasActiveRound: false },
    { id: "3", name: "HealthFirst Inc", type: "Healthcare", location: "Texas", hasActiveRound: true },
    { id: "4", name: "EduTech Innovations", type: "Education", location: "Florida", hasActiveRound: false },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'upcoming': return '#f59e0b';
      case 'closed': return '#6b7280';
      case 'completed': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const addInvestmentOption = () => {
    setRoundForm(prev => ({
      ...prev,
      investmentOptions: [
        ...prev.investmentOptions,
        { duration: 6 as const, interestRate: '', minInvestment: '', maxInvestment: '' }
      ]
    }));
  };

  const removeInvestmentOption = (index: number) => {
    if (roundForm.investmentOptions.length > 1) {
      setRoundForm(prev => ({
        ...prev,
        investmentOptions: prev.investmentOptions.filter((_, i) => i !== index)
      }));
    }
  };

  const updateInvestmentOption = (index: number, field: string, value: string | number) => {
    setRoundForm(prev => ({
      ...prev,
      investmentOptions: prev.investmentOptions.map((option, i) => 
        i === index ? { ...option, [field]: value } : option
      )
    }));
  };

  return (
    <div style={{ padding: '24px', background: '#0f172a', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 8px 0' }}>
          Investment Management
        </h1>
        <p style={{ color: '#94a3b8', margin: 0 }}>
          Manage global investment periods and company investment rounds
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', borderBottom: '2px solid #334155' }}>
          <button
            onClick={() => setActiveTab('period')}
            style={{
              padding: '12px 24px',
              background: 'none',
              border: 'none',
              color: activeTab === 'period' ? '#3b82f6' : '#94a3b8',
              borderBottom: activeTab === 'period' ? '2px solid #3b82f6' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            <Calendar style={{ width: '20px', height: '20px', display: 'inline', marginRight: '8px' }} />
            Global Period
          </button>
          <button
            onClick={() => setActiveTab('rounds')}
            style={{
              padding: '12px 24px',
              background: 'none',
              border: 'none',
              color: activeTab === 'rounds' ? '#3b82f6' : '#94a3b8',
              borderBottom: activeTab === 'rounds' ? '2px solid #3b82f6' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            <TrendingUp style={{ width: '20px', height: '20px', display: 'inline', marginRight: '8px' }} />
            Investment Rounds
          </button>
        </div>
      </div>

      {/* Global Period Tab */}
      {activeTab === 'period' && (
        <div>
          {loading ? (
            <div style={{
              background: '#1e293b',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px',
              border: '1px solid #334155',
              textAlign: 'center'
            }}>
              <p style={{ color: '#94a3b8', margin: 0 }}>Loading global investment period...</p>
            </div>
          ) : currentPeriod ? (
            <>
              {/* Current Global Period Card */}
              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '24px',
                marginBottom: '24px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 8px 0' }}>
                      Current Global Investment Period
                    </h3>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: getStatusColor(currentPeriod.status),
                      color: '#fff',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '500'
                    }}>
                      {currentPeriod.status.toUpperCase()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => setShowEditPeriod(true)}
                      disabled={loading}
                      style={{
                        background: '#3b82f6',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 16px',
                        color: '#fff',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        opacity: loading ? 0.6 : 1
                      }}
                    >
                      <Edit style={{ width: '16px', height: '16px' }} />
                      Edit Period
                    </button>
                    <button
                      onClick={() => setShowCreatePeriod(true)}
                      disabled={loading}
                      style={{
                        background: '#10b981',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 16px',
                        color: '#fff',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        opacity: loading ? 0.6 : 1
                      }}
                    >
                      <Plus style={{ width: '16px', height: '16px' }} />
                      Create New Period
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div>
                    <h4 style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 8px 0' }}>Title</h4>
                    <p style={{ margin: 0, fontSize: '16px' }}>{currentPeriod.title}</p>
                  </div>
                  <div>
                    <h4 style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 8px 0' }}>Start Date</h4>
                    <p style={{ margin: 0, fontSize: '16px' }}>{new Date(currentPeriod.investmentStartDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <h4 style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 8px 0' }}>End Date</h4>
                    <p style={{ margin: 0, fontSize: '16px' }}>{new Date(currentPeriod.investmentEndDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <h4 style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 8px 0' }}>Description</h4>
                    <p style={{ margin: 0, fontSize: '16px' }}>{currentPeriod.description || 'No description'}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* No Period State */
            <div style={{
              background: '#1e293b',
              borderRadius: '12px',
              padding: '48px 24px',
              marginBottom: '24px',
              border: '1px solid #334155',
              textAlign: 'center'
            }}>
              <div style={{ marginBottom: '20px' }}>
                <Calendar style={{ width: '48px', height: '48px', color: '#94a3b8', margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 8px 0' }}>
                  No Global Investment Period
                </h3>
                <p style={{ color: '#94a3b8', margin: 0 }}>
                  Create the first global investment period to start managing investments
                </p>
              </div>
              <button
                onClick={() => setShowCreatePeriod(true)}
                disabled={loading}
                style={{
                  background: '#10b981',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  color: '#fff',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  opacity: loading ? 0.6 : 1
                }}
              >
                <Plus style={{ width: '16px', height: '16px' }} />
                Create Global Period
              </button>
            </div>
          )}

          {/* Period Statistics */}
          {statsLoading ? (
            <div style={{
              background: '#1e293b',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid #334155',
              textAlign: 'center'
            }}>
              <p style={{ color: '#94a3b8', margin: 0 }}>Loading statistics...</p>
            </div>
          ) : periodStats ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#3b82f6', borderRadius: '8px', padding: '8px' }}>
                    <Building style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Total Companies</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  {periodStats.totalCompanies}
                </p>
              </div>

              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#10b981', borderRadius: '8px', padding: '8px' }}>
                    <DollarSign style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Total Investment</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  ${periodStats.totalInvested.toLocaleString()}
                </p>
              </div>

              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#f59e0b', borderRadius: '8px', padding: '8px' }}>
                    <Users style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Total Investors</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  {periodStats.totalInvestors.toLocaleString()}
                </p>
              </div>
            </div>
          ) : currentPeriod ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#3b82f6', borderRadius: '8px', padding: '8px' }}>
                    <Building style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Active Companies</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  {mockInvestmentRounds.length}
                </p>
              </div>

              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#10b981', borderRadius: '8px', padding: '8px' }}>
                    <DollarSign style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Total Investment</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  ${mockInvestmentRounds.reduce((sum, round) => sum + round.totalInvestmentAmount, 0).toLocaleString()}
                </p>
              </div>

              <div style={{
                background: '#1e293b',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#f59e0b', borderRadius: '8px', padding: '8px' }}>
                    <Target style={{ width: '20px', height: '20px', color: '#fff' }} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>Shares Sold</h3>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                  {mockInvestmentRounds.reduce((sum, round) => sum + round.soldShares, 0).toLocaleString()}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Investment Rounds Tab */}
      {activeTab === 'rounds' && (
        <div>
          {/* Action Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 8px 0' }}>
                Investment Rounds
              </h3>
              <p style={{ color: '#94a3b8', margin: 0 }}>
                Manage investment rounds for companies in the current period
              </p>
            </div>
            <button
              onClick={() => setShowCreateRound(true)}
              style={{
                background: '#10b981',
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
              <Plus style={{ width: '16px', height: '16px' }} />
              Create Investment Round
            </button>
          </div>

          {/* Investment Rounds List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockInvestmentRounds.map((round) => (
              <div
                key={round.id}
                style={{
                  background: '#1e293b',
                  borderRadius: '12px',
                  padding: '24px',
                  border: '1px solid #334155'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 8px 0' }}>
                      {round.title}
                    </h4>
                    <p style={{ color: '#94a3b8', margin: '0 0 8px 0' }}>
                      {round.companyName} • {round.description}
                    </p>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: getStatusColor(round.status),
                      color: '#fff',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '500'
                    }}>
                      {round.status.toUpperCase()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      style={{
                        background: '#475569',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '6px',
                        color: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <Eye style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button
                      style={{
                        background: '#3b82f6',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '6px',
                        color: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <Edit style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button
                      style={{
                        background: '#ef4444',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '6px',
                        color: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 style={{ width: '16px', height: '16px' }} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Share Price</h5>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>${round.sharePrice}</p>
                  </div>
                  <div>
                    <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Total Shares</h5>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>{round.totalShares.toLocaleString()}</p>
                  </div>
                  <div>
                    <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Available</h5>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#10b981' }}>{round.availableShares.toLocaleString()}</p>
                  </div>
                  <div>
                    <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Sold</h5>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#f59e0b' }}>{round.soldShares.toLocaleString()}</p>
                  </div>
                  <div>
                    <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Total Invested</h5>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>${round.totalInvestmentAmount.toLocaleString()}</p>
                  </div>
                </div>

                {/* Investment Options */}
                <div>
                  <h5 style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 12px 0' }}>Investment Options</h5>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {round.investmentOptions.map((option, index) => (
                      <div
                        key={index}
                        style={{
                          background: '#334155',
                          borderRadius: '8px',
                          padding: '12px 16px',
                          minWidth: '120px'
                        }}
                      >
                        <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                          {option.duration} months
                        </div>
                        <div style={{ fontSize: '14px', color: '#10b981' }}>
                          {option.interestRate}% APR
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
                          Min: ${option.minInvestment.toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Companies without rounds */}
          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '24px',
            marginTop: '24px',
            border: '1px solid #334155'
          }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 16px 0' }}>
              Companies Available for Investment Rounds
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              {mockCompanies.filter(company => !company.hasActiveRound).map((company) => (
                <div
                  key={company.id}
                  style={{
                    background: '#334155',
                    borderRadius: '8px',
                    padding: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h5 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600' }}>{company.name}</h5>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#94a3b8' }}>{company.type}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>{company.location}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCompany(company.id);
                      setShowCreateRound(true);
                    }}
                    style={{
                      background: '#10b981',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      color: '#fff',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Create Round
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Global Period Modal */}
      {(showCreatePeriod || showEditPeriod) && (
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
          zIndex: 1000
        }}>
          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '24px',
            width: '90%',
            maxWidth: '500px',
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 20px 0' }}>
              {showEditPeriod ? 'Edit Global Investment Period' : 'Create Global Investment Period'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                  Title *
                </label>
                <input
                  type="text"
                  value={periodForm.title}
                  onChange={(e) => setPeriodForm(prev => ({ ...prev, title: e.target.value }))}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#334155',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    opacity: loading ? 0.6 : 1
                  }}
                  placeholder="e.g., Q4 2025 Investment Period"
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                  Description
                </label>
                <textarea
                  value={periodForm.description}
                  onChange={(e) => setPeriodForm(prev => ({ ...prev, description: e.target.value }))}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#334155',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '14px',
                    minHeight: '80px',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                    opacity: loading ? 0.6 : 1
                  }}
                  placeholder="Describe this investment period..."
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={periodForm.investmentStartDate}
                    onChange={(e) => setPeriodForm(prev => ({ ...prev, investmentStartDate: e.target.value }))}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      opacity: loading ? 0.6 : 1
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={periodForm.investmentEndDate}
                    onChange={(e) => setPeriodForm(prev => ({ ...prev, investmentEndDate: e.target.value }))}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      opacity: loading ? 0.6 : 1
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowCreatePeriod(false);
                  setShowEditPeriod(false);
                  if (!showEditPeriod) {
                    setPeriodForm({ title: '', description: '', investmentStartDate: '', investmentEndDate: '' });
                  }
                }}
                disabled={loading}
                style={{
                  background: 'transparent',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#94a3b8',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.6 : 1
                }}
              >
                Cancel
              </button>
              <button
                onClick={showEditPeriod ? handleUpdatePeriod : handleCreatePeriod}
                disabled={loading}
                style={{
                  background: '#10b981',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#fff',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: '500',
                  opacity: loading ? 0.6 : 1
                }}
              >
                {loading ? 'Processing...' : (showEditPeriod ? 'Update Period' : 'Create Period')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Investment Round Modal */}
      {showCreateRound && (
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
          zIndex: 1000
        }}>
          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '24px',
            width: '90%',
            maxWidth: '700px',
            border: '1px solid #334155',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 20px 0' }}>
              Create Investment Round
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                  Company
                </label>
                <select
                  value={roundForm.companyId}
                  onChange={(e) => setRoundForm(prev => ({ ...prev, companyId: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#334155',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Select a company</option>
                  {mockCompanies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name} - {company.type}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    Round Title
                  </label>
                  <input
                    type="text"
                    value={roundForm.title}
                    onChange={(e) => setRoundForm(prev => ({ ...prev, title: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                    placeholder="e.g., Series A Expansion"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    Share Price ($)
                  </label>
                  <input
                    type="number"
                    value={roundForm.sharePrice}
                    onChange={(e) => setRoundForm(prev => ({ ...prev, sharePrice: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                    placeholder="50"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    Total Shares
                  </label>
                  <input
                    type="number"
                    value={roundForm.totalShares}
                    onChange={(e) => setRoundForm(prev => ({ ...prev, totalShares: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                    placeholder="10000"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                    Description
                  </label>
                  <input
                    type="text"
                    value={roundForm.description}
                    onChange={(e) => setRoundForm(prev => ({ ...prev, description: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#334155',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                    placeholder="Brief description"
                  />
                </div>
              </div>

              {/* Investment Options */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <label style={{ fontSize: '14px', color: '#94a3b8' }}>
                    Investment Options
                  </label>
                  <button
                    onClick={addInvestmentOption}
                    style={{
                      background: '#3b82f6',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      color: '#fff',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    <Plus style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />
                    Add Option
                  </button>
                </div>

                {roundForm.investmentOptions.map((option, index) => (
                  <div
                    key={index}
                    style={{
                      background: '#334155',
                      borderRadius: '8px',
                      padding: '16px',
                      marginBottom: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '500' }}>
                        Option {index + 1}
                      </h4>
                      {roundForm.investmentOptions.length > 1 && (
                        <button
                          onClick={() => removeInvestmentOption(index)}
                          style={{
                            background: '#ef4444',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            color: '#fff',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Duration (months)
                        </label>
                        <select
                          value={option.duration}
                          onChange={(e) => updateInvestmentOption(index, 'duration', parseInt(e.target.value) as 3 | 6 | 12 | 24)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#475569',
                            border: '1px solid #64748b',
                            borderRadius: '6px',
                            color: '#fff',
                            fontSize: '12px',
                            boxSizing: 'border-box'
                          }}
                        >
                          <option value={3}>3</option>
                          <option value={6}>6</option>
                          <option value={12}>12</option>
                          <option value={24}>24</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Interest Rate (%)
                        </label>
                        <input
                          type="number"
                          value={option.interestRate}
                          onChange={(e) => updateInvestmentOption(index, 'interestRate', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#475569',
                            border: '1px solid #64748b',
                            borderRadius: '6px',
                            color: '#fff',
                            fontSize: '12px',
                            boxSizing: 'border-box'
                          }}
                          placeholder="12"
                          step="0.1"
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Min Investment ($)
                        </label>
                        <input
                          type="number"
                          value={option.minInvestment}
                          onChange={(e) => updateInvestmentOption(index, 'minInvestment', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#475569',
                            border: '1px solid #64748b',
                            borderRadius: '6px',
                            color: '#fff',
                            fontSize: '12px',
                            boxSizing: 'border-box'
                          }}
                          placeholder="1000"
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Max Investment ($)
                        </label>
                        <input
                          type="number"
                          value={option.maxInvestment}
                          onChange={(e) => updateInvestmentOption(index, 'maxInvestment', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#475569',
                            border: '1px solid #64748b',
                            borderRadius: '6px',
                            color: '#fff',
                            fontSize: '12px',
                            boxSizing: 'border-box'
                          }}
                          placeholder="Optional"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowCreateRound(false);
                  setSelectedCompany('');
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#94a3b8',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  background: '#10b981',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Create Round
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentManagement;
