export default function Sidebar({
  analyses,
  activeId,
  onSelect,
  onDelete,
  onUploadSection,
  storageMode = "local",
}) {
  return (
    <aside
      style={{
        width: "var(--sidebar-width)",
        minWidth: "var(--sidebar-width)",
        height: "100%",
        borderRight: "1px solid var(--border)",
        background: "var(--surface-1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "20px 16px 12px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h1 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 4px" }}>
          Analysis Viewer
        </h1>
        <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 6px" }}>
          Stocks & mutual funds
        </p>
        <div
          style={{
            fontSize: 10,
            padding: "3px 8px",
            borderRadius: 10,
            display: "inline-block",
            background: storageMode === "cloud" ? "var(--bg-success)" : "var(--surface-2)",
            color: storageMode === "cloud" ? "#0f6e56" : "var(--text-muted)",
            fontWeight: 500,
          }}
        >
          {storageMode === "cloud" ? "☁️ Cloud storage" : "💾 Local storage"}
        </div>
      </div>

      {onUploadSection}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px 8px 16px",
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            padding: "8px 8px 6px",
          }}
        >
          Your analyses ({analyses.length})
        </div>

        {analyses.length === 0 ? (
          <div
            style={{
              padding: "16px 12px",
              fontSize: 13,
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            No analyses yet. Upload a .jsx analysis file to get started.
          </div>
        ) : (
          analyses.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                onClick={() => onSelect(item.id)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  padding: "10px 10px",
                  marginBottom: 4,
                  borderRadius: 8,
                  cursor: "pointer",
                  background: isActive ? "var(--accent-light)" : "transparent",
                  border: isActive
                    ? "1px solid var(--accent)"
                    : "1px solid transparent",
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: isActive ? "var(--accent)" : "var(--text-primary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--text-muted)",
                      marginTop: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.fileName}
                  </div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>
                    {new Date(item.uploadedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                  title="Remove analysis"
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "var(--text-muted)",
                    fontSize: 16,
                    padding: "2px 4px",
                    lineHeight: 1,
                    borderRadius: 4,
                  }}
                >
                  ×
                </button>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
