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
    <div className="bg-[#23263a] rounded-xl p-4 md:p-6 border border-[#334155] mb-4 w-full max-w-md mx-auto">
      <h3 className="text-white text-lg font-semibold mb-5">
        Submit an Appeal
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
          <label className="block text-slate-400 font-medium mb-1.5">
            Appeal Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#334155] bg-[#181c2f] text-white text-base"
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
          <label className="block text-slate-400 font-medium mb-1.5">
            Subject
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject"
            className="w-full px-3 py-2 rounded-lg border border-[#334155] bg-[#181c2f] text-white text-base"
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
          <label className="block text-slate-400 font-medium mb-1.5">
            Description
          </label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue..."
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-[#334155] bg-[#181c2f] text-white text-base resize-vertical"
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
        <div>
          <label className="block text-slate-400 font-medium mb-1.5">
            Attachment (optional)
          </label>
          <label
            htmlFor="appeal-file-upload"
            className="inline-block bg-[#181c2f] text-blue-400 border border-[#334155] rounded-lg px-4 py-2 font-semibold text-base cursor-pointer mb-1"
          >
            {fileName ? "Change File" : "Choose File"}
          </label>
          <input
            id="appeal-file-upload"
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
          {file && (
            <span className="block text-blue-400 text-sm mt-1">
              {fileName}
              {file.type.startsWith("image/") && (
                <>
                  <br />
                  <img
                    src={URL.createObjectURL(file)}
                    alt={fileName}
                    className="max-w-[120px] max-h-[120px] mt-1 rounded-lg border border-[#334155]"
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
                    className="text-blue-500 underline text-xs"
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
        <button
          type="submit"
          disabled={loading}
          className={`bg-blue-600 text-white rounded-lg py-2 font-bold text-base mt-2 transition-colors ${
            loading
              ? "cursor-not-allowed opacity-60"
              : "hover:bg-blue-700 cursor-pointer"
          }`}
        >
          {loading ? "Submitting..." : "Submit Appeal"}
        </button>
      </form>
    </div>
  );
};

export default AppealForm;
