const STORAGE_KEY = "stock-analysis-files";
const API_URL = "/api/analyses";

export function extractTitle(content) {
  const h2Match = content.match(/<h2[^>]*>([^<]+)<\/h2>/);
  if (h2Match) return h2Match[1].trim();

  const headingMatch = content.match(/fontSize:\s*22[^}]*}[^>]*>([^<]+)</);
  if (headingMatch) return headingMatch[1].trim();

  return null;
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocal(analyses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses));
}

export async function checkCloudStorage() {
  try {
    const res = await fetch(API_URL);
    return res.ok;
  } catch {
    return false;
  }
}

export async function getCloudStatus() {
  try {
    const res = await fetch(API_URL);
    if (res.ok) return { available: true };
    const data = await res.json().catch(() => ({}));
    return { available: false, error: data.error || `API returned ${res.status}` };
  } catch {
    return { available: false, error: "API not reachable" };
  }
}

export async function fetchAnalyses() {
  const status = await getCloudStatus();

  if (status.available) {
    const res = await fetch(API_URL);
    const analyses = await res.json();
    return { analyses, mode: "cloud" };
  }

  if (import.meta.env.PROD) {
    return {
      analyses: loadLocal(),
      mode: "local",
      cloudError: status.error,
    };
  }

  return { analyses: loadLocal(), mode: "local" };
}

export async function saveAnalysisToCloud(analysis) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fileName: analysis.fileName,
      content: analysis.content,
      title: analysis.title,
      name: analysis.name,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to save analysis");
  }

  return res.json();
}

export async function deleteAnalysisFromCloud(id) {
  const res = await fetch(`${API_URL}?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete analysis");
}

export function createAnalysisFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result;
      if (typeof content !== "string") {
        reject(new Error("Could not read file content"));
        return;
      }
      resolve({
        fileName: file.name,
        content,
        title: extractTitle(content) || file.name.replace(/\.jsx?$/i, ""),
        name: file.name.replace(/\.jsx?$/i, ""),
      });
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}

export async function loadSampleAnalyses() {
  const samples = [
    { path: "/samples/hdfc_life_flexi_cap_analysis.jsx", fileName: "hdfc_life_flexi_cap_analysis.jsx" },
    { path: "/samples/mutual_fund_analysis.jsx", fileName: "mutual_fund_analysis.jsx" },
  ];

  const results = [];
  for (const sample of samples) {
    const res = await fetch(sample.path);
    if (!res.ok) continue;
    const content = await res.text();
    results.push({
      fileName: sample.fileName,
      content,
      title: extractTitle(content) || sample.fileName.replace(/\.jsx?$/i, ""),
      name: sample.fileName.replace(/\.jsx?$/i, ""),
    });
  }
  return results;
}

export async function seedSamples(mode) {
  const samples = await loadSampleAnalyses();
  if (mode === "cloud") {
    const saved = [];
    for (const sample of samples) {
      saved.push(await saveAnalysisToCloud(sample));
    }
    return saved;
  }

  const withIds = samples.map((s) => ({
    ...s,
    id: `sample-${s.fileName}`,
    uploadedAt: new Date().toISOString(),
    isSample: true,
  }));
  saveLocal(withIds);
  return withIds;
}

export function saveLocalAnalyses(analyses) {
  saveLocal(analyses);
}
