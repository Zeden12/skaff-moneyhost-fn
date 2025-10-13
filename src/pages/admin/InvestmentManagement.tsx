import React, { useState, useEffect } from "react";
import { Plus, Calendar, TrendingUp, Building, Edit, Trash2, DollarSign, Users, Target } from "lucide-react";
import { toast } from "sonner";
import { 
  getActiveGlobalPeriod, 
  createGlobalPeriod, 
  updateGlobalPeriod, 
  getGlobalPeriodStats,
  GlobalInvestmentPeriod,
  GlobalPeriodStats 
} from "../../api/globalInvestmentPeriod";
import {
  getInvestmentRounds,
  createInvestmentRound,
  updateInvestmentRound,
  deleteInvestmentRound,
  InvestmentRound as ApiInvestmentRound,
  CreateInvestmentRoundData,
} from "../../api/investmentRound";
import { fetchCompanies } from "../../api/company";

// Types for our components (using form-friendly types)
interface InvestmentOptionForm {
  duration: 3 | 6 | 12 | 24;
  interestRate: string; // String for form inputs
  minInvestment: string; // String for form inputs
  maxInvestment: string; // String for form inputs
}

const InvestmentManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'period' | 'rounds'>('period');
  const [showCreatePeriod, setShowCreatePeriod] = useState(false);
  const [showEditPeriod, setShowEditPeriod] = useState(false);
  const [showCreateRound, setShowCreateRound] = useState(false);
  const [showEditRound, setShowEditRound] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRound, setSelectedRound] = useState<ApiInvestmentRound | null>(null);
  const [roundToDelete, setRoundToDelete] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [loadingRounds, setLoadingRounds] = useState(false);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  
  // State for global period data
  const [currentPeriod, setCurrentPeriod] = useState<GlobalInvestmentPeriod | null>(null);
  const [periodStats, setPeriodStats] = useState<GlobalPeriodStats | null>(null);
  const [investmentRounds, setInvestmentRounds] = useState<ApiInvestmentRound[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  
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
    ] as InvestmentOptionForm[]
  });

  // Load data on component mount
  useEffect(() => {
    loadCurrentPeriod();
    loadPeriodStats();
    loadCompanies();
  }, []);

  // Load investment rounds when tab changes to rounds or when current period changes
  useEffect(() => {
    if (activeTab === 'rounds' && currentPeriod) {
      loadInvestmentRounds();
    }
  }, [activeTab, currentPeriod]);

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

  // Load investment rounds for current period
  const loadInvestmentRounds = async () => {
    if (!currentPeriod) return;
    
    try {
      setLoadingRounds(true);
      const response = await getInvestmentRounds({
        globalPeriodId: currentPeriod._id
      });
      if (response.success) {
        setInvestmentRounds(response.data);
      }
    } catch (error: any) {
      console.error('Error loading investment rounds:', error);
      toast.error('Failed to load investment rounds');
    } finally {
      setLoadingRounds(false);
    }
  };

  // Load companies
  const loadCompanies = async () => {
    try {
      setLoadingCompanies(true);
      const response = await fetchCompanies();
      if (response.success) {
        setCompanies(response.data);
      }
    } catch (error: any) {
      console.error('Error loading companies:', error);
      // Don't show error for companies as it's not critical during initial load
    } finally {
      setLoadingCompanies(false);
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
        investmentStartDate: new Date(periodForm.investmentStartDate).toISOString(),
        investmentEndDate: new Date(periodForm.investmentEndDate).toISOString()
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
      toast.error('Failed to create investment period, please try again');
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
        investmentStartDate: new Date(periodForm.investmentStartDate).toISOString(),
        investmentEndDate: new Date(periodForm.investmentEndDate).toISOString()
      });

      if (response.success) {
        toast.success('Global investment period updated successfully!');
        setShowEditPeriod(false);
        loadCurrentPeriod();
        loadPeriodStats();
      }
    } catch (error: any) {
      console.error('Error updating period:', error);
      toast.error('Failed to update investment period, please try again');
    } finally {
      setLoading(false);
    }
  };

  // Handle create investment round
  const handleCreateRound = async () => {
    try {
      if (!currentPeriod) {
        toast.error('No active global period found');
        return;
      }

      if (!roundForm.companyId || !roundForm.title || !roundForm.sharePrice || !roundForm.totalShares) {
        toast.error('Please fill in all required fields');
        return;
      }

      // Validate investment options
      for (const option of roundForm.investmentOptions) {
        if (!option.interestRate || !option.minInvestment) {
          toast.error('Please fill in all investment option fields');
          return;
        }
      }

      setLoading(true);

      // Convert form data to API format
      const roundData: CreateInvestmentRoundData = {
        companyId: roundForm.companyId,
        title: roundForm.title,
        description: roundForm.description,
        sharePrice: parseFloat(roundForm.sharePrice),
        totalShares: parseInt(roundForm.totalShares),
        investmentOptions: roundForm.investmentOptions.map(option => ({
          duration: option.duration,
          interestRate: parseFloat(option.interestRate),
          minInvestment: parseFloat(option.minInvestment),
          maxInvestment: option.maxInvestment ? parseFloat(option.maxInvestment) : undefined
        }))
      };

      const response = await createInvestmentRound(roundData);

      if (response.success) {
        toast.success('Investment round created successfully!');
        setShowCreateRound(false);
        setRoundForm({
          companyId: '',
          title: '',
          description: '',
          sharePrice: '',
          totalShares: '',
          investmentOptions: [
            { duration: 3 as const, interestRate: '', minInvestment: '', maxInvestment: '' }
          ]
        });
        loadInvestmentRounds();
      }
    } catch (error: any) {
      console.error('Error creating investment round:', error);
      toast.error('Failed to create investment round, please try again');
    } finally {
      setLoading(false);
    }
  };

  // Handle edit round button click
  const handleEditRound = (round: ApiInvestmentRound) => {
    setSelectedRound(round);
    setRoundForm({
      companyId: round.companyId._id,
      title: round.title,
      description: round.description || '',
      sharePrice: round.sharePrice.toString(),
      totalShares: round.totalShares.toString(),
      investmentOptions: round.investmentOptions.map(option => ({
        duration: option.duration,
        interestRate: option.interestRate.toString(),
        minInvestment: option.minInvestment.toString(),
        maxInvestment: option.maxInvestment?.toString() || ''
      }))
    });
    setShowEditRound(true);
  };

  // Handle update investment round
  const handleUpdateRound = async () => {
    try {
      if (!selectedRound) {
        toast.error('No round selected');
        return;
      }

      if (!roundForm.title || !roundForm.sharePrice || !roundForm.totalShares) {
        toast.error('Please fill in all required fields');
        return;
      }

      setLoading(true);

      const updateData = {
        title: roundForm.title,
        description: roundForm.description,
        sharePrice: parseFloat(roundForm.sharePrice),
        totalShares: parseInt(roundForm.totalShares),
        investmentOptions: roundForm.investmentOptions.map(option => ({
          duration: option.duration,
          interestRate: parseFloat(option.interestRate),
          minInvestment: parseFloat(option.minInvestment),
          maxInvestment: option.maxInvestment ? parseFloat(option.maxInvestment) : undefined
        }))
      };

      const response = await updateInvestmentRound(selectedRound._id, updateData);

      if (response.success) {
        toast.success('Investment round updated successfully!');
        setShowEditRound(false);
        setSelectedRound(null);
        loadInvestmentRounds();
      }
    } catch (error: any) {
      console.error('Error updating investment round:', error);
      toast.error('Failed to update investment round, please try again');
    } finally {
      setLoading(false);
    }
  };

  // Handle delete investment round
  const confirmDeleteRound = (id: string) => {
    setRoundToDelete(id);
    setShowDeleteModal(true);
  };

  const handleDeleteRound = async () => {
    if (!roundToDelete) return;
    try {
      setLoading(true);
      const response = await deleteInvestmentRound(roundToDelete);
      if (response.success) {
        toast.success('Investment round deleted successfully!');
        loadInvestmentRounds();
      }
    } catch (error: any) {
      console.error('Error deleting investment round:', error);
      toast.error('Failed to delete investment round, please try again');
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
      setRoundToDelete(null);
    }
  };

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
                  RWF{periodStats.totalInvested.toLocaleString()}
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
                  {investmentRounds.length}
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
                  RWF{investmentRounds.reduce((sum: number, round: ApiInvestmentRound) => sum + round.totalInvestmentAmount, 0).toLocaleString()}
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
                  {investmentRounds.reduce((sum: number, round: ApiInvestmentRound) => sum + round.soldShares, 0).toLocaleString()}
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
            {loadingRounds ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <p style={{ color: '#94a3b8' }}>Loading investment rounds...</p>
              </div>
            ) : investmentRounds.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <Building style={{ width: '48px', height: '48px', color: '#64748b', margin: '0 auto 16px' }} />
                <p style={{ color: '#94a3b8', margin: '0 0 8px 0' }}>No investment rounds yet</p>
                <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>
                  Create your first investment round to get started
                </p>
              </div>
            ) : (
              investmentRounds.map((round) => {
                
                return (
                  <div
                    key={round._id}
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
                          {round.companyId.name} • {round.description}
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
                          onClick={() => handleEditRound(round)}
                          style={{
                            background: '#3b82f6',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '6px',
                            color: '#fff',
                            cursor: 'pointer'
                          }}
                          title="Edit Round"
                        >
                          <Edit style={{ width: '16px', height: '16px' }} />
                        </button>
                        <button
                          onClick={() => confirmDeleteRound(round._id)}
                          style={{
                            background: '#ef4444',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '6px',
                            color: '#fff',
                            cursor: 'pointer'
                          }}
                          title="Delete Round"
                        >
                          <Trash2 style={{ width: '16px', height: '16px' }} />
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                      <div>
                        <h5 style={{ color: '#94a3b8', fontSize: '12px', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Share Price</h5>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>RWF{round.sharePrice}</p>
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
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>RWF {round.totalInvestmentAmount.toLocaleString()}</p>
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
                              Min: RWF{option.minInvestment.toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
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
              Available Companies
            </h4>
            {loadingCompanies ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <p style={{ color: '#94a3b8' }}>Loading companies...</p>
              </div>
            ) : companies.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <p style={{ color: '#94a3b8' }}>No companies available</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                {companies.map((company) => (
                  <div
                    key={company._id}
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
                      <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#94a3b8' }}>
                        {company.description || 'No description'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setRoundForm(prev => ({ ...prev, companyId: company._id }));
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
            )}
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
                  {companies.map((company) => (
                    <option key={company._id} value={company._id}>
                      {company.name}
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
                    Share Price (RWF)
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
                          Min Investment (RWF)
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
                          Max Investment (RWF)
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
                  setRoundForm({
                    companyId: '',
                    title: '',
                    description: '',
                    sharePrice: '',
                    totalShares: '',
                    investmentOptions: [
                      { duration: 3 as const, interestRate: '', minInvestment: '', maxInvestment: '' }
                    ]
                  });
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
                onClick={handleCreateRound}
                disabled={loading}
                style={{
                  background: loading ? '#64748b' : '#10b981',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#fff',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: '500'
                }}
              >
                {loading ? 'Creating...' : 'Create Round'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Investment Round Modal */}
      {showEditRound && selectedRound && (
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
              Edit Investment Round
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                    Share Price (RWF)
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
                    placeholder="50.00"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>
                  Description
                </label>
                <textarea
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
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    minHeight: '80px'
                  }}
                  placeholder="Brief description of the investment round..."
                />
              </div>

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

              {/* Investment Options */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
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
                    Add Option
                  </button>
                </div>
                
                {roundForm.investmentOptions.map((option, index) => (
                  <div key={index} style={{
                    background: '#334155',
                    borderRadius: '8px',
                    padding: '16px',
                    marginBottom: '12px',
                    border: '1px solid #475569'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>
                        Investment Option {index + 1}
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
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' }}>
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
                            background: '#1e293b',
                            border: '1px solid #475569',
                            borderRadius: '4px',
                            color: '#fff',
                            fontSize: '12px'
                          }}
                        >
                          <option value={3}>3 months</option>
                          <option value={6}>6 months</option>
                          <option value={12}>12 months</option>
                          <option value={24}>24 months</option>
                        </select>
                      </div>
                      
                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Interest Rate (%)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          value={option.interestRate}
                          onChange={(e) => updateInvestmentOption(index, 'interestRate', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#1e293b',
                            border: '1px solid #475569',
                            borderRadius: '4px',
                            color: '#fff',
                            fontSize: '12px'
                          }}
                          placeholder="8.5"
                        />
                      </div>
                      
                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Min Investment (RWF)
                        </label>
                        <input
                          type="number"
                          value={option.minInvestment}
                          onChange={(e) => updateInvestmentOption(index, 'minInvestment', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#1e293b',
                            border: '1px solid #475569',
                            borderRadius: '4px',
                            color: '#fff',
                            fontSize: '12px'
                          }}
                          placeholder="1000"
                        />
                      </div>
                      
                      <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', color: '#94a3b8' }}>
                          Max Investment (RWF)
                        </label>
                        <input
                          type="number"
                          value={option.maxInvestment}
                          onChange={(e) => updateInvestmentOption(index, 'maxInvestment', e.target.value)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#1e293b',
                            border: '1px solid #475569',
                            borderRadius: '4px',
                            color: '#fff',
                            fontSize: '12px'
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
                  setShowEditRound(false);
                  setSelectedRound(null);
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
                onClick={handleUpdateRound}
                disabled={loading}
                style={{
                  background: loading ? '#64748b' : '#3b82f6',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  color: '#fff',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: '500'
                }}
              >
                {loading ? 'Updating...' : 'Update Round'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Delete Modal */}
      {showDeleteModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#1e293b', padding: '24px', borderRadius: '12px',
            width: '90%', maxWidth: '400px', border: '1px solid #334155'
          }}>
            <h3 style={{ color: '#fff', marginBottom: '16px' }}>Confirm Deletion</h3>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
              Are you sure you want to delete this investment round? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                onClick={() => setShowDeleteModal(false)}
                style={{
                  background: 'transparent', border: '1px solid #475569',
                  borderRadius: '8px', padding: '10px 20px', color: '#94a3b8',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteRound}
                disabled={loading}
                style={{
                  background: '#ef4444', border: 'none',
                  borderRadius: '8px', padding: '10px 20px',
                  color: '#fff', cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentManagement;
