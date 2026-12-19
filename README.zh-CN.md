<div align="center">

# 你好，我是 Ray Tian

**滑铁卢大学数学荣誉学士（Co-op）在读**  
做实用的软件工具 · 参与开源项目 · 探索数据、数学与底层系统

[English](./README.md) | 简体中文

[![个人网站](https://img.shields.io/badge/个人网站-jelly--raytian.github.io-111827?style=flat-square)](https://jelly-raytian.github.io/zh/)
[![English Site](https://img.shields.io/badge/English-jelly--raytian.github.io-374151?style=flat-square)](https://jelly-raytian.github.io/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ray%20Tian-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ray-tian-604726444/)
[![GitHub](https://img.shields.io/badge/GitHub-@Jelly--RayTian-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Jelly-RayTian)

</div>

---

## 关于我

目前在**滑铁卢大学（University of Waterloo）**读数学荣誉学士（Co-op），关注软件工程、数据分析和量化问题求解。平时喜欢把具体痛点做成能用的工具——不管是帮同学整合课程 DDL 的浏览器插件、复现并修掉开源项目里的 bug，还是折腾数据分析和底层系统。

学习写代码之外，平时打**乒乓球**、下**围棋**、弹**钢琴**，爱玩音游（**osu!mania**），也在 Bilibili 持续运营自媒体账号（累计播放 300 万+）。

---

## 近期亮点

- **黑客松获奖（2026 年 11 月）**
  - **K-Dub Hacks 2026**（滑铁卢 48 小时线下赛，41 个项目）—— 赛道 3 第一名（[Stasis](https://github.com/ItsMyHack/Stasis)）、赛道 2 第二名（[DataNexus](https://github.com/ItsMyHack/DataNexus)）、赛道 4 第三名（[CivicVerse](https://github.com/ItsMyHack/CivicVerse)）
  - **CIVIC Hack 2026**（滑铁卢大学 Future Cities Institute）—— 最佳叙事与可视化奖（[Exodus](https://devpost.com/software/exodus-czjiq5)）
- **竞赛**
  - **Kaggle · Santa 2026** —— 队长（`Waterloo Hackers`），公开榜**前 10.2%**（672 / 6,611 支队伍）
  - **Euclid 数学竞赛 2025** —— **83 / 100**
- **研究与安全披露**
  - **Zenodo 预印本** —— [AI 助手记忆迁移研究](https://doi.org/10.5281/zenodo.25234089) · [OEIS A340896 证明与 Lean 4 形式化](https://doi.org/10.5281/zenodo.24671123) · [OEIS A245212 约化恒等式与 Lean 4 形式化](https://doi.org/10.5281/zenodo.24670719)
  - **Zenodo 技术报告** —— [When Startup Failures Look the Same](https://doi.org/10.5281/zenodo.24096966)（Madeira 启动诊断分析）
  - **安全公告署名** —— [`py-pdf/pypdf` GHSA-rv89-cpj4-746j](https://github.com/py-pdf/pypdf/security/advisories/GHSA-rv89-cpj4-746j)
- **开源贡献** —— 向 **PDFCraft**、**Madeira**、**Henge**、**job-ops**、**Sherlock** 等外部项目提交并合并多项修复（[查看完整 PR 墙 →](https://jelly-raytian.github.io/zh/open-source/)）

---

## 代表项目

| 项目 | 简介 |
| :--- | :--- |
| **[WatDesk](https://github.com/Jelly-RayTian/WatDesk)** | 面向滑铁卢学生的本地优先 Edge 扩展，聚合 LEARN、Crowdmark 与 Odyssey 截止日期并支持 Google 日历同步（TypeScript、React · 已上架 Edge 商店） |
| **[ctxport](https://github.com/Memoryport/ctxport)** | 本地优先的 Python 工具与 MCP 服务，用于在不同 AI 助手之间迁移历史对话与结构化记忆 |
| **[QuantLab](https://jelly-raytian.github.io/zh/projects/quantlab/)** | 量化研究与策略实验工作台 |
| **[MathLab](https://jelly-raytian.github.io/zh/projects/mathlab/)** | 交互式数学可视化与探索应用 |
| **[WechatSignals](https://github.com/Jelly-RayTian/WechatSignals)** | 隐私优先的 macOS 本地单聊分析工具（TypeScript、Swift） |

更多项目、文章与完整经历见个人网站：**[jelly-raytian.github.io/zh/](https://jelly-raytian.github.io/zh/)**。

---

## 经历与教育

- **Power Swytch** —— 兼职分析师（即将入职 · 量化电力交易 · 远程）
- **上海鑫磊信息技术有限公司（Shinsoft）** —— 软件开发实习生（2026 年 6–8 月 · 上海）
- **滑铁卢大学（University of Waterloo）** —— 数学荣誉学士，Co-op（2026 年 9 月入学 · 首个 Co-op 学期 2027 年 5–8 月）

---

<details>
<summary><strong>关于本仓库构建（Astro 5 + TypeScript）</strong></summary>

本仓库通过 GitHub Actions 自动构建并部署 **[jelly-raytian.github.io](https://jelly-raytian.github.io/zh/)**（英文 `/`、中文 `/zh/`）。

```bash
npm install
npm run dev       # 本地开发预览
npm run check     # Astro / TypeScript 检查
npm run build     # 构建静态站点到 dist/
npm run verify    # 构建后页面、链接与 SEO 校验
```

</details>
