import React from "react";
import { ChevronDown, UserCircle } from "lucide-react";
import UserProfileModal from "./UserProfileModal";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser, User } from "../../api/auth";
import NovuInbox from "../common/NovuInbox";

const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [showProfileModal, setShowProfileModal] = React.useState(false);
  // Fetch current user info from backend
  const {
    data: user,
    isLoading: userLoading,
    isError: userError,
  } = useQuery<User, Error>({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes - cache data for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    refetchOnMount: false, // Don't refetch on component mount if data exists
  });

  return (
    <header className="bg-slate-900 border-b border-slate-800 px-3 sm:px-8 h-16 sm:h-20 flex items-center w-full">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <h1 className="text-base sm:text-xl font-medium text-slate-200 m-0">
            {userLoading
              ? "Loading..."
              : userError
              ? "Failed to load user"
              : user
              ? `Hello, ${user.firstName ?? user.name ?? user.email}`
              : "Hello"}
          </h1>
        </div>
        <div className="flex items-center gap-3 sm:gap-5 relative">
          <NovuInbox />
          {/* User Profile */}
          <div
            className={`flex items-center gap-2 sm:gap-3 cursor-pointer rounded-lg px-2 py-1 transition ${
              hovered === "profile" ? "bg-slate-800" : ""
            }`}
            onMouseOver={() => setHovered("profile")}
            onMouseOut={() => setHovered(null)}
            onClick={() => setShowProfileModal(true)}
            tabIndex={0}
            aria-label="Open profile menu"
            role="button"
          >
            <div className="w-9 h-9 bg-emerald-500 rounded-full flex items-center justify-center">
              <UserCircle size={22} color="#fff" />
            </div>
            <span className="text-sm sm:text-base text-slate-200">
              {userLoading
                ? ""
                : userError
                ? ""
                : user
                ? user.firstName ?? user.name ?? user.email
                : ""}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          {showProfileModal && user && (
            <UserProfileModal
              user={{
                id: user.id,
                firstName: user.firstName ?? user.name ?? "",
                lastName: user.lastName ?? "",
                email: user.email,
                phone: user.phone ?? "",
                balance: user.balance ?? 0,
                status: "approved",
              }}
              onClose={() => setShowProfileModal(false)}
              open={showProfileModal}
              minimal={true}
            />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
