import React from "react";
import { useResponsive } from "../../hooks/useResponsive";
import { TableColumn, TableAction } from "../../types/Table";

const ReusableTable = <T extends object>({
  title,
  columns,
  data,
  actions = [],
  emptyMessage = "No data available",
  showSearch = false,
  searchPlaceholder = "Search...",
  onRowClick,
  maxHeight,
  compact = false,
}: {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  actions?: TableAction<T>[] | ((row: T) => TableAction<T>[]);
  emptyMessage?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  onRowClick?: (row: T) => void;
  maxHeight?: string;
  compact?: boolean;
}) => {
  const { isMobile } = useResponsive();
  const [searchTerm, setSearchTerm] = React.useState("");

  // Responsive values - optimized for smaller sizes
  const containerPadding = isMobile ? 12 : compact ? 16 : 20;
  const titleFontSize = isMobile ? 14 : compact ? 16 : 18;
  const titleMargin = isMobile ? 12 : compact ? 14 : 16;
  const headerFontSize = isMobile ? 11 : compact ? 12 : 14;
  const cellFontSize = isMobile ? 10 : compact ? 11 : 13;
  const cellPadding = isMobile ? 6 : compact ? 8 : 10;
  const buttonPadding = isMobile
    ? "4px 8px"
    : compact
    ? "5px 10px"
    : "6px 12px";
  const buttonFontSize = isMobile ? 9 : compact ? 10 : 11;
  const searchPadding = isMobile ? 6 : compact ? 8 : 10;
  const searchFontSize = isMobile ? 11 : compact ? 12 : 14;

  // Filter data based on search term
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

  const tableStyle: React.CSSProperties = {
    background: "#1e293b",
    borderRadius: compact ? 8 : 12,
    padding: containerPadding,
    border: "1px solid #334155",
    width: "100%",
    overflow: "hidden",
  };

  const searchStyle: React.CSSProperties = {
    width: "100%",
    padding: searchPadding,
    marginBottom: titleMargin,
    borderRadius: 6,
    border: "1px solid #334155",
    background: "#23263a",
    color: "#fff",
    fontSize: searchFontSize,
    outline: "none",
  };

  const tableElementStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: cellFontSize,
  };

  const containerStyle: React.CSSProperties = {
    maxHeight: maxHeight,
    overflowY: maxHeight ? "auto" : "visible",
  };

  return (
    <div style={tableStyle}>
      {title && (
        <h3
          style={{
            color: "#fff",
            fontSize: titleFontSize,
            fontWeight: 600,
            margin: 0,
            marginBottom: titleMargin,
          }}
        >
          {title}
        </h3>
      )}

      {showSearch && (
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchStyle}
        />
      )}

      <div style={containerStyle}>
        {filteredData.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "#94a3b8",
              fontSize: cellFontSize,
              padding: isMobile ? "16px 0" : compact ? "20px 0" : "24px 0",
            }}
          >
            {emptyMessage}
          </div>
        ) : isMobile ? (
          // Mobile card layout
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filteredData.map((row: T, index: number) => (
              <div
                key={index}
                onClick={() => onRowClick?.(row)}
                style={{
                  background: "#23263a",
                  borderRadius: 8,
                  padding: containerPadding,
                  border: "1px solid #334155",
                  cursor: onRowClick ? "pointer" : "default",
                }}
              >
                {columns.map((col: TableColumn<T>) => (
                  <div
                    key={col.key}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                      color: "#fff",
                      fontSize: cellFontSize,
                    }}
                  >
                    <span style={{ color: "#94a3b8", fontWeight: 500 }}>
                      {col.label}:
                    </span>
                    <span>
                      {(() => {
                        const toReactNode = (
                          value: unknown
                        ): React.ReactNode => {
                          if (
                            typeof value === "string" ||
                            typeof value === "number" ||
                            typeof value === "boolean" ||
                            typeof value === "bigint" ||
                            value == null
                          ) {
                            return value;
                          }
                          if (React.isValidElement(value)) {
                            return value;
                          }
                          if (
                            typeof value === "object" &&
                            value &&
                            Symbol.iterator in value
                          ) {
                            return Array.from(
                              value as Iterable<React.ReactNode>
                            );
                          }
                          if (value instanceof Promise) {
                            return "[Promise]";
                          }
                          return String(value);
                        };
                        const cellValue = toReactNode(row[col.key]);
                        return col.render
                          ? col.render(cellValue, row)
                          : cellValue;
                      })()}
                    </span>
                  </div>
                ))}
                {(typeof actions === "function" ? actions(row) : actions) &&
                  (
                    (typeof actions === "function"
                      ? actions(row)
                      : actions) as TableAction<T>[]
                  ).length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        marginTop: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      {(
                        (typeof actions === "function"
                          ? actions(row)
                          : actions) as TableAction<T>[]
                      ).map((action: TableAction<T>, actionIndex: number) => {
                        const label =
                          typeof action.label === "function"
                            ? action.label(row)
                            : action.label;
                        const backgroundColor =
                          typeof action.backgroundColor === "function"
                            ? action.backgroundColor(row)
                            : action.backgroundColor;
                        const color =
                          typeof action.color === "function"
                            ? action.color(row)
                            : action.color;

                        return (
                          <button
                            key={actionIndex}
                            onClick={(e) => {
                              e.stopPropagation();
                              action.onClick(row);
                            }}
                            style={{
                              padding: buttonPadding,
                              borderRadius: 4,
                              border: "none",
                              background: backgroundColor || "#3b82f6",
                              color: color || "#fff",
                              fontSize: buttonFontSize,
                              fontWeight: 500,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            {action.icon}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            ))}
          </div>
        ) : (
          // Desktop table layout
          <table style={tableElementStyle}>
            <thead>
              <tr
                style={{
                  color: "#94a3b8",
                  fontWeight: 500,
                  fontSize: headerFontSize,
                }}
              >
                {columns.map((col: TableColumn<T>) => (
                  <th
                    key={col.key}
                    style={{
                      textAlign: col.align || "left",
                      padding: cellPadding,
                      borderBottom: "1px solid #334155",
                      width: col.width,
                    }}
                  >
                    {col.label}
                  </th>
                ))}
                {(typeof actions === "function" || actions.length > 0) && (
                  <th
                    style={{
                      textAlign: "center",
                      padding: cellPadding,
                      borderBottom: "1px solid #334155",
                    }}
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row: T, index: number) => (
                <tr
                  key={index}
                  onClick={() => onRowClick?.(row)}
                  style={{
                    color: "#fff",
                    cursor: onRowClick ? "pointer" : "default",
                    borderBottom: "1px solid #334155",
                  }}
                  onMouseEnter={(e) => {
                    if (onRowClick) {
                      e.currentTarget.style.background = "#334155";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (onRowClick) {
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  {columns.map((col: TableColumn<T>) => (
                    <td
                      key={col.key}
                      style={{
                        padding: cellPadding,
                        textAlign: col.align || "left",
                      }}
                    >
                      {(() => {
                        const toReactNode = (
                          value: unknown
                        ): React.ReactNode => {
                          if (
                            typeof value === "string" ||
                            typeof value === "number" ||
                            typeof value === "boolean" ||
                            typeof value === "bigint" ||
                            value == null
                          ) {
                            return value;
                          }
                          if (React.isValidElement(value)) {
                            return value;
                          }
                          if (
                            typeof value === "object" &&
                            value &&
                            Symbol.iterator in value
                          ) {
                            return Array.from(
                              value as Iterable<React.ReactNode>
                            );
                          }
                          if (value instanceof Promise) {
                            return "[Promise]";
                          }
                          return String(value);
                        };
                        const cellValue = toReactNode(row[col.key]);
                        return col.render
                          ? col.render(cellValue, row)
                          : cellValue;
                      })()}
                    </td>
                  ))}
                  {(typeof actions === "function" ? actions(row) : actions) &&
                    (
                      (typeof actions === "function"
                        ? actions(row)
                        : actions) as TableAction<T>[]
                    ).length > 0 && (
                      <td style={{ padding: cellPadding, textAlign: "center" }}>
                        <div
                          style={{
                            display: "flex",
                            gap: 6,
                            justifyContent: "center",
                          }}
                        >
                          {(
                            (typeof actions === "function"
                              ? actions(row)
                              : actions) as TableAction<T>[]
                          ).map(
                            (action: TableAction<T>, actionIndex: number) => {
                              const label =
                                typeof action.label === "function"
                                  ? action.label(row)
                                  : action.label;
                              const backgroundColor =
                                typeof action.backgroundColor === "function"
                                  ? action.backgroundColor(row)
                                  : action.backgroundColor;
                              const color =
                                typeof action.color === "function"
                                  ? action.color(row)
                                  : action.color;

                              return (
                                <button
                                  key={actionIndex}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    action.onClick(row);
                                  }}
                                  style={{
                                    padding: buttonPadding,
                                    borderRadius: 4,
                                    border: "none",
                                    background: backgroundColor || "#3b82f6",
                                    color: color || "#fff",
                                    fontSize: buttonFontSize,
                                    fontWeight: 500,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 4,
                                  }}
                                >
                                  {action.icon}
                                  {label}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </td>
                    )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ReusableTable;
