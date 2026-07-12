import { list, put, del, get } from "@vercel/blob";

const PREFIX = "analyses/";

function blobPath(id) {
  return `${PREFIX}${id}.json`;
}

function isBlobConfigured() {
  return !!(
    process.env.BLOB_READ_WRITE_TOKEN ||
    process.env.BLOB_STORE_ID ||
    process.env.VERCEL_OIDC_TOKEN
  );
}

async function readBlobJson(pathname) {
  const result = await get(pathname, { access: "private" });
  if (!result) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text);
}

async function readAllAnalyses() {
  const { blobs } = await list({ prefix: PREFIX });
  if (!blobs.length) return [];

  const results = await Promise.all(
    blobs.map((blob) => readBlobJson(blob.pathname))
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

  if (!isBlobConfigured()) {
    return res.status(503).json({
      error:
        "Blob store not connected to this project. In Vercel: Storage → your Blob → Projects tab → Connect to Project → then Redeploy.",
    });
  }

  try {
    if (req.method === "GET") {
      const analyses = await readAllAnalyses();
      return res.status(200).json(analyses);
    }

    if (req.method === "POST") {
      const body =
        typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { fileName, content, title, name } = body;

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
        access: "private",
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
