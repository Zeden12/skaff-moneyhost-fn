import React from "react";
import { ChevronDown, UserCircle } from "lucide-react";
import NovuInbox from "../common/NovuInbox";
import CompanyProfileModal from "./CompanyProfileModal";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../api/auth";

const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);

  // Fetch current company info from backend
  const {
    data: company,
    isLoading: companyLoading,
    isError: companyError,
  } = useQuery<any, Error>({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUser(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
  const [showProfileModal, setShowProfileModal] = React.useState(false);

  return (
    <header
      style={{
        background: "#181c2f",
        borderBottom: "1.5px solid #23263a",
        padding: "0 24px",
        height: 72,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        width: "100%",
        minWidth: 0,
        overflowX: "hidden",
        zIndex: 2100, // <-- ensure header is above sidebar/content
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          minWidth: 0,
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "#d1d5db",
              margin: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: 220,
            }}
          >
            {companyLoading
              ? "Loading..."
              : companyError
              ? "Failed to load company"
              : company
              ? `Hello, ${company.name ?? "Company"}`
              : "Hello"}
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            position: "relative",
            minWidth: 0,
          }}
        >
          {/* Notifications */}
          <NovuInbox />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              borderRadius: 10,
              padding: "4px 10px 4px 8px",
              transition: "background 0.2s",
              background: hovered === "profile" ? "#23263a" : "none",
              position: "relative",
              minWidth: 0,
            }}
            onMouseOver={() => setHovered("profile")}
            onMouseOut={() => setHovered(null)}
            onClick={() => setShowProfileModal(true)}
            tabIndex={0}
            aria-label="Open profile menu"
            role="button"
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: "#22d3ee",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UserCircle size={22} color="#fff" />
            </div>
            <span
              style={{
                fontSize: 15,
                color: "#d1d5db",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 120,
              }}
            >
              {companyLoading
                ? ""
                : companyError
                ? ""
                : company
                ? company.name || "Company"
                : ""}
            </span>
            <ChevronDown style={{ width: 18, height: 18, color: "#94a3b8" }} />
          </div>
          {showProfileModal && company && (
            <CompanyProfileModal
              company={company}
              onClose={() => setShowProfileModal(false)}
              open={showProfileModal}
            />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
