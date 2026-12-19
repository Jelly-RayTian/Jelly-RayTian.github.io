<div align="center">

# Ray Tian — Personal Portfolio

**Honours Mathematics (Co-op) student at the University of Waterloo**  
Data-driven problem solving · Product development · Open-source software

English | [简体中文](./README.zh-CN.md)

[![Live Site](https://img.shields.io/badge/Website-jelly--raytian.github.io-111827?style=flat-square)](https://jelly-raytian.github.io/)
[![Chinese Edition](https://img.shields.io/badge/中文版-/zh/-374151?style=flat-square)](https://jelly-raytian.github.io/zh/)
[![Deploy Site](https://github.com/Jelly-RayTian/Jelly-RayTian.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Jelly-RayTian/Jelly-RayTian.github.io/actions/workflows/deploy.yml)
[![Astro 5](https://img.shields.io/badge/Built%20with-Astro%205%20%2B%20TypeScript-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)

</div>

---

## Overview

This repository powers my bilingual personal website at **[jelly-raytian.github.io](https://jelly-raytian.github.io/)** (and **[jelly-raytian.github.io/zh/](https://jelly-raytian.github.io/zh/)**).  
Every project, open-source contribution, and technical write-up on the site is backed by public repositories, pull requests, releases, or verifiable references.

### What's on the site

| Section | English | 中文 | What you'll find |
| :--- | :--- | :--- | :--- |
| **Overview** | [`/`](https://jelly-raytian.github.io/) | [`/zh/`](https://jelly-raytian.github.io/zh/) | Education, work experience, hackathons, selected projects, open source, research, skills, and honours |
| **Experience** | [`/experience/`](https://jelly-raytian.github.io/experience/) | [`/zh/experience/`](https://jelly-raytian.github.io/zh/experience/) | Software development internship, hackathons, leadership, and community work |
| **Projects** | [`/projects/`](https://jelly-raytian.github.io/projects/) | [`/zh/projects/`](https://jelly-raytian.github.io/zh/projects/) | Independent tools & hackathon builds — **WatDesk**, **ctxport**, **QuantLab**, **Pixel Buddies**, **Dynamite**, **MathLab**, **Exodus**, **Stasis**, **DataNexus**, **CivicVerse**, **WechatSignals**, and more |
| **Open Source** | [`/open-source/`](https://jelly-raytian.github.io/open-source/) | [`/zh/open-source/`](https://jelly-raytian.github.io/zh/open-source/) | Live-synced pull request wall and maintainer-verified contributions (**PDFCraft**, **Madeira**, **Henge**, **Sherlock**, **job-ops**) |
| **Research** | [`/systems/`](https://jelly-raytian.github.io/systems/) | [`/zh/systems/`](https://jelly-raytian.github.io/zh/systems/) | Zenodo preprint & technical report, published articles on DEV Community & Zhihu, and systems exploration notes |
| **Security** | [`/security/`](https://jelly-raytian.github.io/security/) | [`/zh/security/`](https://jelly-raytian.github.io/zh/security/) | Responsible disclosure advisories (GHSA) and related security write-ups |
| **About** | [`/about/`](https://jelly-raytian.github.io/about/) | [`/zh/about/`](https://jelly-raytian.github.io/zh/about/) | Background, education, honours, creative work (Bilibili stats), and public contact links |

---

## Highlights

- **Bilingual by design** — Full English (`/`) and Simplified Chinese (`/zh/`) routes with paired pages, localized copy, and `hreflang` metadata.
- **Automated data sync** — GitHub Actions periodically refreshes external pull request statuses (`src/content/data/prs.json`) and public Bilibili channel metrics (`src/content/data/bilibili.json`) before redeploying.
- **Zero-framework bloat** — Static HTML/CSS output from **Astro 5** and **TypeScript**, with minimal vanilla client scripts for theme toggling, section highlighting, and PR filtering.
- **Automated quality checks** — Every build runs `astro check`, `astro build`, and a custom post-build verification script (`npm run verify`) validating routes, internal links, SEO tags, and content boundaries.

---

## Connect

- **Website**: [jelly-raytian.github.io](https://jelly-raytian.github.io/)
- **GitHub**: [@Jelly-RayTian](https://github.com/Jelly-RayTian)
- **LinkedIn**: [Ray Tian](https://www.linkedin.com/in/ray-tian-604726444/)

---

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm run check     # Run Astro / TypeScript checks
npm run build     # Build static site into dist/
npm run verify    # Run post-build checks (pages, internal links, SEO)
```

<details>
<summary><strong>Project Structure & Deployment Details</strong></summary>

```text
src/
  pages/[...lang]/          Paired EN (/) and ZH (/zh/) routes
    index.astro             Main overview page
    experience/  projects/  open-source/  systems/  about/
    projects/[slug].astro   Markdown-driven project detail pages
    systems/[slug].astro    Markdown-driven research & systems articles
  layouts/BaseLayout.astro  Shared layout, SEO, Open Graph, hreflang
  components/               Header, Footer, Entry, WorkEntry, PrWall, PrExplorer, etc.
  content/
    projects/{en,zh}/*.md   Project write-ups
    systems/{en,zh}/*.md    Systems & research articles
    data/                   content.json, prs.json, bilibili.json, cases.json, pages.ts, work.ts
  i18n/ui.ts                Routes and localized UI strings
  lib/                      Data and path helpers
  scripts/                  Lightweight client scripts (theme, nav, PR filter)
  styles/global.css         Site styling
public/assets/              Project screenshots and media
scripts/                    Build verification and automated data refresh scripts
.github/workflows/          CI/CD workflow for scheduled data sync & GitHub Pages deploy
```

- **Deployment**: `.github/workflows/deploy.yml` runs on push to `main`, on a 30-minute schedule, or via manual dispatch. It refreshes public PR/Bilibili snapshots when changed, validates the build with `astro check`, `astro build`, and `npm run verify`, and publishes `dist/` to GitHub Pages.
- **Manual data refresh**:
  - `node scripts/update-prs.mjs` — refresh external pull request snapshot
  - `node scripts/update-bilibili.mjs` — refresh public Bilibili profile stats

</details>
