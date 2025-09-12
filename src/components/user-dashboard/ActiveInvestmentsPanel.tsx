import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getActiveInvestments,
  ActiveInvestmentsResponse,
} from "../../api/wallet";

const ActiveInvestmentsPanel: React.FC = () => {
  const { data, isLoading, isError } = useQuery<ActiveInvestmentsResponse>(
    ["activeInvestments"],

    getActiveInvestments
  );
  const investments = data?.success ? data.data : [];
  return (
    <div className="bg-slate-800 rounded-xl p-4 md:p-6 mb-4 md:mb-6 border border-slate-700 w-full max-w-full">
      <h3 className="text-white text-lg md:text-xl font-semibold mb-3 flex items-center">
        Active Investments
        <span className="inline-block px-2 py-1 rounded bg-blue-800 text-white text-xs md:text-sm font-semibold ml-2">
          {isLoading ? "–" : investments.length}
        </span>
      </h3>
      <div className="w-full overflow-x-auto">
        <table className="min-w-[320px] w-full text-slate-300 border-collapse text-xs md:text-sm">
          <thead>
            <tr className="text-slate-400 font-medium text-xs md:text-sm">
              <th className="text-left px-2 py-2">Company</th>
              <th className="text-right px-2 py-2">Shares</th>
              <th className="text-right px-2 py-2">Price/Share</th>
              <th className="text-center px-2 py-2">Next Payout</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={4} className="px-2 py-2 text-center">
                  Loading active investments...
                </td>
              </tr>
            )}
            {isError && (
              <tr>
                <td colSpan={4} className="px-2 py-2 text-center text-red-400">
                  Failed to load active investments.
                </td>
              </tr>
            )}
            {!isLoading && !isError && investments.length === 0 && (
              <tr>
                <td colSpan={4} className="px-2 py-2 text-center">
                  No active investments.
                </td>
              </tr>
            )}
            {!isLoading &&
              !isError &&
              investments.map((inv, i) => (
                <tr key={i} className="border-t border-slate-700">
                  <td className="px-2 py-2">{inv.company}</td>
                  <td className="px-2 py-2 text-right">{inv.shares}</td>
                  <td className="px-2 py-2 text-right">
                    {inv.price.toLocaleString()} RWF
                  </td>
                  <td className="px-2 py-2 text-center">{inv.nextPayout}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActiveInvestmentsPanel;
