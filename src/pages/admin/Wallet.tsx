import React from "react";
import WalletOverview from "../../components/admin-wallet/WalletOverview";
import WalletActivityTable from "../../components/admin-wallet/WalletActivityTable";

// Mock data for demonstration
const mockWalletData = {
  totalBalance: 125750,
  transferFees: 45600,
  withdrawalFees: 32150,
  interestReserved: 38000,
  otherIncome: 10000,
};

const mockTransactions = [
  {
    id: "txn_001",
    date: "2024-01-15T10:30:00Z",
    amount: 150.0,
    type: "transfer_fee" as const,
    source: "user" as const,
    status: "success" as const,
    reference: "TXN-2024-001",
    description: "Transfer fee from user transaction",
  },
  {
    id: "txn_002",
    date: "2024-01-15T09:15:00Z",
    amount: 75.5,
    type: "withdrawal_fee" as const,
    source: "user" as const,
    status: "success" as const,
    reference: "TXN-2024-002",
    description: "Withdrawal processing fee",
  },
  {
    id: "txn_003",
    date: "2024-01-14T16:45:00Z",
    amount: 2500.0,
    type: "interest_reserved" as const,
    source: "company" as const,
    status: "pending" as const,
    reference: "TXN-2024-003",
    description: "Interest amount reserved for payout",
  },
  {
    id: "txn_004",
    date: "2024-01-14T14:20:00Z",
    amount: 200.0,
    type: "transfer_fee" as const,
    source: "company" as const,
    status: "success" as const,
    reference: "TXN-2024-004",
    description: "Company transfer fee",
  },
  {
    id: "txn_005",
    date: "2024-01-14T11:30:00Z",
    amount: 500.0,
    type: "other_income" as const,
    source: "user" as const,
    status: "success" as const,
    reference: "TXN-2024-005",
    description: "Service fee from premium user",
  },
  {
    id: "txn_006",
    date: "2024-01-13T17:10:00Z",
    amount: 125.0,
    type: "withdrawal_fee" as const,
    source: "user" as const,
    status: "failed" as const,
    reference: "TXN-2024-006",
    description: "Failed withdrawal attempt",
  },
  {
    id: "txn_007",
    date: "2024-01-13T15:45:00Z",
    amount: 1800.0,
    type: "interest_reserved" as const,
    source: "company" as const,
    status: "success" as const,
    reference: "TXN-2024-007",
    description: "Interest distribution to users",
  },
  {
    id: "txn_008",
    date: "2024-01-13T12:30:00Z",
    amount: 300.0,
    type: "transfer_fee" as const,
    source: "user" as const,
    status: "success" as const,
    reference: "TXN-2024-008",
    description: "Large transfer processing fee",
  },
  {
    id: "txn_009",
    date: "2024-01-12T19:20:00Z",
    amount: 95.0,
    type: "withdrawal_fee" as const,
    source: "user" as const,
    status: "success" as const,
    reference: "TXN-2024-009",
    description: "Standard withdrawal fee",
  },
  {
    id: "txn_010",
    date: "2024-01-12T16:15:00Z",
    amount: 750.0,
    type: "other_income" as const,
    source: "company" as const,
    status: "success" as const,
    reference: "TXN-2024-010",
    description: "Premium service subscription",
  },
];

const Wallet: React.FC = () => {
  return (
    <div>
      <div
        style={{
          marginBottom: 24,
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#fff",
            margin: "0 0 8px 0",
          }}
        >
          Admin Wallet
        </h1>

      </div>

      <WalletOverview
        totalBalance={mockWalletData.totalBalance}
        transferFees={mockWalletData.transferFees}
        withdrawalFees={mockWalletData.withdrawalFees}
        interestReserved={mockWalletData.interestReserved}
        otherIncome={mockWalletData.otherIncome}
      />

      <WalletActivityTable transactions={mockTransactions} />
    </div>
  );
};

export default Wallet;
