import React, { useState, useMemo } from "react";
import UserTable from "../../components/admin-users/UserTable";
import UserFilters from "../../components/admin-users/UserFilters";
import UserProfileModal from "../../components/admin-users/UserProfileModal";
import ApproveUserModal from "../../components/admin-users/ApproveUserModal";
import DisableUserModal from "../../components/admin-users/DisableUserModal";
import StatCard from "../../components/admin-dashboard/StatCard";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllUsers,
  deleteUserByAdmin,
  banUser,
  unbanUser,
  getAllAgents,
  getAllBannedUsers,
} from "../../api/users";
const API_URL = import.meta.env.VITE_API_URL;
// ...existing code...

// Mock user data (replace with API integration later)
// ...existing code...

// Add mock investments for demo
const mockInvestments = [
  { userId: "1", amount: 1000 },
  { userId: "2", amount: 2000 },
  { userId: "3", amount: 0 },
  { userId: "4", amount: 1500 },
  { userId: "5", amount: 500 },
  { userId: "6", amount: 1200 },
  { userId: "7", amount: 0 },
  { userId: "8", amount: 800 },
  { userId: "9", amount: 0 },
  { userId: "10", amount: 3000 },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Users: React.FC = () => {
  // Use React Query for users
  const queryClient = useQueryClient();
  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: getAllUsers,
  });
  // Mutations for admin actions
  const deleteUserMutation = useMutation({
    mutationFn: async (user: any) => {
      await deleteUserByAdmin(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const banUserMutation = useMutation({
    mutationFn: async (user: any) => {
      await banUser(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const unbanUserMutation = useMutation({
    mutationFn: async (user: any) => {
      await unbanUser(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  // Handlers
  const handleDelete = (user: any) => deleteUserMutation.mutate(user);
  const handleBan = (user: any) => banUserMutation.mutate(user);
  const handleUnban = (user: any) => unbanUserMutation.mutate(user);

  // For endpoints not provided, keep mock data
  // ...existing code for mockInvestments, filters, etc...
  const [filters, setFilters] = useState({ name: "", email: "", status: "" });
  const [selectedUser, setSelectedUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showApprove, setShowApprove] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering logic
  const filteredUsers = useMemo(() => {
    // Map API response to UserTable format
    const mappedUsers = Array.isArray(users)
      ? users.map((u: any) => ({
          id: u._id,
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email,
          balance: u.balance || 0,
          status: u.isBanned
            ? "disabled"
            : u.isVerified
            ? "approved"
            : "pending",
          sellRequests: u.sellRequests,
          soldShares: u.soldShares,
          phone: u.phone,
        }))
      : [];
    return mappedUsers.filter((user: any) => {
      const nameMatch = `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const emailMatch = user.email
        .toLowerCase()
        .includes(filters.email.toLowerCase());
      const statusMatch = filters.status
        ? String(user.status) === String(filters.status)
        : true;
      return nameMatch && emailMatch && statusMatch;
    });
  }, [users, filters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / pageSize) || 1;
  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, page, pageSize]);

  // Reset to first page if filter or pageSize changes
  React.useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  const handleViewProfile = (user: any) => {
    setSelectedUser(user);
    setShowProfile(true);
  };
  const handleApprove = (user: any) => {
    setSelectedUser(user);
    setShowApprove(true);
  };
  const handleDisable = (user: any) => {
    setSelectedUser(user);
    setShowDisable(true);
  };
  const handleCloseModal = () => {
    setShowProfile(false);
    setShowApprove(false);
    setShowDisable(false);
    setSelectedUser(null);
  };
  const handleEnable = (user: any) => {
    // You can call unban API here if needed
    handleUnban(user);
  };
  // const handleDelete = (user: any) => {
  // handleDelete(user);
  // };

  // Responsive styles
  const containerStyle: React.CSSProperties = {
    padding: 16,
    background: "#181c2f",
    minHeight: "100vh",
    boxSizing: "border-box",
  };
  const headerStyle: React.CSSProperties = {
    color: "#fff",
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 24,
  };
  const filterWrapperStyle: React.CSSProperties = {
    display: "flex",
    gap: 16,
    marginBottom: 8,
    flexWrap: "wrap",
    flexDirection: "row",
    alignItems: "flex-end",
  };
  const pageSizeSelectStyle: React.CSSProperties = {
    padding: "8px 12px",
    borderRadius: 6,
    border: "1px solid #334155",
    background: "#23263a",
    color: "#fff",
    fontSize: 15,
    marginLeft: 8,
    minWidth: 80,
  };
  // Stack filters vertically on small screens
  const mediaQuery = `@media (max-width: 600px)`;
  const styleSheet = document.createElement("style");
  styleSheet.innerHTML = `
    ${mediaQuery} {
      .admin-user-filters {
        flex-direction: column !important;
        gap: 8px !important;
        align-items: stretch !important;
      }
      .admin-user-table-scroll {
        overflow-x: auto !important;
      }
      .admin-pagination {
        flex-direction: column !important;
        gap: 8px !important;
        align-items: stretch !important;
      }
      .admin-pagination button {
        width: 100% !important;
      }
      .admin-page-size-row {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
      }
      .admin-page-size-label {
        margin-left: 0 !important;
      }
    }
  `;
  document.head.appendChild(styleSheet);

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
        style={pageSizeSelectStyle}
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  // Stat calculations
  const totalMoney = users.reduce(
    (sum, u) => sum + (typeof u.balance === "number" ? u.balance : 0),
    0
  );
  // For demo, mock total shares as sum of (balance / 10)
  const totalShares = users.reduce(
    (sum, u) =>
      sum + Math.floor((typeof u.balance === "number" ? u.balance : 0) / 10),
    0
  );
  // Placeholder for third stat
  const thirdStat = users.length;
  // Total investment (sum of all investments)
  const totalInvestment = mockInvestments.reduce(
    (sum, inv) => sum + inv.amount,
    0
  );

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>User Management</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <StatCard
          title="Total Money Held"
          value={`$${totalMoney.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#2563eb"
        />
        <StatCard
          title="Total Shares Bought"
          value={totalShares.toLocaleString()}
          change=""
          isPositive={true}
          chartColor="#1e40af"
        />
        <StatCard
          title="Total Users"
          value={thirdStat.toString()}
          change=""
          isPositive={true}
          chartColor="#3b82f6"
        />
        <StatCard
          title="Total Investment"
          value={`$${totalInvestment.toLocaleString()}`}
          change=""
          isPositive={true}
          chartColor="#f59e42"
        />
      </div>
      <div className="admin-user-filters" style={filterWrapperStyle}>
        <UserFilters onFilter={setFilters} />
      </div>
      {pageSizeSelector}
      <div
        className="admin-user-table-scroll"
        style={{ width: "100%", overflowX: "auto" }}
      >
        {isLoading ? (
          <div
            style={{
              color: "#94a3b8",
              textAlign: "center",
              padding: 32,
              fontSize: 18,
            }}
          >
            Loading users...
          </div>
        ) : isError ? (
          <div
            style={{
              color: "#ef4444",
              textAlign: "center",
              padding: 32,
              fontSize: 18,
            }}
          >
            Failed to load users.
          </div>
        ) : paginatedUsers.length === 0 ? (
          <div
            style={{
              color: "#94a3b8",
              textAlign: "center",
              padding: 32,
              fontSize: 18,
            }}
          >
            No users found.
          </div>
        ) : (
          <UserTable
            users={paginatedUsers}
            onViewProfile={handleViewProfile}
            onApprove={handleApprove}
            onDisable={handleDisable}
            onEnable={handleEnable}
            onDelete={handleDelete}
            onBan={handleBan}
            onUnban={handleUnban}
          />
        )}
      </div>
      {pagination}
      {showProfile && selectedUser && (
        <UserProfileModal user={selectedUser} onClose={handleCloseModal} />
      )}
      {showApprove && selectedUser && (
        <ApproveUserModal user={selectedUser} onClose={handleCloseModal} />
      )}
      {showDisable && selectedUser && (
        <DisableUserModal user={selectedUser} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Users;
