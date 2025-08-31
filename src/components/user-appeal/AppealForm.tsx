import React, { useState } from "react";

const appealTypes = [
  "Withdrawal Issue",
  "Transfer Issue",
  "Investment Issue",
  "Other",
];

const AppealForm: React.FC = () => {
  const [type, setType] = useState(appealTypes[0]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Appeal submitted!");
      setType(appealTypes[0]);
      setSubject("");
      setDescription("");
      setFile(null);
    }, 1200);
  };

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
        maxWidth: 480,
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 18,
        }}
      >
        Submit an Appeal
      </h3>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Appeal Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          >
            {appealTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Subject
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          />
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Description
          </label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue..."
            rows={4}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
              resize: "vertical",
            }}
          />
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Attachment (optional)
          </label>
          <label
            htmlFor="appeal-file-upload"
            style={{
              display: "inline-block",
              background: "#181c2f",
              color: "#60a5fa",
              border: "1.5px solid #334155",
              borderRadius: 8,
              padding: "8px 18px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              marginBottom: 6,
            }}
          >
            {fileName ? "Change File" : "Choose File"}
          </label>
          <input
            id="appeal-file-upload"
            type="file"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          {file && (
            <span
              style={{
                color: "#60a5fa",
                fontSize: 14,
                marginTop: 4,
                display: "block",
              }}
            >
              {fileName}
              {file.type.startsWith("image/") && (
                <>
                  <br />
                  <img
                    src={URL.createObjectURL(file)}
                    alt={fileName}
                    style={{
                      maxWidth: 120,
                      maxHeight: 120,
                      marginTop: 6,
                      borderRadius: 8,
                      border: "1px solid #334155",
                    }}
                  />
                </>
              )}
              {!file.type.startsWith("image/") && (
                <>
                  <br />
                  <a
                    href={URL.createObjectURL(file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#3b82f6",
                      textDecoration: "underline",
                      fontSize: 13,
                    }}
                  >
                    Preview File
                  </a>
                </>
              )}
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontWeight: 700,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8,
          }}
        >
          {loading ? "Submitting..." : "Submit Appeal"}
        </button>
      </form>
    </div>
  );
};

export default AppealForm;
