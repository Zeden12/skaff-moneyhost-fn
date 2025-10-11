import React from "react";

// Accepts shares with plan property (duration, rate), not interest

import { MyShare } from "../../types/MyShare";

const MySharesTable: React.FC<{
  shares: MyShare[];
  onSell?: (share: MyShare) => void;
  onView?: (share: MyShare) => void;
}> = ({ shares = [], onView }) => {
  return (
    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900 bg-slate-800 rounded-lg p-3 sm:p-5 border border-slate-700">
      <h3 className="text-white text-base sm:text-lg font-semibold mb-2 sm:mb-4">
        My Shares
      </h3>
      <table className="min-w-[320px] w-full text-slate-300 border-collapse text-xs sm:text-sm">
        <thead>
          <tr className="text-slate-400 font-medium text-xs sm:text-sm">
            <th className="text-left px-2 py-2">Company</th>
            <th className="text-left px-2 py-2">Shares Owned</th>
            <th className="text-left px-2 py-2">Invested Amount</th>
            <th className="text-left px-2 py-2">Plan</th>
            <th className="text-left px-2 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {(typeof shares !== "undefined" ? shares : []).map((share) => (
            <tr key={share.id} className="border-t border-slate-700">
              <td className="px-2 py-2">{share.company}</td>
              <td className="px-2 py-2">{share.owned}</td>
              <td className="px-2 py-2">
                {share.invested.toLocaleString()} RWF
              </td>
              <td className="px-2 py-2">
                {share.plan.duration} @ {share.plan.rate}%
              </td>
              <td className="px-2 py-2">
                <div className="flex gap-2 sm:gap-3">
                  {/* <button
                    className="bg-blue-600 text-white rounded px-2 py-1 sm:px-4 sm:py-2 font-bold text-xs sm:text-sm hover:bg-blue-800 transition"
                    onClick={() => onSell && onSell(share)}
                  >
                    Sell
                  </button> */}
                  <button
                    className="bg-slate-800 text-blue-400 border border-blue-400 rounded px-2 py-1 sm:px-4 sm:py-2 font-bold text-xs sm:text-sm hover:bg-blue-600 hover:text-white transition"
                    onClick={() => onView && onView(share)}
                  >
                    View
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MySharesTable;
