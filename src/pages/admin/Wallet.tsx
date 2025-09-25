import React from "react";
import PendingWithdrawalsTable from "../../components/admin-wallet/PendingWithdrawalsTable";

type WalletProps = object;

const Wallet: React.FC<WalletProps> = () => {
  return (
    <div className="p-2 sm:p-4 bg-slate-900 min-h-screen w-full max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Admin Wallet
        </h1>
      </div>

      {/* Pending Withdrawals Table - Always Visible */}
      <PendingWithdrawalsTable />
    </div>
  );
};

export default Wallet;
