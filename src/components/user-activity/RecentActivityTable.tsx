import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  ArrowDownLeft,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { getRecentActivity } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

interface Activity {
  type: string;
  description: string;
  amount: string;
  date: string;
}

const RecentActivityTable: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const { data: activityData, isLoading } = useQuery({
    queryKey: ["recentActivity"],
    queryFn: getRecentActivity,
  });

  // Add CSS for custom scrollbar
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .custom-scrollbar {
        scrollbar-width: thin;
        scrollbar-color: #4b5563 #1f2937;
      }
      
      .custom-scrollbar::-webkit-scrollbar {
        height: ${isMobile ? '6px' : '8px'};
      }
      
      .custom-scrollbar::-webkit-scrollbar-track {
        background: #1f2937;
        border-radius: 4px;
      }
      
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #4b5563;
        border-radius: 4px;
      }
      
      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: #6b7280;
      }

      .custom-scrollbar::-webkit-scrollbar-corner {
        background: #1f2937;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, [isMobile]);
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Update activities when data arrives
  useEffect(() => {
    if (activityData?.success && activityData.data?.length > 0) {
      setActivities(activityData.data);
    } else if (activityData?.success) {
      // API returned successfully but no data
      setActivities([]);
    }
  }, [activityData]);

  const typeIcon = (type: string) => {
    const iconSize = isMobile ? 12 : 14;
    const iconStyle = { marginRight: isMobile ? 2 : 3 };

    switch (type) {
      case "Invest":
        return (
          <TrendingUp size={iconSize} color="#2563eb" style={iconStyle} />
        );
      case "Interest":
        return <Star size={iconSize} color="#f59e0b" style={iconStyle} />;
      case "Withdraw":
        return (
          <ArrowDownLeft size={iconSize} color="#ef4444" style={iconStyle} />
        );
      case "Transfer":
        return (
          <ArrowUpRight size={iconSize} color="#10b981" style={iconStyle} />
        );
      default:
        return (
          <DollarSign size={iconSize} color="#94a3b8" style={iconStyle} />
        );
    }
  };

  // Responsive styles
  const styles = {
    container: {
      background: "#23263a",
      borderRadius: isMobile ? 6 : 8,
      padding: isMobile ? 8 : 12,
      marginBottom: isMobile ? 6 : 10,
      marginTop: isMobile ? 6 : 10,
      border: "1px solid #334155",
      width: "100%",
      maxWidth: "100%",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: isMobile ? 6 : 8,
    },
    title: {
      color: "#fff",
      fontSize: isMobile ? 12 : 14,
      fontWeight: 600,
      margin: 0,
    },
    badge: {
      display: "inline-block",
      padding: isMobile ? "1px 4px" : "2px 6px",
      borderRadius: 4,
      fontSize: isMobile ? 8 : 10,
      fontWeight: 600,
      background: "#1e40af",
      color: "#fff",
      marginLeft: 4,
    },
    scrollContainer: {
      width: "100%",
      overflowX: "auto" as const,
      overflowY: "hidden" as const,
      WebkitOverflowScrolling: "touch" as const,
      scrollbarWidth: "thin" as const,
      scrollbarColor: "#4b5563 #1f2937",
      border: "1px solid #334155",
      borderRadius: 4,
    },
    table: {
      minWidth: isMobile ? 600 : 800,
      width: "max-content",
      color: "#d1d5db",
      borderCollapse: "collapse" as const,
      fontSize: isMobile ? 10 : 12,
      tableLayout: "fixed" as const,
    },
    thead: {
      color: "#94a3b8",
      fontWeight: 500,
      fontSize: isMobile ? 9 : 11,
    },
    th: {
      textAlign: "left" as const,
      padding: isMobile ? "6px 8px" : "8px 12px",
      borderBottom: "1px solid #334155",
      whiteSpace: "nowrap" as const,
    },
    td: {
      padding: isMobile ? "6px 8px" : "8px 12px",
      borderTop: "1px solid #334155",
      verticalAlign: "middle" as const,
    },
    typeColumn: {
      width: isMobile ? 90 : 120,
      minWidth: isMobile ? 90 : 120,
    },
    typeCell: {
      display: "flex",
      alignItems: "center",
      gap: isMobile ? 2 : 4,
    },
    typeBadge: {
      display: "inline-block",
      padding: isMobile ? "1px 3px" : "2px 5px",
      borderRadius: 3,
      fontSize: isMobile ? 8 : 9,
      fontWeight: 500,
      background: "#23263a",
      color: "#60a5fa",
      border: "1px solid #334155",
      whiteSpace: "nowrap" as const,
    },
    descriptionColumn: {
      width: isMobile ? 140 : 200,
      minWidth: isMobile ? 140 : 200,
    },
    descriptionCell: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap" as const,
    },
    amountColumn: {
      width: isMobile ? 100 : 120,
      minWidth: isMobile ? 100 : 120,
    },
    amountCell: {
      fontWeight: 500,
      whiteSpace: "nowrap" as const,
      textAlign: "right" as const,
    },
    dateColumn: {
      width: isMobile ? 80 : 100,
      minWidth: isMobile ? 80 : 100,
    },
    dateCell: {
      whiteSpace: "nowrap" as const,
      fontSize: isMobile ? 9 : 11,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>
          Recent Activity
          {!isLoading && (
            <span style={styles.badge}>
              {activities.length}
            </span>
          )}
        </h3>
      </div>
      
      <div 
        style={styles.scrollContainer}
        className="custom-scrollbar"
      >
        <table style={styles.table}>
          <colgroup>
            <col style={styles.typeColumn} />
            <col style={styles.descriptionColumn} />
            <col style={styles.amountColumn} />
            <col style={styles.dateColumn} />
          </colgroup>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={4} style={{ 
                  ...styles.td, 
                  textAlign: 'center', 
                  padding: isMobile ? '20px 8px' : '30px 12px',
                  color: '#94a3b8'
                }}>
                  Loading recent activities...
                </td>
              </tr>
            ) : activities.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ 
                  ...styles.td, 
                  textAlign: 'center', 
                  padding: isMobile ? '20px 8px' : '30px 12px',
                  color: '#94a3b8'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <DollarSign size={isMobile ? 24 : 32} color="#64748b" />
                    <span>No recent activities yet</span>
                    <span style={{ fontSize: isMobile ? 8 : 10, color: '#64748b' }}>
                      Your transactions will appear here
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              activities.map((activity, index) => (
                <tr key={index}>
                  <td style={{ ...styles.td, ...styles.typeCell }}>
                    {typeIcon(activity.type)}
                    <span style={styles.typeBadge}>
                      {activity.type}
                    </span>
                  </td>
                  <td 
                    style={{ ...styles.td, ...styles.descriptionCell }}
                    title={activity.description}
                  >
                    {activity.description}
                  </td>
                  <td style={{ ...styles.td, ...styles.amountCell }}>
                    {activity.amount}
                  </td>
                  <td style={{ ...styles.td, ...styles.dateCell }}>
                    {activity.date}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivityTable;