import React, { useState, useMemo } from "react";
import { AgentApiResponse } from "../../api/agent";

import StatCard from "../../components/admin-dashboard/StatCard";
import AgentTable from "../../components/admin-agent/AgentTable";
import AgentProfileModal from "../../components/admin-agent/AgentProfileModal";
import CreateAgentModal from "../../components/admin-agent/CreateAgentModal";
import { createAgent } from "../../api/agent";
import EnableAgentModal from "../../components/admin-agent/EnableAgentModal";
import DisableAgentModal from "../../components/admin-agent/DisableAgentModal";
import { useQuery } from "@tanstack/react-query";
import { fetchAgents } from "../../api/agent";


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
  balance: number;
  phone: string;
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
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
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
        balance: typeof walletObj.balance === "number" ? walletObj.balance : 0,
        phone: typeof agent.phone === "string" ? agent.phone : "",
      };
    });
  }, [data]);

  // Filtering logic (client-side for now)
  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      const nameMatch = agent.name
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const emailMatch = agent.email
        .toLowerCase()
        .includes(filters.email.toLowerCase());
      const locationMatch = agent.location
        .toLowerCase()
        .includes(filters.location.toLowerCase());
      const statusMatch = filters.status
        ? String(agent.status) === String(filters.status)
        : true;
      return nameMatch && emailMatch && locationMatch && statusMatch;
    });
  }, [agents, filters]);

  // Pagination logic
  const totalPages = data?.totalPages || 1;
  const paginatedAgents = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAgents.slice(start, start + pageSize);
  }, [filteredAgents, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalAgents = data?.total || agents.length;
  const enabledAgents = agents.filter((a) => a.status === "enabled").length;
  const totalMoney = agents.reduce(
    (sum, a) => sum + (typeof a.balance === "number" ? a.balance : 0),
    0
  );

  // Handlers
  const handleViewProfile = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowProfile(true);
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
    // TODO: Implement delete mutation and refetch
    console.log("Delete agent:", agent);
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
      <div className="grid grid-cols-3 gap-3 mb-4 w-full">
        <div className="w-full">
          <StatCard
            title="Total Agents"
            value={totalAgents.toString()}
            change=""
            isPositive={true}
            chartColor="#2563eb"
          />
        </div>
        <div className="w-full">
          <StatCard
            title="Enabled Agents"
            value={enabledAgents.toString()}
            change=""
            isPositive={true}
            chartColor="#1e40af"
          />
        </div>
        <div className="w-full">
          <StatCard
            title="Total Money Held"
            value={`RWF ${totalMoney.toLocaleString()}`}
            change=""
            isPositive={true}
            chartColor="#3b82f6"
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
            onDelete={handleDelete}
          />
        </div>
      </div>
      {pagination}
      {showProfile && selectedAgent && (
        <AgentProfileModal agent={selectedAgent} onClose={handleCloseModal} />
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
    </div>
  );
};

export default Agents;
