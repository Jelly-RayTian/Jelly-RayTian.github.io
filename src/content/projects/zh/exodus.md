---
pageSlug: "exodus"
lang: "zh"
title: "Exodus（Clear Council）"
summary: "把多伦多市议会的一份议程事项变成一个通俗语言页面，每句话都链接到官方记录中的原文。CIVIC Hack 2026 获奖：最佳叙事与可视化。"
kind: "hackathon"
order: 10
featured: true
stack: "TypeScript · MapLibre · 静态网站"
period: "2026 年 11 月"
status: "CIVIC Hack 2026 获奖：Best storytelling and visualizations（27 个提交中的 6 个获奖团队之一）。团队四人。"
image: "/assets/exodus-map.jpg"
links:
  - label: "在线网站"
    url: https://csclub.uwaterloo.ca/~j49ni/exodus/
  - label: "Devpost 项目"
    url: https://devpost.com/software/exodus-czjiq5
  - label: "团队仓库"
    url: https://github.com/CommunihacksSeed/exodus
  - label: "我的 pull request"
    url: https://github.com/CommunihacksSeed/exodus/pulls?q=author%3AJelly-RayTian
---

## 做什么
居民在多伦多的 3D 地图上点一个标记，就能看到提案内容、目前谁已经做了什么决定，以及自己还能不能发表意见。每句话都链接到市政府官方记录中的原文；如果在原文里找不到引用，构建就拒绝发布。

CIVIC Hack 2026 是滑铁卢大学 Future Cities Institute 主办的线上黑客松（2026 年 11 月 12–14 日）。

## 我的部分
我在团队仓库里指导并合并了借助 AI 完成的 pull request（目前已合并 11 个）：

- 安全加固：内容安全策略、链接白名单、地理编码检查和 CI。
- 游戏风格的 3D 决策地图，带时间段切换、导览和驾驶模式。
- 说明页面：决策是怎么做出的、带悬停提示的词汇表、我们如何核对、“我的选区”。
- 英文 / 法文 / 中文界面和离线支持。
- 修复地图瓦片中异常建筑形状导致整个页面空白的问题。
- 对全部 15 条解释的人工复核签字。

## 披露
项目的 Devpost 页面披露：摘要由 AI 模型起草，大部分代码借助 AI 编写；上线的网站本身不使用 AI。Exodus 是独立原型，不是多伦多市政府的服务。
