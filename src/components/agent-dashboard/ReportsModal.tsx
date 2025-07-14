import React, { useState } from "react";

type ReportType =
  | "daily"
  | "weekly"
  | "monthly"
  | "incident"
  | "transaction"
  | "custom";

interface ReportData {
  type: ReportType;
  title: string;
  description: string;
  dateRange?: { start: string; end: string };
  transactions?: boolean;
  deposits?: boolean;
  withdrawals?: boolean;
  appeals?: boolean;
  incidents?: boolean;
  customFields?: { label: string; value: string }[];
}

function ReportsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [reportType, setReportType] = useState<ReportType>("daily");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [includeTransactions, setIncludeTransactions] = useState(true);
  const [includeDeposits, setIncludeDeposits] = useState(true);
  const [includeWithdrawals, setIncludeWithdrawals] = useState(true);
  const [includeAppeals, setIncludeAppeals] = useState(false);
  const [includeIncidents, setIncludeIncidents] = useState(false);
  const [customFields, setCustomFields] = useState<
    { label: string; value: string }[]
  >([]);
  const [newCustomField, setNewCustomField] = useState({
    label: "",
    value: "",
  });

  if (!open) return null;

  const handleSubmit = () => {
    const reportData: ReportData = {
      type: reportType,
      title,
      description,
      dateRange: dateRange.start && dateRange.end ? dateRange : undefined,
      transactions: includeTransactions,
      deposits: includeDeposits,
      withdrawals: includeWithdrawals,
      appeals: includeAppeals,
      incidents: includeIncidents,
      customFields: customFields.length > 0 ? customFields : undefined,
    };

    // In a real app, you would send this to the backend
    console.log("Report Data:", reportData);
    alert("Report submitted successfully!");
    onClose();
  };

  const addCustomField = () => {
    if (newCustomField.label && newCustomField.value) {
      setCustomFields([...customFields, newCustomField]);
      setNewCustomField({ label: "", value: "" });
    }
  };

  const removeCustomField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index));
  };

  const getReportTemplate = (type: ReportType) => {
    switch (type) {
      case "daily":
        return "Daily activity summary including all transactions, deposits, and withdrawals processed today.";
      case "weekly":
        return "Weekly summary report covering the past 7 days of agent activities and transactions.";
      case "monthly":
        return "Monthly comprehensive report with detailed statistics and performance metrics.";
      case "incident":
        return "Incident report for documenting issues, disputes, or unusual activities encountered.";
      case "transaction":
        return "Detailed transaction report focusing on specific transaction types or date ranges.";
      case "custom":
        return "Custom report template for specific requirements or special circumstances.";
      default:
        return "";
    }
  };

  return (
    <>
      <style>
        {`
          .date-input::-webkit-calendar-picker-indicator {
            filter: invert(1);
            cursor: pointer;
          }
          .date-input::-webkit-datetime-edit {
            color: #fff;
          }
          .date-input::-webkit-datetime-edit-fields-wrapper {
            color: #fff;
          }
          .date-input::-webkit-datetime-edit-text {
            color: #fff;
          }
          .date-input::-webkit-datetime-edit-month-field,
          .date-input::-webkit-datetime-edit-day-field,
          .date-input::-webkit-datetime-edit-year-field {
            color: #fff;
          }
        `}
      </style>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.35)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <div
          style={{
            background: "#22396a",
            borderRadius: 14,
            padding: 32,
            maxWidth: 600,
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "0 4px 32px 0 rgba(0,0,0,0.18)",
          }}
        >
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              fontSize: 24,
              marginBottom: 24,
            }}
          >
            Generate Report
          </div>

          {/* Report Type Selection */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 8 }}>
              Report Type *
            </div>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value as ReportType)}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                background: "#181c2f",
                color: "#fff",
                border: "1px solid #334155",
                fontSize: 14,
              }}
            >
              <option value="daily">Daily Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="monthly">Monthly Report</option>
              <option value="incident">Incident Report</option>
              <option value="transaction">Transaction Report</option>
              <option value="custom">Custom Report</option>
            </select>
            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>
              {getReportTemplate(reportType)}
            </div>
          </div>

          {/* Report Title */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 8 }}>
              Report Title *
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter report title"
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                background: "#181c2f",
                color: "#fff",
                border: "1px solid #334155",
                fontSize: 14,
              }}
            />
          </div>

          {/* Date Range */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 8 }}>
              Date Range (Optional)
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <input
                type="date"
                className="date-input"
                value={dateRange.start}
                onChange={(e) => {
                  console.log("Start date changed:", e.target.value);
                  setDateRange({ ...dateRange, start: e.target.value });
                }}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 8,
                  background: "#181c2f",
                  color: "#fff",
                  border: "1px solid #334155",
                  fontSize: 14,
                  cursor: "pointer",
                }}
                placeholder="Start date"
              />
              <input
                type="date"
                className="date-input"
                value={dateRange.end}
                onChange={(e) => {
                  console.log("End date changed:", e.target.value);
                  setDateRange({ ...dateRange, end: e.target.value });
                }}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 8,
                  background: "#181c2f",
                  color: "#fff",
                  border: "1px solid #334155",
                  fontSize: 14,
                  cursor: "pointer",
                }}
                placeholder="End date"
              />
            </div>
            {(dateRange.start || dateRange.end) && (
              <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>
                Selected: {dateRange.start || "Not set"} to{" "}
                {dateRange.end || "Not set"}
              </div>
            )}
          </div>

          {/* Include Sections */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 12 }}>
              Include in Report
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={includeTransactions}
                  onChange={(e) => setIncludeTransactions(e.target.checked)}
                  style={{ accentColor: "#6366f1" }}
                />
                All Transactions
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={includeDeposits}
                  onChange={(e) => setIncludeDeposits(e.target.checked)}
                  style={{ accentColor: "#6366f1" }}
                />
                Deposits
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={includeWithdrawals}
                  onChange={(e) => setIncludeWithdrawals(e.target.checked)}
                  style={{ accentColor: "#6366f1" }}
                />
                Withdrawals
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={includeAppeals}
                  onChange={(e) => setIncludeAppeals(e.target.checked)}
                  style={{ accentColor: "#6366f1" }}
                />
                Appeals
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={includeIncidents}
                  onChange={(e) => setIncludeIncidents(e.target.checked)}
                  style={{ accentColor: "#6366f1" }}
                />
                Incidents
              </label>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 8 }}>
              Report Description
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter detailed description or notes for this report"
              rows={4}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                background: "#181c2f",
                color: "#fff",
                border: "1px solid #334155",
                fontSize: 14,
                resize: "vertical",
              }}
            />
          </div>

          {/* Custom Fields */}
          {reportType === "custom" && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 12 }}>
                Custom Fields
              </div>
              {customFields.map((field, index) => (
                <div
                  key={index}
                  style={{ display: "flex", gap: 8, marginBottom: 8 }}
                >
                  <input
                    type="text"
                    value={field.label}
                    onChange={(e) => {
                      const updated = [...customFields];
                      updated[index].label = e.target.value;
                      setCustomFields(updated);
                    }}
                    placeholder="Field label"
                    style={{
                      flex: 1,
                      padding: 8,
                      borderRadius: 6,
                      background: "#181c2f",
                      color: "#fff",
                      border: "1px solid #334155",
                      fontSize: 12,
                    }}
                  />
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => {
                      const updated = [...customFields];
                      updated[index].value = e.target.value;
                      setCustomFields(updated);
                    }}
                    placeholder="Field value"
                    style={{
                      flex: 1,
                      padding: 8,
                      borderRadius: 6,
                      background: "#181c2f",
                      color: "#fff",
                      border: "1px solid #334155",
                      fontSize: 12,
                    }}
                  />
                  <button
                    onClick={() => removeCustomField(index)}
                    style={{
                      padding: "8px 12px",
                      background: "#ef4444",
                      color: "#fff",
                      border: "none",
                      borderRadius: 6,
                      cursor: "pointer",
                      fontSize: 12,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  value={newCustomField.label}
                  onChange={(e) =>
                    setNewCustomField({
                      ...newCustomField,
                      label: e.target.value,
                    })
                  }
                  placeholder="New field label"
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 6,
                    background: "#181c2f",
                    color: "#fff",
                    border: "1px solid #334155",
                    fontSize: 12,
                  }}
                />
                <input
                  type="text"
                  value={newCustomField.value}
                  onChange={(e) =>
                    setNewCustomField({
                      ...newCustomField,
                      value: e.target.value,
                    })
                  }
                  placeholder="New field value"
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 6,
                    background: "#181c2f",
                    color: "#fff",
                    border: "1px solid #334155",
                    fontSize: 12,
                  }}
                />
                <button
                  onClick={addCustomField}
                  style={{
                    padding: "8px 12px",
                    background: "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontSize: 12,
                  }}
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "1.5px solid #cbd5e1",
                color: "#cbd5e1",
                borderRadius: 8,
                padding: "12px 24px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!title.trim()}
              style={{
                background: title.trim() ? "#6366f1" : "#64748b",
                border: "none",
                color: "#fff",
                borderRadius: 8,
                padding: "12px 24px",
                fontWeight: 700,
                fontSize: 15,
                cursor: title.trim() ? "pointer" : "not-allowed",
              }}
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReportsModal;
