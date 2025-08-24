import React from "react";
import { MoreHorizontal, ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface TransactionData {
  id: string;
  amount: number;
  type: string;
  direction: 'incoming' | 'outgoing';
  otherParty: {
    name: string;
    email: string;
  };
  description: string;
  status: string;
  date: string;
  reference: string;
}

interface RecentTransactionsPanelProps {
  title?: string;
  transactions: TransactionData[];
}

const RecentTransactionsPanel: React.FC<RecentTransactionsPanelProps> = ({
  title = "Recent Transactions",
  transactions,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
          {title}
        </h3>
        <button
          style={{
            color: "#94a3b8",
            background: "transparent",
            border: "none",
            outline: "none",
            padding: 0,
            margin: 0,
            cursor: "pointer",
            borderRadius: 6,
            transition: "color 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {transactions.length === 0 ? (
        <div
          style={{ color: "#94a3b8", textAlign: "center", padding: "20px 0" }}
        >
          No recent transactions
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid #334155" }}>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  User
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Type
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Amount
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction: TransactionData) => (
                <tr
                  key={transaction.id}
                  style={{
                    borderBottom: "1px solid #334155",
                    transition: "background 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#334155")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#d1d5db",
                      fontWeight: 500,
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          background: transaction.direction === 'incoming' ? "#10b981" : "#ef4444",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {transaction.direction === 'incoming' ? 
                          <ArrowDownLeft size={16} color="#fff" /> : 
                          <ArrowUpRight size={16} color="#fff" />
                        }
                      </div>
                      {transaction.otherParty?.name ?? '-'}
                    </div>
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#94a3b8",
                    }}
                  >
                    <span style={{
                      padding: "2px 8px",
                      borderRadius: 12,
                      fontSize: 12,
                      background: transaction.type === 'interest_payout' ? "#f59e0b20" : 
                                 transaction.type === 'investment' ? "#10b98120" : "#64748b20",
                      color: transaction.type === 'interest_payout' ? "#f59e0b" : 
                             transaction.type === 'investment' ? "#10b981" : "#64748b"
                    }}>
                      {(transaction.type ?? '').replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: transaction.direction === 'incoming' ? "#10b981" : "#ef4444",
                      fontWeight: 600,
                      textAlign: "right",
                    }}
                  >
                    {transaction.direction === 'incoming' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#94a3b8",
                    }}
                  >
                    {formatDate(transaction.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {transactions.length > 0 && (
        <div
          style={{
            marginTop: 16,
            paddingTop: 16,
            borderTop: "1px solid #334155",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ color: "#94a3b8", fontSize: 14 }}>
            Showing {transactions.length} recent transactions
          </div>
          <button
            style={{
              color: "#2563eb",
              background: "transparent",
              border: "none",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              padding: "4px 8px",
              borderRadius: 6,
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#1e3a8a")}
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            View All Transactions
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentTransactionsPanel;
