---
pageSlug: "seedflow"
lang: "zh"
title: "SeedFlow"
summary: "在 CommuniHacks 2026 上为 Youth in Food Systems 做的种子申请、库存与订单管理原型：从申请到审核、打包和配送，串成一条流程。"
kind: "hackathon"
order: 11
featured: true
stack: "TypeScript · Next.js · Cloudflare Workers · D1"
period: "2026 年 11 月"
status: "黑客松原型，演示数据均为虚构；并非该组织的官方或认可服务。未获奖。"
image: "/assets/seedflow-dashboard.jpg"
links:
  - label: "团队仓库"
    url: https://github.com/CommunihacksSeed/Seedtrack
  - label: "我的 pull request"
    url: https://github.com/CommunihacksSeed/Seedtrack/pull/5
---

## 做什么
Youth in Food Systems（Seeds of Diversity Canada 的项目）通过在线表单接收种子申请，再手动对照库存核对。SeedFlow 把这些步骤串起来：申请、审核、库存核对、批准时预留库存、打包、配送时扣减库存。没有清点过的库存不会被当成 0，所以没人数过的种子不能被分配出去。

CommuniHacks 2026 是在滑铁卢举行的 24 小时黑客松（2026 年 11 月 7–8 日），团队做的是 Challenge 3。

## 我的部分
我合并的 pull request（#5）简化了审核、清点和打包流程。团队使用了 AI 编程助手。

截图是用仓库自带的虚构演示数据在本地运行的界面。
