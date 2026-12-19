<div align="center">

# Ray Tian — 个人作品集网站

**滑铁卢大学数学荣誉学士（Co-op）在读**  
数据驱动的问题解决 · 产品开发 · 开源软件贡献

[English](./README.md) | 简体中文

[![访问网站](https://img.shields.io/badge/个人网站-jelly--raytian.github.io-111827?style=flat-square)](https://jelly-raytian.github.io/zh/)
[![English Edition](https://img.shields.io/badge/English-jelly--raytian.github.io-374151?style=flat-square)](https://jelly-raytian.github.io/)
[![Deploy Site](https://github.com/Jelly-RayTian/Jelly-RayTian.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Jelly-RayTian/Jelly-RayTian.github.io/actions/workflows/deploy.yml)
[![Astro 5](https://img.shields.io/badge/技术栈-Astro%205%20%2B%20TypeScript-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)

</div>

---

## 简介

这是我的中英双语个人作品集网站源码仓库，部署在 GitHub Pages：

- 中文版：**[jelly-raytian.github.io/zh/](https://jelly-raytian.github.io/zh/)**
- 英文版：**[jelly-raytian.github.io](https://jelly-raytian.github.io/)**

网站上展示的项目、开源贡献和技术文章均附有公开仓库、Pull Request、发布版本或可核查的来源链接。

### 网站内容导航

| 页面 | 中文链接 | 英文链接 | 内容概览 |
| :--- | :--- | :--- | :--- |
| **概览** | [`/zh/`](https://jelly-raytian.github.io/zh/) | [`/`](https://jelly-raytian.github.io/) | 教育背景、工作经历、黑客松与竞赛、重点项目、开源贡献、研究与文章、技能与荣誉 |
| **经历** | [`/zh/experience/`](https://jelly-raytian.github.io/zh/experience/) | [`/experience/`](https://jelly-raytian.github.io/experience/) | 软件开发实习、黑客松、领导力与社区志愿服务 |
| **项目** | [`/zh/projects/`](https://jelly-raytian.github.io/zh/projects/) | [`/projects/`](https://jelly-raytian.github.io/projects/) | 独立项目与黑客松作品 —— **WatDesk**、**ctxport**、**QuantLab**、**像素搭子**、**Dynamite**、**MathLab**、**Exodus**、**Stasis**、**DataNexus**、**CivicVerse**、**WechatSignals** 等 |
| **开源** | [`/zh/open-source/`](https://jelly-raytian.github.io/zh/open-source/) | [`/open-source/`](https://jelly-raytian.github.io/open-source/) | 自动同步的外部 PR 贡献墙与案例记录（**PDFCraft**、**Madeira**、**Henge**、**Sherlock**、**job-ops**） |
| **研究** | [`/zh/systems/`](https://jelly-raytian.github.io/zh/systems/) | [`/systems/`](https://jelly-raytian.github.io/systems/) | Zenodo 预印本与技术报告、DEV Community / 知乎技术文章与系统探索笔记 |
| **安全** | [`/zh/security/`](https://jelly-raytian.github.io/zh/security/) | [`/security/`](https://jelly-raytian.github.io/security/) | 已公开的安全公告（GHSA）与相关安全研究记录 |
| **关于** | [`/zh/about/`](https://jelly-raytian.github.io/zh/about/) | [`/about/`](https://jelly-raytian.github.io/about/) | 个人简介、教育与录取、荣誉奖项、Bilibili 创作数据与公开联系方式 |

---

## 站点特点

- **原生中英双语**：英文根路径（`/`）与中文路径（`/zh/`）一一对应，自带语言切换与 `hreflang` SEO 标注。
- **数据自动同步**：通过 GitHub Actions 定时刷新外部开源 PR 状态（`src/content/data/prs.json`）与 Bilibili 公开主页统计数据（`src/content/data/bilibili.json`）。
- **轻量静态构建**：基于 **Astro 5** + **TypeScript** 生成纯静态页面，仅保留极少量原生客户端脚本用于主题切换、目录高亮和 PR 筛选。
- **自动化发布校验**：每次构建都会运行 `astro check`、`astro build` 和自定义产物检查脚本（`npm run verify`），核验页面完整性、站内链接和 SEO 标签。

---

## 联系方式

- **个人网站**：[jelly-raytian.github.io/zh/](https://jelly-raytian.github.io/zh/)
- **GitHub**：[@Jelly-RayTian](https://github.com/Jelly-RayTian)
- **LinkedIn**：[Ray Tian](https://www.linkedin.com/in/ray-tian-604726444/)

---

## 本地运行

```bash
npm install
npm run dev       # 启动本地开发服务器
npm run check     # 运行 Astro / TypeScript 类型检查
npm run build     # 构建静态产物到 dist/
npm run verify    # 运行构建后检查（页面、内部链接、SEO 等）
```

<details>
<summary><strong>目录结构与自动部署说明</strong></summary>

```text
src/
  pages/[...lang]/          成对的英文 (/) 与中文 (/zh/) 页面路由
    index.astro             主概览页
    experience/  projects/  open-source/  systems/  about/
    projects/[slug].astro   Markdown 驱动的项目详情页
    systems/[slug].astro    Markdown 驱动的研究与系统文章页
  layouts/BaseLayout.astro  公共布局、SEO、Open Graph、hreflang
  components/               Header、Footer、Entry、WorkEntry、PrWall、PrExplorer 等组件
  content/
    projects/{en,zh}/*.md   项目详情文档
    systems/{en,zh}/*.md    研究与系统探索文章
    data/                   content.json、prs.json、bilibili.json、cases.json、pages.ts、work.ts
  i18n/ui.ts                双语路由与界面文案
  lib/                      数据与路径辅助函数
  scripts/                  轻量客户端脚本（主题、导航高亮、PR 筛选）
  styles/global.css         全局样式
public/assets/              项目截图与静态资源
scripts/                    产物校验与自动数据更新脚本
.github/workflows/          GitHub Actions 定时刷新与 GitHub Pages 部署配置
```

- **自动部署**：`.github/workflows/deploy.yml` 在推送到 `main`、每 30 分钟定时触发或手动触发时运行；数据有更新会自动提交快照，并通过 `astro check`、`astro build` 与 `npm run verify` 校验后发布到 GitHub Pages。
- **手动刷新数据**：
  - `node scripts/update-prs.mjs` — 刷新外部 PR 状态快照
  - `node scripts/update-bilibili.mjs` — 刷新 Bilibili 公开统计数据

</details>
