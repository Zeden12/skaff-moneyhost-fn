import React from "react";

type LogRow = {
  id: string;
  actionType: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  target: string;
  targetRole: string;
  message: string;
};

type Props = {
  data: LogRow[];
  onViewDetails?: (log: LogRow) => void;
};

const LogTable: React.FC<Props> = ({ data, onViewDetails }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getActionTypeColor = (actionType: string) => {
    switch (actionType) {
      case "Withdrawal Served":
        return "#10b981";
      case "Deposit":
        return "#3b82f6";
      case "Profile Updated":
        return "#f59e0b";
      default:
        return "#94a3b8";
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[900px] border-collapse bg-[#1e293b] rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-[#23263a]">
            <th className="text-left px-4 py-4 text-white font-semibold text-sm min-w-[140px]">
              Action
            </th>
            <th className="text-left px-4 py-4 text-white font-semibold text-sm min-w-[160px]">
              Timestamp
            </th>
            <th className="text-left px-4 py-4 text-white font-semibold text-sm min-w-[180px]">
              Performed By
            </th>
            <th className="text-left px-4 py-4 text-white font-semibold text-sm min-w-[180px]">
              Target
            </th>
            <th className="text-center px-4 py-4 text-white font-semibold text-sm min-w-[120px]">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="text-center py-10 text-slate-400 text-base"
              >
                No logs found.
              </td>
            </tr>
          ) : (
            data.map((log) => (
              <tr
                key={log.id}
                className="border-t border-slate-700 hover:bg-[#23263a] transition-colors"
              >
                <td className="px-4 py-4 align-top">
                  <div className="flex flex-col gap-1">
                    <span
                      style={{ color: getActionTypeColor(log.actionType) }}
                      className="font-semibold text-sm"
                    >
                      {log.actionType}
                    </span>
                    <span className="text-slate-400 text-xs leading-snug">
                      {log.message}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 align-top text-slate-300 text-sm">
                  {formatDate(log.timestamp)}
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white text-sm">
                      {log.performedBy}
                    </span>
                    <span className="text-blue-400 text-xs font-medium">
                      {log.performedByRole}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white text-sm">{log.target}</span>
                    <span className="text-purple-300 text-xs font-medium">
                      {log.targetRole}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 align-top text-center">
                  {onViewDetails && (
                    <button
                      onClick={() => onViewDetails(log)}
                      className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-xs font-semibold transition-colors"
                    >
                      View Details
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LogTable;
