import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Landing from "./pages/landing/Landing";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Users from "./pages/admin/Users";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Logs from "./pages/admin/Logs";
import Companies from "./pages/admin/Companies";
import Agents from "./pages/admin/Agents";
import Shares from "./pages/admin/Shares";
import Investors from "./pages/admin/Investors";

import AgentDashboard from "./pages/agent/Dashboard";
import Pending from "./pages/agent/Pending";
import AgentLogs from "./pages/agent/Logs";
import Appeal from "./pages/agent/Appeal";
import Reports from "./pages/agent/Reports";


import CompanyDashboard from "./pages/company/Dashboard";
import CompanyShares from "./pages/company/Shares";
import CompanyInvestments from "./pages/company/Investment";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Landing page route */}
          <Route path="/" element={<Landing />} />
          {/* Auth routes */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
          {/* Admin routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="logs" element={<Logs />} />
            <Route path="companies" element={<Companies />} />
            <Route path="agents" element={<Agents />} />
            <Route path="shares" element={<Shares />} />
            <Route path="investors" element={<Investors />} />
          </Route>
          {/* Agent routes */}
          <Route path="/agent/dashboard" element={<AgentDashboard />} />
          <Route path="/agent/pending" element={<Pending />} />
          <Route path="/agent/logs" element={<AgentLogs />} />
          <Route path="/agent/appeal" element={<Appeal />} />
          <Route path="/agent/reports" element={<Reports />} />

          {/* Company routes */}
          <Route path="/company/dashboard" element={<CompanyDashboard />} />
          <Route path="/company/shares" element={<CompanyShares />} />
          <Route path="/company/investments" element={<CompanyInvestments />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
