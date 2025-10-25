// import React from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleRoute from "./components/auth/RoleRoute";
import AuthRedirect from "./components/auth/AuthRedirect";
import AdminLayout from "./layouts/AdminLayout";
import AgentLayout from "./layouts/AgentLayout";
import Dashboard from "./pages/admin/Dashboard";
import RegisterAgent from "./pages/register-agent";
import Landing from "./pages/landing/Landing";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Users from "./pages/admin/Users";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import EmailVerification from "./components/EmailVerification";
import SupportPage from "./pages/SupportPage";
import Contact from "./pages/Contact";
import Logs from "./pages/admin/Logs";
import Companies from "./pages/admin/Companies";
import Agents from "./pages/admin/Agents";
import Shares from "./pages/admin/Shares";
import Investors from "./pages/admin/Investors";
import AdminAppeal from "./pages/admin/Appeal";
import AdminWallet from "./pages/admin/Wallet";
import InvestmentManagement from "./pages/admin/InvestmentManagement";

import AgentDashboard from "./pages/agent/Dashboard";
import Pending from "./pages/agent/Pending";
import AgentLogs from "./pages/agent/Logs";
import Appeal from "./pages/agent/Appeal";
import Reports from "./pages/agent/Reports";

import CompanyDashboard from "./pages/company/Dashboard";
import CompanyShares from "./pages/company/Shares";
import CompanyInvestments from "./pages/company/Investment";
import CompanyWallet from "./pages/company/Wallet";
import CompanySavings from "./pages/company/Savings";
import InterestPayout from "./pages/company/InterestPayout";
import CompanyLogs from "./pages/company/Logs";
import CompanyReports from "./pages/company/Reports";

import UserLayout from "./layouts/UserLayout";
import CompanyLayout from "./layouts/CompanyLayout";
import UserDashboard from "./pages/user/Dashboard";
import UserShares from "./pages/user/Shares";
import UserWallet from "./pages/user/Wallet";
import UserDeposit from "./pages/user/Deposit";
import UserWithdrawals from "./pages/user/Withdrawals";
import Transfer from "./pages/user/Transfer";
import UserAppeal from "./pages/user/Appeal";
import VipRoom from "./pages/user/VipRoom";
import InvestmentOpportunities from "./pages/user/InvestmentOpportunities";

// import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Toaster position="top-right" />
          <Routes>
            <Route path="/register-agent" element={<RegisterAgent />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/" element={<AuthRedirect />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />
            <Route
              path="/auth/reset-password/:token"
              element={<ResetPassword />}
            />
            <Route
              path="/auth/verify-email/:token"
              element={<EmailVerification />}
            />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/contact" element={<Contact />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <RoleRoute allowedRoles="admin">
                    <AdminLayout />
                  </RoleRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="logs" element={<Logs />} />
              <Route path="companies" element={<Companies />} />
              <Route path="agents" element={<Agents />} />
              <Route path="shares" element={<Shares />} />
              <Route path="investors" element={<Investors />} />
              <Route
                path="investment-management"
                element={<InvestmentManagement />}
              />
              <Route path="wallet" element={<AdminWallet />} />
              <Route path="appeal" element={<AdminAppeal />} />
            </Route>

            <Route
              path="/agent"
              element={
                <ProtectedRoute>
                  <RoleRoute allowedRoles="agent">
                    <AgentLayout />
                  </RoleRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<AgentDashboard />} />
              <Route path="dashboard" element={<AgentDashboard />} />
              <Route path="pending" element={<Pending />} />
              <Route path="logs" element={<AgentLogs />} />
              <Route path="appeal" element={<Appeal />} />
              <Route path="reports" element={<Reports />} />
            </Route>

            <Route
              path="/company"
              element={
                <ProtectedRoute>
                  <RoleRoute allowedRoles="company">
                    <CompanyLayout />
                  </RoleRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<CompanyDashboard />} />
              <Route path="dashboard" element={<CompanyDashboard />} />
              <Route path="shares" element={<CompanyShares />} />
              <Route path="investments" element={<CompanyInvestments />} />
              <Route path="wallet" element={<CompanyWallet />} />
              <Route path="savings" element={<CompanySavings />} />
              <Route path="interest-payouts" element={<InterestPayout />} />
              <Route path="logs" element={<CompanyLogs />} />
              <Route path="reports" element={<CompanyReports />} />
            </Route>

            <Route
              path="/user"
              element={
                <ProtectedRoute>
                  <RoleRoute allowedRoles="user">
                    <UserLayout />
                  </RoleRoute>
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<UserDashboard />} />
              <Route path="investments" element={<InvestmentOpportunities />} />
              <Route path="shares" element={<UserShares />} />
              <Route path="wallet" element={<UserWallet />} />
              <Route path="deposit" element={<UserDeposit />} />
              <Route path="withdrawals" element={<UserWithdrawals />} />
              <Route path="transfer" element={<Transfer />} />
              <Route path="appeal" element={<UserAppeal />} />
              <Route path="vip-room" element={<VipRoom />} />
              <Route index element={<UserDashboard />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
