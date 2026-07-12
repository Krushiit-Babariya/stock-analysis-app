import { useMemo } from "react";
import { compileAnalysisComponent } from "../utils/jsxLoader";

export default function AnalysisViewer({ analysis }) {
  const { Component, error } = useMemo(() => {
    if (!analysis?.content) {
      return { Component: null, error: null };
    }
    try {
      const Compiled = compileAnalysisComponent(analysis.content);
      return { Component: Compiled, error: null };
    } catch (err) {
      return {
        Component: null,
        error: err instanceof Error ? err.message : "Failed to render analysis",
      };
    }
  }, [analysis?.content]);

  if (!analysis) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 420 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
          <h2 style={{ fontSize: 20, fontWeight: 500, margin: "0 0 8px" }}>
            Welcome to Stock & Fund Analysis Viewer
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>
            Select an analysis from the sidebar or upload a new .jsx analysis file.
            Each file can contain detailed breakdowns of stocks, mutual funds, or portfolios.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ flex: 1, padding: 32 }}>
        <div
          style={{
            background: "#fcebeb",
            border: "1px solid #a32d2d",
            borderRadius: 8,
            padding: 20,
            maxWidth: 600,
          }}
        >
          <h3 style={{ margin: "0 0 8px", color: "#a32d2d", fontSize: 16 }}>
            Could not render analysis
          </h3>
          <p style={{ margin: "0 0 8px", fontSize: 14, color: "#5c2a2a" }}>
            <strong>{analysis.fileName}</strong> has an error:
          </p>
          <pre
            style={{
              margin: 0,
              fontSize: 12,
              whiteSpace: "pre-wrap",
              color: "#5c2a2a",
              fontFamily: "Consolas, monospace",
            }}
          >
            {error}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          padding: "12px 24px",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface-1)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 500 }}>{analysis.title}</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {analysis.fileName}
        </div>
      </div>
      <div style={{ padding: "0 8px 24px" }}>
        <Component />
      </div>
    </div>
  );
}
