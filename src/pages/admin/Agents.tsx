import React, { useState, useMemo } from "react";
import StatCard from "../../components/admin-dashboard/StatCard";
import AgentTable from "../../components/admin-agent/AgentTable";
import AgentFilters from "../../components/admin-agent/AgentFilters";
import AgentProfileModal from "../../components/admin-agent/AgentProfileModal";
import CreateAgentModal from "../../components/admin-agent/CreateAgentModal";
import EnableAgentModal from "../../components/admin-agent/EnableAgentModal";
import DisableAgentModal from "../../components/admin-agent/DisableAgentModal";

const mockAgents = [
  {
    id: "a1",
    name: "Agent One",
    email: "agent1@branch.com",
    location: "Kigali",
    status: "enabled" as const,
    balance: 1200,
  },
  {
    id: "a2",
    name: "Agent Two",
    email: "agent2@branch.com",
    location: "Huye",
    status: "disabled" as const,
    balance: 800,
  },
  {
    id: "a3",
    name: "Agent Three",
    email: "agent3@branch.com",
    location: "Musanze",
    status: "enabled" as const,
    balance: 1500,
  },
  {
    id: "a4",
    name: "Agent Four",
    email: "agent4@branch.com",
    location: "Rubavu",
    status: "enabled" as const,
    balance: 950,
  },
  {
    id: "a5",
    name: "Agent Five",
    email: "agent5@branch.com",
    location: "Rusizi",
    status: "disabled" as const,
    balance: 400,
  },
  {
    id: "a6",
    name: "Agent Six",
    email: "agent6@branch.com",
    location: "Nyagatare",
    status: "enabled" as const,
    balance: 2100,
  },
  {
    id: "a7",
    name: "Agent Seven",
    email: "agent7@branch.com",
    location: "Rwamagana",
    status: "enabled" as const,
    balance: 1750,
  },
  {
    id: "a8",
    name: "Agent Eight",
    email: "agent8@branch.com",
    location: "Muhanga",
    status: "disabled" as const,
    balance: 600,
  },
  {
    id: "a9",
    name: "Agent Nine",
    email: "agent9@branch.com",
    location: "Gicumbi",
    status: "enabled" as const,
    balance: 980,
  },
  {
    id: "a10",
    name: "Agent Ten",
    email: "agent10@branch.com",
    location: "Nyabihu",
    status: "enabled" as const,
    balance: 1300,
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Agents: React.FC = () => {
  const [agents, setAgents] = useState(mockAgents);
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    location: "",
    status: "",
  });
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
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
  const totalPages = Math.ceil(filteredAgents.length / pageSize) || 1;
  const paginatedAgents = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAgents.slice(start, start + pageSize);
  }, [filteredAgents, page, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  // Stat calculations
  const totalAgents = agents.length;
  const enabledAgents = agents.filter((a) => a.status === "enabled").length;
  const totalMoney = agents.reduce(
    (sum, a) => sum + (typeof a.balance === "number" ? a.balance : 0),
    0
  );

  // Handlers
  const handleViewProfile = (agent: any) => {
    setSelectedAgent(agent);
    setShowProfile(true);
  };
  const handleEnable = (agent: any) => {
    setSelectedAgent(agent);
    setShowEnable(true);
  };
  const handleDisable = (agent: any) => {
    setSelectedAgent(agent);
    setShowDisable(true);
  };
  const handleDelete = (agent: any) => {
    setAgents((prev) => prev.filter((a) => a.id !== agent.id));
  };
  const handleCreate = (agent: any) => {
    setAgents((prev) => [...prev, agent]);
    setShowCreate(false);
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
