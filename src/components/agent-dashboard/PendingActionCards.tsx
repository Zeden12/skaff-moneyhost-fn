import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAgentPendingDeposits } from "../../api/deposit";
import { getAgentPendingWithdrawals } from "../../api/withdrawal";
import { useNavigate } from "react-router-dom";
import { 
  ArrowDown, 
  ArrowUp, 
  Eye 
} from "lucide-react";

const PendingActionCards: React.FC = () => {
  const navigate = useNavigate();

  // Fetch pending deposits count
  const { data: depositsData } = useQuery(
    ["agentPendingDepositsCount"],
    () => getAgentPendingDeposits(1, 1),
    {
      refetchInterval: 30000, // Refresh every 30 seconds
    }
  );

  // Fetch pending withdrawals count
  const { data: withdrawalsData } = useQuery(
    ["agentPendingWithdrawalsCount"],
    () => getAgentPendingWithdrawals(1, 1),
    {
      refetchInterval: 30000, // Refresh every 30 seconds
    }
  );

  const pendingDepositsCount = depositsData?.data?.total || 0;
  const pendingWithdrawalsCount = withdrawalsData?.data?.total || 0;

  const handleViewDeposits = () => {
    navigate("/agent/pending?filter=Deposit");
  };

  const handleViewWithdrawals = () => {
    navigate("/agent/pending?filter=Withdrawal");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* Pending Deposits Card */}
      <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <ArrowDown className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Pending Deposits</h3>
              <p className="text-green-100 text-sm">Awaiting your approval</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold mb-1">
              {pendingDepositsCount}
            </div>
            <p className="text-green-100 text-sm">
              {pendingDepositsCount === 1 ? "Transaction" : "Transactions"}
            </p>
          </div>
          
          <button
            onClick={handleViewDeposits}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
          >
            <Eye className="h-4 w-4" />
            <span>View All</span>
          </button>
        </div>
      </div>

      {/* Pending Withdrawals Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <ArrowUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Pending Withdrawals</h3>
              <p className="text-blue-100 text-sm">Awaiting your approval</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold mb-1">
              {pendingWithdrawalsCount}
            </div>
            <p className="text-blue-100 text-sm">
              {pendingWithdrawalsCount === 1 ? "Transaction" : "Transactions"}
            </p>
          </div>
          
          <button
            onClick={handleViewWithdrawals}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
          >
            <Eye className="h-4 w-4" />
            <span>View All</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PendingActionCards;