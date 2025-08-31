import React from "react";
import { useQuery } from "@tanstack/react-query";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { fetchLogs, Log } from "../../api/log";

interface LogTableProps {
  page?: number;
  limit?: number;
  actionType?: string;
  performedByRole?: string;
  onViewDetails: (log: Log) => void;
}

const roleColors: Record<string, string> = {
  ADMIN: "#3b82f6",
  USER: "#10b981",
  AGENT: "#f59e0b",
  COMPANY: "#a78bfa",
};

const columns: TableColumn<Log>[] = [
  {
    key: "actionType",
    label: "Action Type",
    align: "left",
  },
  {
    key: "timestamp",
    label: "Timestamp",
    align: "left",
    render: (value: React.ReactNode) => {
      const dateStr = typeof value === "string" ? value : String(value);
      const date = new Date(dateStr);
      return isNaN(date.getTime()) ? "-" : date.toLocaleString();
    },
  },
  {
    key: "performedBy",
    label: "Performed By",
    align: "left",
    render: (_: React.ReactNode, log: Log) => (
      <span
        style={{
          color: roleColors[log.performedBy.role] || "#fff",
          fontWeight: 600,
        }}
      >
        {log.performedBy.email}
        <span style={{ color: "#94a3b8", fontWeight: 400 }}>
          {" "}
          ({log.performedBy.role})
        </span>
      </span>
    ),
  },
  {
    key: "target",
    label: "Target",
    align: "left",
    render: (_: React.ReactNode, log: Log) => (
      <span
        style={{
          color: roleColors[log.target.role] || "#fff",
          fontWeight: 600,
        }}
      >
        {log.target.email}
        <span style={{ color: "#94a3b8", fontWeight: 400 }}>
          {" "}
          ({log.target.role})
        </span>
      </span>
    ),
  },
  {
    key: "message",
    label: "Message",
    align: "left",
  },
];

const LogTable: React.FC<LogTableProps> = ({
  page = 1,
  limit = 20,
  actionType = "User Login",
  performedByRole = "USER",
  onViewDetails,
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["logs", page, limit, actionType, performedByRole],
    queryFn: () => fetchLogs(page, limit, actionType, performedByRole),
  });

  const logs = data?.data?.logs || [];

  const actions = (log: Log): TableAction[] => [
    {
      label: "View Details",
      onClick: () => onViewDetails(log),
      backgroundColor: "#3b82f6",
    },
  ];

  return (
    <ReusableTable
      title="Logs"
      columns={columns}
      data={logs}
      actions={actions}
      emptyMessage={
        isLoading
          ? "Loading logs..."
          : isError
          ? "Failed to load logs."
          : "No logs found."
      }
      showSearch={true}
      searchPlaceholder="Search logs..."
      compact={true}
    />
  );
};

export default LogTable;
