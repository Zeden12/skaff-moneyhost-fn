import React, { useState, useMemo } from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import InvestorDetailModal from "../../components/admin-investments/InvestorDetailModal";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../../components/common/ReusableTable";

const mockInvestments = [
  {
    id: "i1",
    company: "Company A",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 10,
    value: 1000,
    date: "2024-06-01",
  },
  {
    id: "i2",
    company: "Company B",
    investor: "Alice Smith",
    email: "alice@example.com",
    sharesBought: 5,
    value: 2000,
    date: "2024-05-15",
  },
  {
    id: "i3",
    company: "Company A",
    investor: "Bob Lee",
    email: "bob@example.com",
    sharesBought: 7,
    value: 1500,
    date: "2024-05-20",
  },
  {
    id: "i4",
    company: "Company C",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 3,
    value: 600,
    date: "2024-04-20",
  },
  {
    id: "i5",
    company: "Company B",
    investor: "Diana Prince",
    email: "diana@example.com",
    sharesBought: 12,
    value: 3000,
    date: "2024-06-10",
  },
  {
    id: "i6",
    company: "Company D",
    investor: "Alice Smith",
    email: "alice@example.com",
    sharesBought: 8,
    value: 2500,
    date: "2024-06-12",
  },
  {
    id: "i7",
    company: "Company E",
    investor: "Eve Adams",
    email: "eve@example.com",
    sharesBought: 15,
    value: 5000,
    date: "2024-06-15",
  },
  {
    id: "i8",
    company: "Company C",
    investor: "Frank Miller",
    email: "frank@example.com",
    sharesBought: 4,
    value: 800,
    date: "2024-06-18",
  },
  {
    id: "i9",
    company: "Company D",
    investor: "Diana Prince",
    email: "diana@example.com",
    sharesBought: 6,
    value: 1200,
    date: "2024-06-20",
  },
  {
    id: "i10",
    company: "Company E",
    investor: "John Doe",
    email: "john@example.com",
    sharesBought: 2,
    value: 400,
    date: "2024-06-22",
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Investors: React.FC = () => {
  const [investments] = useState(mockInvestments);
  const [selectedInvestor, setSelectedInvestor] = useState(null);
  const [showInvestorDetail, setShowInvestorDetail] = useState(false);

  // Group investments by investor
  const investorMap: Record<
    string,
    { name: string; email: string; investments: any[] }
  > = {};
  investments.forEach((inv) => {
    if (!investorMap[inv.investor]) {
      investorMap[inv.investor] = {
        name: inv.investor,
        email:
          inv.email ||
          inv.investor.toLowerCase().replace(/ /g, "") + "@mail.com",
        investments: [],
      };
    }
    investorMap[inv.investor].investments.push(inv);
  });
  const investors = Object.values(investorMap).map((inv) => ({
    name: inv.name,
    email: inv.email,
    totalShares: inv.investments.reduce(
      (sum, i) => sum + (i.sharesBought || 1),
      0
    ),
    companies: new Set(inv.investments.map((i) => i.company)).size,
    investments: inv.investments,
  }));

  // Total amount invested
  const totalAmountInvested = investments.reduce(
    (sum, inv) => sum + (inv.value || 0),
    0
  );

  // Define table columns
  const columns: TableColumn[] = [
    {
      key: "name",
      label: "Investor Name",
      align: "left",
    },
    {
      key: "email",
      label: "Email",
      align: "left",
    },
    {
      key: "totalShares",
      label: "Shares Bought",
      align: "right",
    },
    {
      key: "companies",
      label: "Companies Invested In",
      align: "right",
    },
  ];

  // Define table actions
  const actions: TableAction[] = [
    {
      label: "View Details",
      onClick: (investor) => {
        setSelectedInvestor(investor);
        setShowInvestorDetail(true);
      },
      color: "#fff",
      backgroundColor: "#2563eb",
    },
  ];

  return (
    <div
      style={{
        padding: 16,
        background: "#181c2f",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        Investors
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <StatCard
          title="Total Investors"
          value={investors.length.toString()}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Shares Bought"
          value={investors
            .reduce((sum, i) => sum + i.totalShares, 0)
            .toString()}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Companies Invested In"
          value={investors
            .reduce((set, i) => {
              i.investments.forEach((inv) => set.add(inv.company));
              return set;
            }, new Set())
            .size.toString()}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
        <StatCard
          title="Total Amount Invested"
          value={`$${totalAmountInvested.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#f59e42"
        />
      </div>

      <ReusableTable
        columns={columns}
        data={investors}
        actions={actions}
        emptyMessage="No investors found."
        showSearch={true}
        searchPlaceholder="Search investors..."
      />

      {showInvestorDetail && selectedInvestor && (
        <InvestorDetailModal
          investor={selectedInvestor}
          onClose={() => setShowInvestorDetail(false)}
        />
      )}
    </div>
  );
};

export default Investors;
