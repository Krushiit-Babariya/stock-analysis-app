import { list, put, del } from "@vercel/blob";

const PREFIX = "analyses/";

function blobPath(id) {
  return `${PREFIX}${id}.json`;
}



async function readAllAnalyses() {
  const { blobs } = await list({ prefix: PREFIX });
  if (!blobs.length) return [];

  const results = await Promise.all(
    blobs.map(async (blob) => {
      const res = await fetch(blob.url);
      if (!res.ok) return null;
      return res.json();
    })
  );

  return results
    .filter(Boolean)
    .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      error: "Blob storage not configured. Add a Vercel Blob store in your project settings.",
    });
  }

  try {
    if (req.method === "GET") {
      const analyses = await readAllAnalyses();
      return res.status(200).json(analyses);
    }

    if (req.method === "POST") {
      const { fileName, content, title, name } = req.body || {};

      if (!fileName || !content) {
        return res.status(400).json({ error: "fileName and content are required" });
      }

      const analysis = {
        id: crypto.randomUUID(),
        name: name || fileName.replace(/\.jsx?$/i, ""),
        fileName,
        content,
        title: title || fileName.replace(/\.jsx?$/i, ""),
        uploadedAt: new Date().toISOString(),
      };

      await put(blobPath(analysis.id), JSON.stringify(analysis), {
        access: "public",
        contentType: "application/json",
        addRandomSuffix: false,
      });

      return res.status(201).json(analysis);
    }

    if (req.method === "DELETE") {
      const id = req.query.id;
      if (!id) {
        return res.status(400).json({ error: "id query parameter is required" });
      }

      await del(blobPath(id));
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({
      error: err instanceof Error ? err.message : "Internal server error",
    });
  }
}
