import React from "react";
import { Eye, ShoppingCart } from "lucide-react";
import ReusableTable, { TableColumn, TableAction } from "../common/ReusableTable";

type Plan = { duration: string; rate: number };
type Share = { id: string; company: string; available: number; price: number; plans: Plan[] };

const SharesTable: React.FC<{
  data: Share[];
  onInvest?: (share: Share & { selectedPlan: Plan }) => void;
  onView?: (share: Share) => void;
}> = ({ data = [], onInvest, onView }) => {
  const [selectedPlans, setSelectedPlans] = React.useState<Record<string, Plan>>({});

  const columns: TableColumn[] = [
    {
      key: "company",
      label: "Company",
      align: "left",
    },
    {
      key: "available",
      label: "Available",
      align: "left",
    },
    {
      key: "price",
      label: "Price/Share",
      align: "left",
      render: (value: number) => `${value.toLocaleString()} RWF`,
    },
    {
      key: "plans",
      label: "Investment Plan",
      align: "right",
      render: (plans: Plan[], row: Share) => (
        <select
          value={selectedPlans[row.id] ? `${selectedPlans[row.id].duration}-${selectedPlans[row.id].rate}` : ""}
          onChange={(e) => {
            const [duration, rate] = e.target.value.split('-');
            setSelectedPlans(prev => ({
              ...prev,
              [row.id]: { duration, rate: parseFloat(rate) }
            }));
          }}
          style={{
            padding: "6px 12px",
            borderRadius: 4,
            border: "1px solid #334155",
            background: "#23263a",
            color: "#fff",
            fontSize: 11,
            outline: "none",
          }}
        >
          <option value="">Select Plan</option>
          {plans.map((plan, idx) => (
            <option key={idx} value={`${plan.duration}-${plan.rate}`}>
              {plan.duration} ({plan.rate}%)
            </option>
          ))}
        </select>
      ),
    },
  ];

  const tableActions: TableAction[] = [
    ...(onView ? [{
      label: "View",
      onClick: (share: Share) => onView(share),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    }] : []),
    ...(onInvest ? [{
      label: "Invest",
      onClick: (share: Share) => {
        const selectedPlan = selectedPlans[share.id];
        if (selectedPlan) {
          onInvest({ ...share, selectedPlan });
        }
      },
      backgroundColor: "#10b981",
      icon: <ShoppingCart size={10} />,
    }] : []),
  ];

  return (
    <ReusableTable
      title="Available Shares"
      columns={columns}
      data={data}
      actions={tableActions}
      emptyMessage="No shares available"
      showSearch={true}
      searchPlaceholder="Search shares..."
      compact={true}
    />
  );
};

export default SharesTable;
        <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 13 }}>
          <th style={{ textAlign: "left", padding: 6 }}>Company</th>
          <th style={{ textAlign: "left", padding: 6 }}>Available</th>
          <th style={{ textAlign: "left", padding: 6 }}>Price/Share</th>
          <th style={{ textAlign: "right", padding: 10 }}>
            Plan
          </th>
          <th style={{ textAlign: "left", padding: 6 }}></th>
        </tr>
      </thead>
      <tbody>
        {(typeof data !== 'undefined' ? data : []).map((share) => {
          const [selectedPlanIdx, setSelectedPlanIdx] = React.useState(0);
          return (
            <tr key={share.id} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{share.company}</td>
              <td style={{ padding: 8 }}>{share.available}</td>
              <td style={{ padding: 8 }}>{share.price.toLocaleString()} RWF</td>
              <td style={{ padding: 8 }}>
  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
    <label style={{ color: "#60a5fa", fontWeight: 600, fontSize: 14, marginBottom: 2 }}>
      Select Plan:
    </label>
    <select
      style={{
        background: "#23263a",
        color: "#60a5fa",
        border: "1.5px solid #60a5fa",
        borderRadius: 8,
        padding: "8px 18px",
        fontWeight: 700,
        fontSize: 15,
        cursor: "pointer",
        minWidth: 180,
      }}
      value={selectedPlanIdx}
      onChange={e => setSelectedPlanIdx(Number(e.target.value))}
    >
      {share.plans.map((plan, idx) => (
        <option key={idx} value={idx} style={{ padding: 8 }}>
          {plan.duration} @ {plan.rate}%
        </option>
      ))}
    </select>
    <div style={{ marginTop: 4, width: "100%" }}>
      {share.plans.map((plan, idx) => (
        <div
          key={idx}
          style={{
            background: idx === selectedPlanIdx ? "#334155" : "#23263a",
            color: idx === selectedPlanIdx ? "#fff" : "#60a5fa",
            borderRadius: 6,
            padding: "4px 10px",
            fontSize: 13,
            marginBottom: 2,
            border: idx === selectedPlanIdx ? "1.5px solid #60a5fa" : "1px solid #334155",
            fontWeight: idx === selectedPlanIdx ? 700 : 500,
            transition: "all 0.2s",
            display: "inline-block"
          }}
        >
          {plan.duration} @ {plan.rate}%
        </div>
      ))}
    </div>
  </div>
</td>
              <td style={{ padding: 8, display: "flex", gap: 8 }}>
                <button
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 18px",
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                  onClick={() => onInvest && onInvest({ ...share, selectedPlan: share.plans[selectedPlanIdx] })}
                >
                  Invest
                </button>
                <button
                  style={{
                    background: "#23263a",
                    color: "#60a5fa",
                    border: "1.5px solid #60a5fa",
                    borderRadius: 8,
                    padding: "8px 18px",
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                  onClick={() => onView && onView(share)}
                >
                  View
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default SharesTable;
