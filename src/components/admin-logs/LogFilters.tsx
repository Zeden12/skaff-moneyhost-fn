import React, { useState } from "react";

type LogFiltersProps = {
  onFilter: (filters: {
    actionType: string;
    performedByRole: string;
    performedBy: string;
    targetRole: string;
    target: string;
    date: string;
  }) => void;
  actionTypeOptions: string[];
  roleOptions: string[];
};

const LogFilters: React.FC<LogFiltersProps> = ({
  onFilter,
  actionTypeOptions,
  roleOptions,
}) => {
  const [actionType, setActionType] = useState("");
  const [performedByRole, setPerformedByRole] = useState("");
  const [performedBy, setPerformedBy] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [target, setTarget] = useState("");
  const [date, setDate] = useState("");

  const handleChange = () => {
    onFilter({
      actionType,
      performedByRole,
      performedBy,
      targetRole,
      target,
      date,
    });
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "flex-end",
      }}
    >
      <select
        value={actionType}
        onChange={(e) => {
          setActionType(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 140,
        }}
      >
        {actionTypeOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt ? opt : "All Actions"}
          </option>
        ))}
      </select>
      <select
        value={performedByRole}
        onChange={(e) => {
          setPerformedByRole(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      >
        {roleOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt
              ? `By ${opt.charAt(0) + opt.slice(1).toLowerCase()}`
              : "All Roles"}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Performed by (email/name)"
        value={performedBy}
        onChange={(e) => {
          setPerformedBy(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 160,
        }}
      />
      <select
        value={targetRole}
        onChange={(e) => {
          setTargetRole(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 120,
        }}
      >
        {roleOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt
              ? `Target ${opt.charAt(0) + opt.slice(1).toLowerCase()}`
              : "All Targets"}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Target (email/name/company)"
        value={target}
        onChange={(e) => {
          setTarget(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 160,
        }}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setTimeout(handleChange, 0);
        }}
        style={{
          padding: 8,
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          minWidth: 140,
        }}
      />
    </div>
  );
};

export default LogFilters;
