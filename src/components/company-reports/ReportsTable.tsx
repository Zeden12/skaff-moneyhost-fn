import React from "react";
import { Download, Trash2 } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";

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
  const columns: TableColumn[] = [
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
      render: (value: string) => (
        <span
          style={{
            color: getStatusColor(value),
            fontWeight: 600,
          }}
        >
          {getStatusText(value)}
        </span>
      ),
    },
  ];

  const actions = (row: Report): TableAction[] => {
    const baseActions: TableAction[] = [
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
