# Striver Empire Automation

A Vercel-hosted Android App distribution web page paired with the native **Striver** Android application (`android-app/`) and local Python CLI automation (`main.py`).

## Vercel-First Project Structure

```text
Striver-Empire-automation/
├── package.json                   # Root Next.js app (zero-config Vercel detection)
├── next.config.ts                 # Next.js + Turbopack + inline video & APK headers
├── vercel.json                    # Vercel framework, APK download & security headers
├── .vercelignore                  # Excludes Android source & Python CLI files from Vercel
├── tsconfig.json
├── eslint.config.mjs
├── public/
│   ├── downloads/Striver.apk      # Direct-download Android application package
│   ├── images/striver-icon.png    # Striver app icon
│   └── video/                     # Full-screen 4K looping background video + poster
├── src/
│   ├── app/                       # Next.js App Router download page
│   └── components/                # Apple Liquid Glass Header, BackgroundVideo & Footer
├── android-app/                   # Standalone Kotlin + Jetpack Compose Android app
├── main.py                        # Local Python CLI entry point
├── DEPLOYMENT.md                  # Vercel deployment guide (no external worker needed)
├── pytest.ini
├── requirements.txt               # Local Python CLI & test dependencies
├── .env.example
├── config/
│   └── settings.json              # Site URLs, categories, duplicate policy & report settings
├── core/                          # Config loader, exceptions, logging, dataclasses
├── processor/                     # '<Category> <Discount>%' parser & Decimal calculator
├── scraper/                       # Category/subcategory tree & product detail scrapers
├── generator/                     # OpenPyXL Excel & single-page ReportLab PDF generators
├── tests/                         # Python CLI unit tests (pytest)
├── logs/                          # Rotating execution logs
└── output/
    ├── Excel/                     # Generated .xlsx files
    └── PDF/                       # Generated .pdf files
```

## Web App on Vercel

The Next.js web app runs 100% standalone on Vercel with **zero backend servers or Render workers**:

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run build
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel deployment details.

## Local Python CLI & Tests (Optional)

```bash
cd /Users/umang/Music/Striver-Empire-automation

python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
playwright install chromium

# Run CLI extractions
.venv/bin/python main.py --task "women 25%"
.venv/bin/python main.py --task "beauty and cosmetics 5%"
.venv/bin/python main.py --task "women formal pant 5%" --on-duplicate number

# Run Python unit tests
.venv/bin/pytest -v
```
