import React from "react";
import { Download, Trash2 } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";

export interface Report {
  id: string;
  type: string;
  title: string;
  description: string;
  dateCreated: string;
  status: "pending" | "completed" | "failed";
  downloadUrl?: string;
}

type Props = {
  reports: Report[];
  onDownload: (report: Report) => void;
  onDelete: (reportId: string) => void;
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "#10b981";
    case "pending":
      return "#f59e0b";
    case "failed":
      return "#ef4444";
    default:
      return "#94a3b8";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "completed":
      return "Completed";
    case "pending":
      return "Processing";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};

const ReportsTable: React.FC<Props> = ({ reports, onDownload, onDelete }) => {
  const columns: TableColumn<Report>[] = [
    {
      key: "type",
      label: "Type",
      align: "left",
    },
    {
      key: "title",
      label: "Title",
      align: "left",
    },
    {
      key: "description",
      label: "Description",
      align: "left",
    },
    {
      key: "dateCreated",
      label: "Date Created",
      align: "left",
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <span
            style={{
              color: getStatusColor(status),
              fontWeight: 600,
            }}
          >
            {getStatusText(status)}
          </span>
        );
      },
    },
  ];

  const actions = (row: Report): TableAction<Report>[] => {
    const baseActions: TableAction<Report>[] = [
      {
        label: "Delete",
        onClick: () => onDelete(row.id),
        color: "#fff",
        backgroundColor: "#ef4444",
        icon: <Trash2 size={16} />,
      },
    ];

    if (row.downloadUrl) {
      baseActions.unshift({
        label: "Download",
        onClick: onDownload,
        color: "#fff",
        backgroundColor: "#3b82f6",
        icon: <Download size={16} />,
      });
    }

    return baseActions;
  };

  return (
    <ReusableTable
      columns={columns}
      data={reports}
      actions={actions}
      emptyMessage="No reports found."
    />
  );
};

export default ReportsTable;
