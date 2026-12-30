# Dextro — Use Case Specification v1.0 (Deduplicated App)

An interactive, zero-build static web app presenting the deduplicated **Dextro Use Case Specification v1.0** (`UC-001` through `UC-040`).

## What Was Deduplicated
- **39,584 raw words → 33,989 structured words** (−5,595 words / −14.1%)
- **90 repeated statutory citations → 27 canonical entries** grouped into **9 Compliance Packs (`COMP-*`)** (including 3 exact intra-cell duplicates removed in `UC-004`, `UC-005`, and `UC-027`)
- **12 cross-cutting Core Rules (`R-01`–`R-12`)** hoisted into a single Registry instead of repeated across 8–16 use cases each
- **160 redundant UC metadata header rows** removed (plus running headers/footers, Word TOC placeholders, and duplicate index listings)

## Features
- **Overview & Redundancy Audit** — Before/after summary, platform thesis, retained vs. new capabilities, and design principles
- **Use Cases Explorer (`UC-001`–`UC-040`)** — Full-text instant search (`/`), Part/Module/Core Rule filters, bookmarks (`localStorage`), Copy Markdown, deep links (`#uc/UC-015`)
- **Core Rules & Compliance Registry** — `R-01`–`R-12`, Verification Tiers (`V1`–`V3`), and `COMP-*` packs with clickable UC references
- **Categories Coverage Matrix (`A1`–`C2`)** — All 14 categories filterable by engagement archetype
- **Price Bands & Live Escrow/Commission Calculator** — Real-time GHS band validation, Rider leg fees (`10–30 GHS/km`), pass-through materials, tips, and 15% earner commission breakdown
- **Architecture, CRUD Matrix, Edge Cases & Glossary** — Appendices B, C, F & G
- **Open Questions & Markdown Export** — Appendix H plus downloadable `Dextro_Use_Case_Specification_v1_0_Deduplicated.md`

## Run Locally
Open `index.html` directly in any browser, or serve locally:
```bash
python3 -m http.server 8000
```

## Deploy to GitHub Pages
1. Push this repository to GitHub (branch `main`).
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to `Deploy from a branch`, **Branch** to `main`, and folder to `/ (root)`.
4. Save — your app will be live at `https://<your-username>.github.io/<repo-name>/`.
