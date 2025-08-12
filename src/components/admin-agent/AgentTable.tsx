import React from "react";
import { Eye, Power, Trash2 } from "lucide-react";
import ReusableTable, {
  TableColumn,
  TableAction,
} from "../common/ReusableTable";
import { DeleteWithReasonOtpModal } from "../admin-common/OtpModal";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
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

const AgentTable: React.FC<AgentTableProps> = ({
  agents,
  onViewProfile,
  onEnable,
  onDisable,
  onDelete,
}) => {
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedAgent, setSelectedAgent] = React.useState<Agent | null>(null);

  const columns: TableColumn[] = [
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
      key: "status",
      label: "Status",
      align: "left",
      render: (status: string) => (
        <span
          style={{
            color: statusColors[status],
            fontWeight: 600,
            fontSize: 12,
          }}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      ),
    },
  ];

  const tableActions: TableAction[] = [
    {
      label: "View",
      onClick: (agent: Agent) => onViewProfile(agent),
      backgroundColor: "#3b82f6",
      icon: <Eye size={10} />,
    },
    {
      label: (agent: Agent) =>
        agent.status === "enabled" ? "Disable" : "Enable",
      onClick: (agent: Agent) =>
        agent.status === "enabled" ? onDisable(agent) : onEnable(agent),
      backgroundColor: (agent: Agent) =>
        agent.status === "enabled" ? "#ef4444" : "#10b981",
      icon: <Power size={10} />,
    },
    {
      label: "Delete",
      onClick: (agent: Agent) => {
        setSelectedAgent(agent);
        setShowDeleteModal(true);
      },
      backgroundColor: "#dc2626",
      icon: <Trash2 size={10} />,
    },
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
