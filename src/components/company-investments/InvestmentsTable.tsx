import React from "react";
import { Eye } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";

type Investment = {
  id: string;
  investor: string;
  email: string;
  sharePrice: number;
  amountInvested: number;
  sharesOwned: number;
  dateInvested: string;
  totalInterestPaid?: number;
  nextPayout?: string | null;
  status: string;
  raw: any; // full investment object for modal
};

type Props = {
  investments: Investment[];
  onView: (investment: any) => void;
};

const InvestmentsTable: React.FC<Props> = ({ investments, onView }) => {
  const columns: TableColumn[] = [
    {
      key: "investor",
      label: "Investor",
      align: "left",
      render: (value: string, row: Investment) => (
        <div>
          {value}{" "}
          <span style={{ color: "#94a3b8", fontSize: 12 }}>({row.email})</span>
        </div>
      ),
    },
    {
      key: "shareName",
      label: "Share Name",
      align: "left",
    },
    {
      key: "amountInvested",
      label: "Amount Invested",
      align: "right",
      render: (value: number) => `RWF ${value.toLocaleString()}`,
    },
    {
      key: "sharesOwned",
      label: "Shares Owned",
      align: "right",
    },
    {
      key: "dateInvested",
      label: "Date Invested",
      align: "left",
      render: (value: string) => new Date(value).toLocaleString(),
    },
    {
      key: "interestEarned",
      label: "Interest Earned",
      align: "right",
      render: (value: number | undefined) =>
        value ? `RWF ${value.toLocaleString()}` : "-",
    },
    {
      key: "nextPayout",
      label: "Next Payout",
      align: "left",
      render: (value: string | null) =>
        value ? new Date(value).toLocaleDateString() : "-",
    },
  ];

  const actions: TableAction[] = [
    {
      label: "View",
      onClick: onView,
      color: "#fff",
      backgroundColor: "#2563eb",
      icon: <Eye size={16} />,
    },
  ];

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", color: "#fff" }}>
      <thead>
        <tr style={{ background: "#1e293b" }}>
          <th style={{ padding: 10, textAlign: "left", fontSize: 13 }}>Investor</th>
          <th style={{ padding: 12, textAlign: "left" }}>Share Price</th>
          <th style={{ padding: 12, textAlign: "right" }}>Amount Invested</th>
          <th style={{ padding: 12, textAlign: "right" }}>Shares Owned</th>
          <th style={{ padding: 12, textAlign: "left" }}>Date Invested</th>
          <th style={{ padding: 12, textAlign: "right" }}>Total Interest</th>
          <th style={{ padding: 12, textAlign: "left" }}>Next Payout</th>
          <th style={{ padding: 12, textAlign: "center" }}>Status</th>
          <th style={{ padding: 12, textAlign: "center" }}>Action</th>
        </tr>
      </thead>
      <tbody>
        {investments.length === 0 ? (
          <tr>
            <td
              colSpan={9}
              style={{ textAlign: "center", padding: 24, color: "#cbd5e1" }}
            >
              No investments found.
            </td>
          </tr>
        ) : (
          investments.map((inv) => (
            <tr key={inv.id} style={{ borderBottom: "1px solid #334155" }}>
              <td style={{ padding: 10, fontSize: 13 }}>
                {inv.investor}{" "}
                <span style={{ color: "#94a3b8", fontSize: 12 }}>
                  ({inv.email})
                </span>
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                RWF {inv.sharePrice.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                RWF {inv.amountInvested.toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {inv.sharesOwned}
              </td>
              <td style={{ padding: 12 }}>
                {new Date(inv.dateInvested).toLocaleString()}
              </td>
              <td style={{ padding: 12, textAlign: "right" }}>
                {inv.totalInterestPaid != null
                  ? `RWF ${inv.totalInterestPaid.toLocaleString()}`
                  : "-"}
              </td>
              <td style={{ padding: 12 }}>
                {inv.nextPayout
                  ? new Date(inv.nextPayout).toLocaleDateString()
                  : "-"}
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>{inv.status}</td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <button
                  onClick={() => onView(inv.raw || inv)}
                  style={{
                    padding: "6px 18px",
                    borderRadius: 6,
                    border: "none",
                    background: "#2563eb",
                    color: "#fff",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default InvestmentsTable;
