import React, { useState, useMemo } from "react";
import { AgentApiResponse, fetchAgentTransactionStats, AgentTransactionStats, fetchAgentStats } from "../../api/agent";

import StatCard from "../../components/admin-dashboard/StatCard";
import AgentTable from "../../components/admin-agent/AgentTable";
import AgentProfileModal from "../../components/admin-agent/AgentProfileModal";
import CreateAgentModal from "../../components/admin-agent/CreateAgentModal";
import EditAgentModal from "../../components/admin-agent/EditAgentModal";
import OTPModal from "../../components/common/OTPModal";
import { createAgent, deleteAgent } from "../../api/agent";
import EnableAgentModal from "../../components/admin-agent/EnableAgentModal";
import DisableAgentModal from "../../components/admin-agent/DisableAgentModal";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchAgents } from "../../api/agent";
import { showSuccessToast, showErrorToast } from "../../utils/errorHandler";


type AgentWallet = {
  balance?: number;
  [key: string]: unknown;
};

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

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Agents: React.FC = () => {
  const [filters] = useState({
    name: "",
    email: "",
    location: "",
    status: "",
  });
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [agentTransactionStats, setAgentTransactionStats] = useState<AgentTransactionStats | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Fetch agents from API
  const { data, refetch } = useQuery({
    queryKey: ["admin-agents", filters, page, pageSize],
    queryFn: () =>
      fetchAgents({
        name: filters.name,
        email: filters.email,
        location: filters.location,
        status: filters.status,
        page,
        limit: pageSize,
      }),
  });

  // Fetch agent statistics
  const { data: statsData } = useQuery({
    queryKey: ["agent-stats"],
    queryFn: () => fetchAgentStats(),
  });

  // Delete agent mutation
  const deleteAgentMutation = useMutation({
    mutationFn: (agentId: string) => deleteAgent(agentId),
    onSuccess: () => {
      refetch();
      showSuccessToast("Agent deleted successfully");
    },
    onError: (error) => {
      showErrorToast(error as any);
    },
  });

  const handleOtpSuccess = () => {
    if (selectedAgent) {
      deleteAgentMutation.mutate(selectedAgent.id);
      setShowOtpModal(false);
      setSelectedAgent(null);
    }
  };

  // Map API response to table format
  const agents: Agent[] = useMemo(() => {
    if (!Array.isArray(data?.agents)) return [];
    return data.agents.map((agent: AgentApiResponse) => {
      let walletObj: AgentWallet = {};
      if (typeof agent.wallet === "string") {
        try {
          walletObj = JSON.parse(agent.wallet);
        } catch {
          walletObj = {};
        }
      } else if (typeof agent.wallet === "object" && agent.wallet !== null) {
        walletObj = agent.wallet as AgentWallet;
      }
      return {
        id: agent._id,
        name: `${agent.firstName} ${agent.lastName}`,
        email: typeof agent.email === "string" ? agent.email : "",
        location: typeof agent.location === "string" ? agent.location : "",
        status: agent.isBanned ? "disabled" : "enabled",
        agentStatus: agent.agentStatus || "unknown",
        balance: typeof walletObj.balance === "number" ? walletObj.balance : 0,
        phone: typeof agent.phone === "string" ? agent.phone : "",
        branchName: agent.branchName || "",
      };
    });
  }, [data]);

    // Pagination logic - use server-side pagination directly
  const totalPages = data?.totalPages || 1;
  const paginatedAgents = agents; // agents is already paginated from server

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Handlers
  const handleViewProfile = async (agent: Agent) => {
    setSelectedAgent(agent);
    setShowProfile(true);
    setAgentTransactionStats(null);

    try {
      // Fetch transaction stats for this agent
      const stats = await fetchAgentTransactionStats(agent.id);
      setAgentTransactionStats(stats);
    } catch (error) {
      console.error('Failed to fetch agent transaction stats:', error);
      // Continue showing the modal even if stats fail to load
    }
  };

  const handleEnable = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowEnable(true);
  };
  const handleDisable = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowDisable(true);
  };
  const handleDelete = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowOtpModal(true);
  };

  const handleEdit = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowEdit(true);
  };

  const handleEditSuccess = () => {
    setShowEdit(false);
    setSelectedAgent(null);
    refetch();
  };
  const handleCreate = async (
    agent: import("../../components/admin-agent/CreateAgentModal").AgentCreate
  ) => {
    console.log("Create agent:", agent);
    try {
      const agentData = {
        branchName: agent.branchName,
        location: agent.location,
        email: agent.email,
        phone: agent.phone,
      };
      await createAgent(agentData);
      setShowCreate(false);
      refetch();
    } catch (err) {
      console.error("Create agent error:", err);
      // Optionally handle error (e.g., show toast)
    }
  };
  const handleCloseModal = () => {
    setShowProfile(false);
    setShowEnable(false);
    setShowDisable(false);
    setSelectedAgent(null);
    setAgentTransactionStats(null);
  };

  // Page size selector
  const pageSizeSelector = (
    <div className="flex items-center gap-2 my-2 justify-end">
      <label
        htmlFor="page-size"
        className="text-slate-400 text-xs md:text-sm ml-2"
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        className="px-3 py-2 rounded border border-slate-700 bg-slate-800 text-white text-xs md:text-sm ml-2 min-w-[80px]"
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  // Pagination controls
  const pagination = (
    <div className="flex gap-3 justify-center items-center my-5">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-4 py-1 rounded border-none font-semibold text-xs md:text-sm ${
          page === 1
            ? "bg-slate-700 text-white cursor-not-allowed"
            : "bg-blue-600 text-white cursor-pointer"
        }`}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-1 rounded border-none text-xs md:text-sm font-${
            page === i + 1 ? "bold" : "medium"
          } ${
            page === i + 1
              ? "bg-blue-500 text-white"
              : "bg-slate-800 text-slate-400"
          } cursor-pointer mx-1`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className={`px-4 py-1 rounded border-none font-semibold text-xs md:text-sm ${
          page === totalPages
            ? "bg-slate-700 text-white cursor-not-allowed"
            : "bg-blue-600 text-white cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-4 bg-slate-900 min-h-screen box-border">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">Agents</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 w-full">
        <div className="w-full">
          <StatCard
            title="Total Agents"
            value={statsData?.totalAgents?.toString() || "0"}
            change=""
            isPositive={true}
            chartColor="#2563eb"
          />
        </div>
        <div className="w-full">
          <StatCard
            title="Registered"
            value={statsData?.registeredAgents?.toString() || "0"}
            change=""
            isPositive={true}
            chartColor="#10b981"
          />
        </div>
        <div className="w-full">
          <StatCard
            title="Pending Invites"
            value={statsData?.pendingInvitations?.toString() || "0"}
            change=""
            isPositive={true}
            chartColor="#f59e0b"
          />
        </div>
        <div className="w-full">
          <StatCard
            title="Expired Invites"
            value={statsData?.expiredInvitations?.toString() || "0"}
            change=""
            isPositive={false}
            chartColor="#ef4444"
          />
        </div>
      </div>
      <button
        className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold text-sm md:text-base hover:bg-blue-600"
        onClick={() => setShowCreate(true)}
      >
        + Create Agent
      </button>
      {pageSizeSelector}
      <div className="overflow-x-auto w-full sm:w-auto">
        <div className="min-w-[350px] max-w-xs sm:max-w-full">
          <AgentTable
            agents={paginatedAgents}
            onViewProfile={handleViewProfile}
            onEnable={handleEnable}
            onDisable={handleDisable}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
      {pagination}
      {showProfile && selectedAgent && (
        <AgentProfileModal
          agent={selectedAgent}
          transactionStats={agentTransactionStats || undefined}
          onClose={handleCloseModal}
        />
      )}
      {showCreate && (
        <CreateAgentModal
          onCreate={handleCreate}
          onClose={() => setShowCreate(false)}
        />
      )}
      {showEnable && selectedAgent && (
        <EnableAgentModal agent={selectedAgent} onClose={handleCloseModal} />
      )}
      {showDisable && selectedAgent && (
        <DisableAgentModal agent={selectedAgent} onClose={handleCloseModal} />
      )}
      {showEdit && selectedAgent && (
        <EditAgentModal
          agent={selectedAgent}
          onUpdate={handleEditSuccess}
          onClose={() => {
            setShowEdit(false);
            setSelectedAgent(null);
          }}
        />
      )}
      {showOtpModal && selectedAgent && (
        <OTPModal
          isOpen={showOtpModal}
          title="Delete Agent"
          description={`Please verify your identity with OTP before deleting ${selectedAgent.name}. This action cannot be undone.`}
          purpose="delete-agent"
          onSuccess={handleOtpSuccess}
          onClose={() => {
            setShowOtpModal(false);
            setSelectedAgent(null);
          }}
        />
      )}
    </div>
  );
};

export default Agents;
