# HealthTürkiye Global Health Tourism Intelligence Platform

Official staging web application & automated live-data backend designed for seamless integration into **healthturkiye.gov.tr** (Republic of Türkiye Ministry of Health / USHAŞ).

## Architecture (Zero Local Install Required)
- **Frontend:** Pure modular HTML/CSS/ES6 + **MapLibre GL JS** (GPU vector map with OpenFreeMap Positron tiles, zero API key) + **4 full languages** (`EN`, `TR`, `DE`, `AR` with automatic Arabic RTL mirroring).
- **Embed Mode for `healthturkiye.gov.tr`:** Append `?embed=true` to the URL (e.g. `https://your-site.pages.dev/?embed=true&lang=en`) to automatically hide the outer navbar and footer when embedding inside the main portal.
- **Automated Live Backend:** `.github/workflows/update-live-data.yml` runs `scripts/update_live_data.py` every 3 hours on GitHub's cloud servers to refresh:
  1. `data/index_live.json` — World Bank WDI v2 indicators + live USD/TRY/EUR/GBP exchange rates
  2. `data/news_live.json` — Turkish (Anadolu Ajansı / HealthTürkiye) & International RSS/Atom news feeds
  3. `data/alerts_live.json` — Active scam/disinformation alerts + 5-language GDELT DOC 2.0 surge telemetry

## Adding the 3 Editorial Photographs
Place the 3 generated photographs in `assets/images/` with these exact names:
- `assets/images/hero-istanbul.jpg`
- `assets/images/clinical-care.jpg`
- `assets/images/robotic-suite.jpg`

## Hosting on Cloudflare Pages ($0/month)
1. Push/upload this repository to GitHub.
2. In GitHub → **Actions** tab, click **Update HealthTürkiye Live Intelligence Feeds** → **Run workflow** once to populate live data immediately.
3. In **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**.
4. Leave **Framework preset** as `None`, leave **Build command** blank, leave **Build output directory** blank (or `/`), and click **Save and Deploy**.
