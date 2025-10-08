import React from "react";
import { Eye } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
  agentStatus: "invited" | "registered" | "unknown";
  balance: number;
  phone: string;
  branchName: string;
};

type AgentTableProps = {
  agents: Agent[];
  onViewProfile: (agent: Agent) => void;
  onEnable: (agent: Agent) => void;
  onDisable: (agent: Agent) => void;
  onDelete: (agent: Agent) => void;
};

const statusColors: Record<string, string> = {
  enabled: "#10b981",
  disabled: "#ef4444",
};

const agentStatusColors: Record<string, string> = {
  invited: "#f59e0b", // amber
  registered: "#10b981", // green
  unknown: "#6b7280", // gray
};

const AgentTable: React.FC<AgentTableProps> = ({
  agents,
  onViewProfile,
  onDelete,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedAgent, setSelectedAgent] = React.useState<Agent | null>(null);

  const columns: TableColumn<Agent>[] = [
    {
      key: "name",
      label: "Name",
      align: "left",
    },
    {
      key: "email",
      label: "Email",
      align: "left",
    },
    {
      key: "location",
      label: "Location",
      align: "left",
    },
    {
      key: "agentStatus",
      label: "Registration Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <span
            style={{
              color: agentStatusColors[status] || agentStatusColors.unknown,
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      key: "status",
      label: "Account Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <span
            style={{
              color: statusColors[status],
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
  ];

  const tableActions: TableAction<Agent>[] = [
    {
      label: "View",
      onClick: (agent: Agent) => onViewProfile(agent),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    // {
    //   label: (agent: Agent) =>
    //     agent.status === "enabled" ? "Disable" : "Enable",
    //   onClick: (agent: Agent) =>
    //     agent.status === "enabled" ? onDisable(agent) : onEnable(agent),
    //   backgroundColor: (agent: Agent) =>
    //     agent.status === "enabled" ? "#ef4444" : "#10b981",
    //   icon: <Power size={10} />,
    // },
    // {
    //   label: "Delete",
    //   onClick: (agent: Agent) => {
    //     setSelectedAgent(agent);
    //     setShowDeleteModal(true);
    //   },
    //   backgroundColor: "#dc2626",
    //   icon: <Trash2 size={10} />,
    // },
  ];

  const handleConfirmDelete = (reason: string, otp: string) => {
    if (selectedAgent) {
      console.log(
        "Deleting agent:",
        selectedAgent.name,
        "Reason:",
        reason,
        "OTP:",
        otp
      );
      onDelete(selectedAgent);
      setShowDeleteModal(false);
      setSelectedAgent(null);
    }
  };

  return (
    <>
      <div className="w-full overflow-x-auto">
        <ReusableTable
          title="Agents"
          columns={columns}
          data={agents}
          actions={tableActions}
          emptyMessage="No agents found"
          showSearch={true}
          searchPlaceholder="Search agents..."
          compact={true}
        />
      </div>

      {showDeleteModal && selectedAgent && (
        <DeleteWithReasonOtpModal
          entityName={selectedAgent.name}
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedAgent(null);
          }}
        />
      )}
    </>
  );
};

export default AgentTable;
