import { useRef, useState } from "react";
import { validateAnalysisFile } from "../utils/jsxLoader";

export default function FileUpload({ onUpload, disabled }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);

  async function handleFiles(fileList) {
    setError(null);
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const errors = [];
    const valid = [];

    for (const file of files) {
      const validationError = validateAnalysisFile(file);
      if (validationError) {
        errors.push(`${file.name}: ${validationError}`);
      } else {
        valid.push(file);
      }
    }

    if (errors.length) setError(errors.join(" · "));
    if (valid.length) await onUpload(valid);
  }

  return (
    <div style={{ padding: "0 16px 16px" }}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!disabled) handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        style={{
          border: `2px dashed ${dragOver ? "var(--accent)" : "var(--border)"}`,
          borderRadius: 10,
          padding: "20px 16px",
          textAlign: "center",
          background: dragOver ? "var(--accent-light)" : "var(--surface-1)",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.6 : 1,
          transition: "all 0.15s",
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 8 }}>📂</div>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
          Upload analysis file
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          Drop .jsx files here or click to browse
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
          Supports multiple stock & mutual fund analyses
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".jsx,.js"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
      />

      {error && (
        <div
          style={{
            marginTop: 10,
            fontSize: 12,
            color: "#a32d2d",
            background: "#fcebeb",
            padding: "8px 10px",
            borderRadius: 6,
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}
