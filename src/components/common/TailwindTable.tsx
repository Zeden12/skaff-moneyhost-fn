import React from "react";

interface TableColumn<T> {
  key: keyof T;
  label: string;
  align?: "left" | "right" | "center";
  render?: (value: React.ReactNode, row: T) => React.ReactNode;
}

interface TableAction<T> {
  label: string | ((row: T) => string);
  onClick: (row: T) => void;
  icon?: React.ReactNode;
  className?: string;
}

interface TailwindTableProps<T> {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  actions?: ((row: T) => TableAction<T>[]) | TableAction<T>[];
  emptyMessage?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  compact?: boolean;
}

function TailwindTable<T extends object>({
  title,
  columns,
  data,
  actions = [],
  emptyMessage = "No data available",
  showSearch = false,
  searchPlaceholder = "Search...",
  compact = false,
}: TailwindTableProps<T>) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredData = React.useMemo(() => {
    if (!searchTerm) return data;
    return data.filter((row: T) =>
      columns.some((col: TableColumn<T>) => {
        const value = row[col.key];
        return value
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      })
    );
  }, [data, searchTerm, columns]);

  return (
    <div className="w-full bg-slate-800 rounded-xl p-3 sm:p-5 border border-slate-700">
      {title && (
        <h3 className="text-white text-base sm:text-lg font-semibold mb-2 sm:mb-4">
          {title}
        </h3>
      )}
      {showSearch && (
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={searchPlaceholder}
          className="mb-3 w-full max-w-xs px-3 py-2 rounded bg-slate-900 text-white border border-slate-700 text-xs sm:text-sm"
        />
      )}
      <div className="w-full overflow-x-auto">
        <table
          className={`min-w-[700px] sm:min-w-[200px] md:min-w-[600px] w-full text-slate-300 border-collapse ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          <thead>
            <tr className="text-slate-400 font-medium">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={`px-2 py-2 text-${col.align || "left"}`}
                >
                  {col.label}
                </th>
              ))}
              {actions && typeof actions === "function" && (
                <th className="px-2 py-2 text-left"></th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-2 py-2 text-center text-slate-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
            {filteredData.map((row, idx) => (
              <tr key={idx} className="border-t border-slate-700">
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-2 py-2">
                    {col.render
                      ? col.render(row[col.key] as React.ReactNode, row)
                      : (row[col.key] as React.ReactNode)}
                  </td>
                ))}
                {actions && typeof actions === "function" && (
                  <td className="px-2 py-2">
                    <div className="flex gap-2 sm:gap-3">
                      {actions(row).map((action, i) => {
                        const label =
                          typeof action.label === "function"
                            ? action.label(row)
                            : action.label;
                        const bg =
                          label === "Invest"
                            ? "bg-emerald-500 hover:bg-emerald-700"
                            : "bg-blue-600 hover:bg-blue-800";
                        return (
                          <button
                            key={i}
                            className={`${bg} text-white rounded px-2 py-1 sm:px-4 sm:py-2 font-bold text-xs sm:text-sm transition`}
                            onClick={() => action.onClick(row)}
                          >
                            {action.icon} {label}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TailwindTable;
