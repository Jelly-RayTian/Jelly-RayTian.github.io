---
pageSlug: "watdesk"
lang: "zh"
title: "WatDesk"
summary: "把 LEARN、Crowdmark、Odyssey 的 Waterloo 截止日期、考试和成绩放进同一个侧边栏，数据保存在你自己的浏览器里。"
kind: "software"
order: 1
featured: true
stack: "TypeScript · React · Vite · Edge extension"
period: "Oct 2026 – Present"
status: "v1.11.0 已在 Microsoft Edge 加载项商店和 GitHub 上线（2026-11-29 核对）。"
image: "/assets/watdesk.jpg"
imageDark: "/assets/watdesk-dark.jpg"
links: [{"label": "最新版本", "url": "https://github.com/Jelly-RayTian/WatDesk/releases/latest"}, {"label": "源码", "url": "https://github.com/Jelly-RayTian/WatDesk"}]
---

WatDesk 是独立学生项目，不是滑铁卢大学的产品。

## 功能
- 一条时间线汇总作业、小测和考试，按天分组，可按课程筛选。
- 两周工作量视图，提前看出哪几天任务集中。
- 考试页：倒计时、教室与座位、变更提醒。
- 可排序的成绩页，已公布成绩与估算分开显示。
- 日历与 `.ics` 导出、提醒、中英双语、浅色与深色，以及包括 Liquid Glass 在内的五种外观。
- 可选的只读“课程大纲”来源（v1.10.1）：读取课程大纲中明确写明日期的考核项；未公布的日期不会猜测。
- 可选的 Google 日历单向同步（v1.11.0）：写入一个独立的“WatDesk”日历，每小时自动更新，也可手动同步；不同课程使用不同颜色。
- 在工作量视图中悬停某一天，可查看当天的任务。
- 安静的后台同步：不抢占你的标签页，网站出问题时保留上一次的有效数据。

## 从学生反馈到 Google Calendar 同步

试用 WatDesk 的同学反馈，他们想直接在 Google Calendar 里查看课程截止日期和考试。根据这个需求，我加入了可选的同步功能。用户连接 Google 账号后，WatDesk 会将这些事项写入一个独立的 WatDesk 日历。

这项功能已在 [v1.11.0](https://github.com/Jelly-RayTian/WatDesk/releases/tag/v1.11.0) 发布。WatDesk 只申请 `calendar.app.created` 权限，只能访问它自己创建的那个日历，读不到你的其他日历和事件。

## 隐私设计
WatDesk 在你已登录的浏览器会话中读取各站点，不把学业数据上传到 WatDesk 后端。如果开启 Google Calendar 同步，截止日期和考试会写入你自己账号中的专用日历。WatDesk 不读取或保存密码、Cookie 和验证码，也不代交作业。匿名使用计数可在设置向导或设置中关闭，设置页会列出它发送的内容。

## 验证
v1.11.0 发布提交上的 CI 运行通过了类型检查、71 个测试文件共 297 个测试和生产构建。项目共有 10 个标签版本（最新 v1.11.0，2026-11-28）。
