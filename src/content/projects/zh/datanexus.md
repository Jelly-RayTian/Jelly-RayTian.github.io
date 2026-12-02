---
pageSlug: "datanexus"
lang: "zh"
title: "DataNexus"
summary: "把小型制造商的网站、PDF 规格书和表格变成结构化的产品记录，每个数值都能追溯到它来自的网页、表格行或页面元素。K-Dub Hacks 2026 第二名。"
kind: "hackathon"
order: 9.2
featured: true
stack: "Python · FastAPI · React · TypeScript · SQLite"
period: "2026 年 11 月"
status: "K-Dub Hacks 2026 赛道 2「Your Data, Working for You」第二名。与 Jun Xi Ni 两人组队。"
image: "/assets/kdub-datanexus.jpg"
award: { place: 2, label: "第二名 · K-Dub Hacks 2026" }
links:
  - label: "在线演示"
    url: https://csclub.uwaterloo.ca/~j49ni/datanexus/
  - label: "代码仓库"
    url: https://github.com/ItsMyHack/DataNexus
  - label: "K-Dub Hacks 获奖名单"
    url: https://kdubhacks.com/recap
---

## 赛题
赛道 2 要求把一家小型制造商的网站和杂乱文档，整理成可用于贸易合规的产品数据。

## 做什么
DataNexus 读取制造商的网页、PDF 规格书和表格，生成结构化的产品记录。每个数值都链接回它来自的网页、表格行或 HTML 元素。导出之前，由审核人处理数据冲突，并写明理由。

- 提供示例角色（Owner、Analyst、Reviewer、Viewer），权限由服务器端控制。
- 文件解析在带资源限制和超时的沙盒子进程中运行；网页导入使用会拦截内网地址请求的抓取器。
- 它不是海关或合规产品：就绪度只按演示用的示例规则计算，税则编码是演示用的候选值而不是真实的 HS 编码，也不会向任何地方提交数据。

## 比赛
K-Dub Hacks 2026，滑铁卢 Spur Innovation Center（2026 年 11 月 27–29 日）。
