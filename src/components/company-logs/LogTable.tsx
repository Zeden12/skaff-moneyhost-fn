import React from "react";
import { Eye } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";

type LogRow = {
  id: string;
  actionType: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  target: string;
  targetRole: string;
  message: string;
};

type Props = {
  data: LogRow[];
  onViewDetails?: (log: LogRow) => void;
};

const LogTable: React.FC<Props> = ({ data, onViewDetails }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getActionTypeColor = (actionType: string) => {
    switch (actionType) {
      case "Withdrawal Served":
        return "#10b981";
      case "Deposit":
        return "#3b82f6";
      case "Profile Updated":
        return "#f59e0b";
      default:
        return "#94a3b8";
    }
  };

  const columns: TableColumn<LogRow>[] = [
    {
      key: "actionType",
      label: "Action",
      align: "left",
      render: (value: React.ReactNode, row: LogRow) => {
        const actionType = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                color: getActionTypeColor(actionType),
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {actionType}
            </span>
            <span
              style={{
                color: "#94a3b8",
                fontSize: 13,
                lineHeight: 1.4,
              }}
            >
              {row.message}
            </span>
          </div>
        );
      },
    },
    {
      key: "timestamp",
      label: "Timestamp",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        return formatDate(dateStr);
      },
    },
    {
      key: "performedBy",
      label: "Performed By",
      align: "left",
      render: (value: React.ReactNode, row: LogRow) => {
        const performedBy = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ color: "#fff", fontSize: 14 }}>{performedBy}</span>
            <span
              style={{
                color: "#60a5fa",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {row.performedByRole}
            </span>
          </div>
        );
      },
    },
    {
      key: "target",
      label: "Target",
      align: "left",
      render: (value: React.ReactNode, row: LogRow) => {
        const target = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ color: "#fff", fontSize: 14 }}>{target}</span>
            <span
              style={{
                color: "#a78bfa",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {row.targetRole}
            </span>
          </div>
        );
      },
    },
  ];

  const actions: TableAction<LogRow>[] = onViewDetails
    ? [
        {
          label: "View Details",
          onClick: onViewDetails,
          color: "#fff",
          backgroundColor: "#3b82f6",
          icon: <Eye size={16} />,
        },
      ]
    : [];

  return (
    <ReusableTable
      columns={columns}
      data={data}
      actions={actions}
      emptyMessage="No logs found."
    />
  );
};

export default LogTable;
