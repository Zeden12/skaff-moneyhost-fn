import React, { useState } from "react";

const initialPending = [
  {
    name: "John Doe",
    amount: "100,000 rwf",
    userId: "USR#1013",
    time: "June 25, 2025 – 11:42 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Jane Doe",
    amount: "120,000 rwf",
    userId: "USR#1014",
    time: "June 25, 2025 – 11:45 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Simon Loe",
    amount: "140,000 rwf",
    userId: "USR#1015",
    time: "June 25, 2025 – 11:50 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Devon Lane",
    amount: "80,000 rwf",
    userId: "USR#1016",
    time: "June 25, 2025 – 11:55 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
];
const initialServed = [
  { name: "John Doe", amount: "100,000 rwf", status: "Approved" },
  { name: "Jane Doe", amount: "120,000 rwf", status: "Approved" },
  { name: "Simon Loe", amount: "140,000 rwf", status: "Approved" },
  { name: "Devon Lane", amount: "80,000 rwf", status: "Approved" },
];

function ConfirmWithdrawalModal({ open, onClose, onConfirm, details }: any) {
  const [remarks, setRemarks] = useState("");
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.35)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#22396a",
          borderRadius: 14,
          padding: 32,
          minWidth: 320,
          maxWidth: 400,
          width: "95vw",
          boxShadow: "0 4px 32px 0 rgba(0,0,0,0.18)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: 22,
            marginBottom: 2,
          }}
        >
          Confirm withdrawal
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 10 }}>
          Please review the withdrawal details carefully before confirming. Once
          confirmed, the amount will be transferred from the user to your agent
          wallet.
        </div>
        <div
          style={{
            background: "#181c2f",
            borderRadius: 10,
            padding: 18,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontWeight: 600,
              fontSize: 16,
              marginBottom: 10,
            }}
          >
            Details
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              rowGap: 8,
              columnGap: 12,
              fontSize: 14,
              color: "#cbd5e1",
            }}
          >
            <div>User Name</div>
            <div style={{ fontWeight: 500 }}>{details.name}</div>
            <div>User ID</div>
            <div style={{ fontWeight: 500 }}>{details.userId}</div>
            <div>Requested amount</div>
            <div style={{ fontWeight: 500 }}>{details.amount}</div>
            <div>Time requested</div>
            <div style={{ fontWeight: 500 }}>{details.time}</div>
            <div>Current Agent Balance</div>
            <div style={{ fontWeight: 500 }}>
              {details.agentBalance.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div style={{ fontWeight: 500 }}>
              {details.afterBalance.toLocaleString()} rwf
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
              Enter any remarks about this transaction (optional):
            </div>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              style={{
                width: "100%",
                minHeight: 56,
                borderRadius: 8,
                background: "#22396a",
                color: "#fff",
                border: "none",
                padding: 10,
                fontSize: 14,
                resize: "vertical",
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "1.5px solid #cbd5e1",
              color: "#cbd5e1",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(remarks)}
            style={{
              background: "#a78bfa",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            confirm
          </button>
        </div>
      </div>
    </div>
  );
}

const PendingWithdrawalsTable: React.FC = () => {
  const [pending, setPending] = useState(initialPending);
  const [served, setServed] = useState(initialServed);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const handleServeClick = (row: any) => {
    setSelected(row);
    setModalOpen(true);
  };
  const handleModalClose = () => {
    setModalOpen(false);
    setSelected(null);
  };
  const handleModalConfirm = (remarks: string) => {
    setServed([
      { name: selected.name, amount: selected.amount, status: "Approved" },
      ...served,
    ]);
    setPending(pending.filter((row) => row !== selected));
    setModalOpen(false);
    setSelected(null);
    alert(
      "Withdrawal served and approved!" +
        (remarks ? `\nRemarks: ${remarks}` : "")
    );
  };

  return (
    <>
      <ConfirmWithdrawalModal
        open={modalOpen}
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
        details={selected || {}}
      />
      <div
        style={{
          background: "#181c2f",
          borderRadius: 16,
          padding: 20,
          flex: 1,
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: 15 }}>
            Pending withdrawals
          </span>
          <button
            style={{
              color: "#6366f1",
              background: "none",
              border: "none",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            View all pending
          </button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#94a3b8", fontSize: 13, textAlign: "left" }}>
                <th style={{ padding: "6px 0" }}>Name</th>
                <th style={{ padding: "6px 0" }}>Amount</th>
                <th style={{ padding: "6px 0" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((row, i) => (
                <tr key={i} style={{ color: "#fff", fontSize: 15 }}>
                  <td style={{ padding: "6px 0" }}>{row.name}</td>
                  <td style={{ padding: "6px 0" }}>{row.amount}</td>
                  <td style={{ padding: "6px 0" }}>
                    <button
                      style={{
                        background: "#6366f1",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "6px 16px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: 14,
                      }}
                      onClick={() => handleServeClick(row)}
                    >
                      Serve
                    </button>
                  </td>
                </tr>
              ))}
              {pending.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    style={{
                      color: "#94a3b8",
                      textAlign: "center",
                      padding: 16,
                    }}
                  >
                    No pending withdrawals
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div
        style={{
          background: "#181c2f",
          borderRadius: 16,
          padding: 20,
          flex: 1,
          minWidth: 0,
          marginTop: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: 15 }}>
            Served withdrawals
          </span>
          <button
            style={{
              color: "#6366f1",
              background: "none",
              border: "none",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            View all history
          </button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#94a3b8", fontSize: 13, textAlign: "left" }}>
                <th style={{ padding: "6px 0" }}>Name</th>
                <th style={{ padding: "6px 0" }}>Amount</th>
                <th style={{ padding: "6px 0" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {served.map((row, i) => (
                <tr key={i} style={{ color: "#fff", fontSize: 15 }}>
                  <td style={{ padding: "6px 0" }}>{row.name}</td>
                  <td style={{ padding: "6px 0" }}>{row.amount}</td>
                  <td style={{ padding: "6px 0" }}>{row.status}</td>
                </tr>
              ))}
              {served.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    style={{
                      color: "#94a3b8",
                      textAlign: "center",
                      padding: 16,
                    }}
                  >
                    No served withdrawals
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default PendingWithdrawalsTable;
