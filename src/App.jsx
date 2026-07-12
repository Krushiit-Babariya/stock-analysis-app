import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import FileUpload from "./components/FileUpload";
import AnalysisViewer from "./components/AnalysisViewer";
import {
  fetchAnalyses,
  createAnalysisFromFile,
  saveAnalysisToCloud,
  deleteAnalysisFromCloud,
  seedSamples,
  saveLocalAnalyses,
} from "./utils/storage";

export default function App() {
  const [analyses, setAnalyses] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState("local");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [cloudError, setCloudError] = useState(null);

  useEffect(() => {
    async function init() {
      try {
        const { analyses: stored, mode, cloudError: cloudErr } = await fetchAnalyses();
        let list = stored;

        if (list.length === 0) {
          list = await seedSamples(mode);
        }

        setAnalyses(list);
        setStorageMode(mode);
        setCloudError(cloudErr || null);
        if (list.length > 0) setActiveId(list[0].id);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load analyses");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  async function handleUpload(files) {
    setUploading(true);
    setError(null);
    try {
      const parsed = await Promise.all(
        Array.from(files).map(createAnalysisFromFile)
      );

      if (storageMode === "cloud") {
        const saved = [];
        for (const item of parsed) {
          saved.push(await saveAnalysisToCloud(item));
        }
        const next = [...analyses, ...saved];
        setAnalyses(next);
        setActiveId(saved[saved.length - 1].id);
      } else {
        const withIds = parsed.map((item) => ({
          ...item,
          id: crypto.randomUUID(),
          uploadedAt: new Date().toISOString(),
        }));
        const next = [...analyses, ...withIds];
        setAnalyses(next);
        saveLocalAnalyses(next);
        setActiveId(withIds[withIds.length - 1].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id) {
    setError(null);
    try {
      if (storageMode === "cloud") {
        await deleteAnalysisFromCloud(id);
      }
      const next = analyses.filter((a) => a.id !== id);
      setAnalyses(next);
      if (storageMode === "local") saveLocalAnalyses(next);
      if (activeId === id) {
        setActiveId(next.length ? next[0].id : null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  const activeAnalysis = analyses.find((a) => a.id === activeId) || null;

  if (loading) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-muted)",
          fontSize: 14,
        }}
      >
        Loading analyses...
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
      {cloudError && (
        <div
          style={{
            padding: "10px 16px",
            background: "#faeeda",
            color: "#7a5a10",
            fontSize: 13,
            borderBottom: "1px solid #e8d4a8",
            lineHeight: 1.6,
          }}
        >
          <strong>Cloud storage not active.</strong> Files are saving in your browser only.
          {" "}In Vercel: <strong>Storage</strong> → your Blob store → <strong>Projects</strong> tab → <strong>Connect to Project</strong> → select this app → <strong>Redeploy</strong>.
          {cloudError && <span style={{ display: "block", marginTop: 4, fontSize: 12 }}>Reason: {cloudError}</span>}
        </div>
      )}
      {error && (
        <div
          style={{
            padding: "8px 16px",
            background: "#fcebeb",
            color: "#a32d2d",
            fontSize: 13,
            borderBottom: "1px solid #e8b4b4",
          }}
        >
          {error}
        </div>
      )}
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <Sidebar
          analyses={analyses}
          activeId={activeId}
          onSelect={setActiveId}
          onDelete={handleDelete}
          storageMode={storageMode}
          onUploadSection={
            <FileUpload onUpload={handleUpload} disabled={uploading} />
          }
        />
        <AnalysisViewer analysis={activeAnalysis} />
      </div>
    </div>
  );
}
