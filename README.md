# Stock & Fund Analysis Viewer

A React application to upload, store, and view stock and mutual fund analysis files.

## Features

- **Upload .jsx analysis files** — drag & drop or click to browse (multiple files supported)
- **View interactive analyses** — each file renders as a full interactive dashboard with tabs, charts, and data
- **Sidebar navigation** — switch between multiple analyses easily
- **Cloud storage on Vercel** — uploads are saved permanently via Vercel Blob
- **Local fallback** — when running locally, files save in your browser (localStorage)
- **Pre-loaded samples** — your two existing analysis files are included on first launch

## Local Development

```bash
cd stock-analysis-app
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:5173. Locally you'll see **Local storage** in the sidebar.

## Deploy to Vercel (Permanent Storage)

Yes, you can deploy this to Vercel and upload `.jsx` files that are saved **permanently** in the cloud.

### Step 1 — Push to GitHub

```bash
cd stock-analysis-app
git init
git add .
git commit -m "Stock analysis viewer app"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2 — Import on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New → Project**
3. Import your GitHub repository
4. Set **Root Directory** to `stock-analysis-app` (if the repo root is `Money/`)
5. Vercel auto-detects Vite — keep:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Step 3 — Add Blob Storage (Required for permanent uploads)

1. In your Vercel project, go to **Storage** tab
2. Click **Create Database → Blob**
3. Name it (e.g. `analysis-files`) and create
4. Connect it to your project — Vercel adds `BLOB_READ_WRITE_TOKEN` automatically

### Step 4 — Deploy

Click **Deploy**. Once live, the sidebar shows **Cloud storage** and all uploads persist permanently.

## How It Works

| Environment | Storage | Permanent? |
|---|---|---|
| `npm run dev` (local) | Browser localStorage | Only on that browser |
| Vercel (with Blob) | Vercel Blob cloud | Yes — saved forever |

## How to Use

1. Open the app — sample analyses load automatically on first visit
2. Click any analysis in the sidebar to view it
3. Upload new `.jsx` analysis files using the upload area
4. Remove analyses with the × button

## Analysis File Format

Each analysis file should be a self-contained React component:

```jsx
import { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("Overview");
  // ... your analysis UI
  return <div>...</div>;
}
```

Only `useState`, `useEffect`, `useMemo`, and `useCallback` from React are available inside uploaded files.

## Build for Production

```bash
npm run build
npm run preview
```
