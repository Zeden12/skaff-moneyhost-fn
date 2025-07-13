import React from "react";
import AgentLayout from "../../layouts/AgentLayout";
import AgentDashboard from "../../components/agent-dashboard/AgentDashboard";

const Dashboard: React.FC = () => (
  <AgentLayout>
    <AgentDashboard />
  </AgentLayout>
);

export default Dashboard;
