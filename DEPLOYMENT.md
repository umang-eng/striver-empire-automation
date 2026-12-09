# Vercel Deployment Guide

This repository uses a **Vercel-only root layout** (`src/`, `public/`, `package.json`, `next.config.ts`, `vercel.json`) with **no external backend server** and **no Render worker**.

## Why No Render Backend Is Needed

- **Web App (Vercel):** Serves only the Liquid Glass UI and static downloadable assets (`/downloads/Striver.apk` and `/video/background.mp4`) directly from Vercel's CDN.
- **Android App (`android-app/`):** Runs all Striver Empire scraping, price calculation, Excel generation, and PDF generation natively on the Android device.
- **No Environment Variables or API Routes:** `PYTHON_WORKER_URL`, `BACKEND_API_KEY`, PostgreSQL, and Render are not used.

## Deploy on Vercel

1. Import `https://github.com/umang-eng/striver-empire-automation` in Vercel with:
   - **Root Directory:** `.`
   - **Framework Preset:** `Next.js`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
2. No Environment Variables are required.
3. Click **Deploy**.

> **Note:** If you previously connected Render environment variables (`PYTHON_WORKER_URL`, `BACKEND_API_KEY`, `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`) in Vercel or had a Render service running, you can safely delete them.

## Local Development (macOS)

```bash
cd /Users/umang/Music/Striver-Empire-automation
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
