import React, { useState, useMemo } from "react";
import UserTable from "../../components/admin-users/UserTable";
import UserFilters from "../../components/admin-users/UserFilters";
import UserProfileModal from "../../components/admin-users/UserProfileModal";
import UserVerificationModal from "../../components/admin-common/UserVerificationModal";
import DisableUserModal from "../../components/admin-users/DisableUserModal";
import StatCard from "../../components/admin-dashboard/StatCard";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllUsers,
  deleteUserByAdmin,
  banUser,
  unbanUser,
  getUserStats,
} from "../../api/users";
import type { AdminUser } from "../../types/AdminUser";
import type { FullUser } from "../../types/User";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Users: React.FC = () => {
  // Use React Query for users
  const queryClient = useQueryClient();
  const {
    data: apiData = { data: [], total: 0, page: 1, limit: 10, totalPages: 1 },
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: getAllUsers,
  });

  // Fetch user statistics
  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ["user-stats"],
    queryFn: getUserStats,
  });
  // Map API data to FullUser[]
  const users: FullUser[] = useMemo(() => {
    type ApiUser = {
      _id: string;
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      password: string;
      role: string;
      isVerified: boolean;
      isEmailVerified: boolean;
      isBanned: boolean;
      createdAt: string;
      updatedAt: string;
      profileShareId: string;
      wallet: string;
      emailVerificationToken?: string;
      emailVerificationTokenExpires?: string;
      __v?: number;
    };
    return (apiData.data || []).map((u: ApiUser) => ({
      id: u._id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      phone: u.phone,
      password: u.password,
      role: u.role,
      isVerified: u.isVerified,
      isEmailVerified: u.isEmailVerified,
      isBanned: u.isBanned,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
      profileShareId: u.profileShareId,
      wallet: u.wallet,
      emailVerificationToken: u.emailVerificationToken,
      emailVerificationTokenExpires: u.emailVerificationTokenExpires,
      __v: u.__v,
    }));
  }, [apiData]);
  // Mutations for admin actions
  const deleteUserMutation = useMutation({
    mutationFn: async (user: AdminUser) => {
      await deleteUserByAdmin(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const banUserMutation = useMutation({
    mutationFn: async (user: AdminUser) => {
      await banUser(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const unbanUserMutation = useMutation({
    mutationFn: async (user: AdminUser) => {
      await unbanUser(user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  // Handlers
  const mapFullUserToAdminUser = (user: FullUser): AdminUser => ({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    balance: 0, // This could be populated from wallet data if needed
    status: user.isBanned
      ? "disabled"
      : user.isVerified
      ? "approved"
      : "pending",
    sellRequests: 0, // This could be populated from actual data if needed
    soldShares: 0, // This could be populated from actual data if needed
    phone: user.phone,
  });

  const handleDelete = (user: FullUser) =>
    deleteUserMutation.mutate(mapFullUserToAdminUser(user));
  const handleBan = (user: FullUser) => {
    banUserMutation.mutate(mapFullUserToAdminUser(user));
  };
  const handleUnban = (user: FullUser) =>
    unbanUserMutation.mutate(mapFullUserToAdminUser(user));

  const [filters, setFilters] = useState({ name: "", email: "", status: "" });
  const [selectedUser, setSelectedUser] = useState<FullUser | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [showDisable, setShowDisable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Convert FullUser to the format expected by UserVerificationModal
  const convertToVerificationUser = (user: FullUser) => ({
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    phoneNumber: user.phone,
    verificationStatus: user.isBanned ? "rejected" as const : user.isVerified ? "verified" as const : "pending" as const,
    documents: [],
    createdAt: user.createdAt,
  });

  // User verification handlers
  const handleVerifyUser = (userId: string) => {
    console.log("User verified:", userId);
    queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    queryClient.invalidateQueries({ queryKey: ["user-stats"] });
  };

  const handleRejectUser = (userId: string, reason: string) => {
    console.log("User rejected:", userId, reason);
    queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    queryClient.invalidateQueries({ queryKey: ["user-stats"] });
  };

  // Filtering logic
  const filteredUsers = useMemo(() => {
    return Array.isArray(users)
      ? users.filter((user: FullUser) => {
          const nameMatch = `${user.firstName} ${user.lastName}`
            .toLowerCase()
            .includes(filters.name.toLowerCase());
          const emailMatch = user.email
            .toLowerCase()
            .includes(filters.email.toLowerCase());
          
          // Improved status filtering
          const statusMatch = filters.status
            ? (filters.status === "disabled" && user.isBanned) ||
              (filters.status === "approved" && user.isVerified && !user.isBanned) ||
              (filters.status === "pending" && !user.isVerified && !user.isBanned) ||
              (filters.status === "rejected" && !user.isVerified && user.isBanned)
            : true;
            
          return nameMatch && emailMatch && statusMatch;
        })
      : [];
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

  const handleViewProfile = (user: FullUser) => {
    setSelectedUser(user);
    setShowProfile(true);
  };
  
  const handleApprove = (user: FullUser) => {
    setSelectedUser(user);
    setShowVerification(true);
  };
  
  const handleDisable = (user: FullUser) => {
    setSelectedUser(user);
    setShowDisable(true);
  };
  
  const handleCloseModal = () => {
    setShowProfile(false);
    setShowVerification(false);
    setShowDisable(false);
    setSelectedUser(null);
  };
  
  const handleEnable = (user: FullUser) => {
    handleUnban(user);
  };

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

  // Stat calculations using real data
  const stats = statsData?.data || {};
  const totalMoney = stats.totalMoney || 0;
  const totalShares = stats.totalShares || 0;
  const totalUsers = stats.totalUsers || 0;
  const totalInvestment = stats.totalInvestment || 0;

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>User Management</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 24,
          marginBottom: 32,
        }}
      >
        {statsLoading ? (
          <div style={{ color: "#94a3b8", textAlign: "center", gridColumn: "1 / -1", padding: 32 }}>
            Loading statistics...
          </div>
        ) : (
          <>
            <StatCard
              title="Total Users"
              value={totalUsers.toString()}
              change=""
              isPositive={true}
              chartColor="#3b82f6"
            />
            <StatCard
              title="Verified Users"
              value={(stats.verifiedUsers || 0).toString()}
              change=""
              isPositive={true}
              chartColor="#10b981"
            />
            <StatCard
              title="Pending Verification"
              value={(stats.pendingUsers || 0).toString()}
              change=""
              isPositive={true}
              chartColor="#f59e0b"
            />
            <StatCard
              title="Total Money Held"
              value={`$${totalMoney.toLocaleString()}`}
              change=""
              isPositive={true}
              chartColor="#2563eb"
            />
            <StatCard
              title="Total Investment"
              value={`$${totalInvestment.toLocaleString()}`}
              change=""
              isPositive={true}
              chartColor="#f59e42"
            />
            <StatCard
              title="Total Shares Bought"
              value={totalShares.toLocaleString()}
              change=""
              isPositive={true}
              chartColor="#1e40af"
            />
          </>
        )}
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
          />
        )}
      </div>
      {pagination}
      {showProfile && selectedUser && (
        <UserProfileModal user={selectedUser} onClose={handleCloseModal} />
      )}
      {showVerification && selectedUser && (
        <UserVerificationModal 
          user={convertToVerificationUser(selectedUser)} 
          onVerify={handleVerifyUser}
          onReject={handleRejectUser}
          onClose={handleCloseModal} 
        />
      )}
      {showDisable && selectedUser && (
        <DisableUserModal user={selectedUser} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Users;
