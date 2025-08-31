import React, { useState, useMemo } from "react";
import { AgentApiResponse } from "../../api/agent";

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
import StatCard from "../../components/admin-dashboard/StatCard";
import AgentTable from "../../components/admin-agent/AgentTable";
import AgentProfileModal from "../../components/admin-agent/AgentProfileModal";
import CreateAgentModal from "../../components/admin-agent/CreateAgentModal";
import { createAgent } from "../../api/agent";
import EnableAgentModal from "../../components/admin-agent/EnableAgentModal";
import DisableAgentModal from "../../components/admin-agent/DisableAgentModal";
import { useQuery } from "@tanstack/react-query";
import { fetchAgents } from "../../api/agent";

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
    <div
      className="admin-page-size-row"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "8px 0 16px 0",
        justifyContent: "flex-end",
      }}
    >
      <label
        className="admin-page-size-label"
        htmlFor="page-size"
        style={{ color: "#94a3b8", fontSize: 15, marginLeft: 8 }}
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          padding: "8px 12px",
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 15,
          marginLeft: 8,
          minWidth: 80,
        }}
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
    <div
      className="admin-pagination"
      style={{
        display: "flex",
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
        margin: "20px 0",
      }}
    >
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === 1 ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: page === i + 1 ? "#3b82f6" : "#23263a",
            color: page === i + 1 ? "#fff" : "#94a3b8",
            fontWeight: page === i + 1 ? 700 : 500,
            cursor: "pointer",
            margin: "0 2px",
          }}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === totalPages ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === totalPages ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      style={{
        padding: 16,
        background: "#181c2f",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        Agents
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <StatCard
          title="Total Agents"
          value={totalAgents.toString()}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Enabled Agents"
          value={enabledAgents.toString()}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Money Held"
          value={`$${totalMoney.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
      </div>
      <button
        style={{
          marginBottom: 20,
          background: "#3b82f6",
          color: "#fff",
          padding: "10px 24px",
          borderRadius: 8,
          border: "none",
          fontWeight: 600,
          fontSize: 16,
          cursor: "pointer",
        }}
        onClick={() => setShowCreate(true)}
      >
        + Create Agent
      </button>
      {pageSizeSelector}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <AgentTable
          agents={paginatedAgents}
          onViewProfile={handleViewProfile}
          onEnable={handleEnable}
          onDisable={handleDisable}
          onDelete={handleDelete}
        />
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
