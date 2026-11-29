---
pageSlug: "dynamite"
lang: "zh"
title: "Dynamite Offline Rating"
summary: "在 iOS 音游 Dynamite（炸药）官服关闭后恢复个人 Rating：每打完一张谱面就在本机记录成绩，本地计算 R 值和 Best 20，提供 Best 20 成绩页和本地账号。"
kind: "software"
order: 0.4
featured: true
stack: "Objective-C · C · ARM64 汇编 · Python · SQLite"
period: "2026 年 11 月"
status: "已发布 v1.0.0（附未签名 IPA，截至 2026-11-29 下载 63 次）。在 iPad Pro / iOS 26.6.2 上验证；只支持 Dynamite 1.0.2（build 59）。"
image: "/assets/dynamite-best20.jpg"
links:
  - label: "源码"
    url: https://github.com/Jelly-RayTian/dynamite-offline-rating
  - label: "发布 v1.0.0"
    url: https://github.com/Jelly-RayTian/dynamite-offline-rating/releases/tag/v1.0.0
---

## 为什么做
Dynamite 的官服在 2022 年 6 月关闭。游戏还能离线游玩，但个人 Rating 是在服务器上计算的，客户端里没有计算公式，成绩也就再也没有地方记录。

## 怎么实现
- 在游戏里加入一个小的原生模块（`OfflineRating.dylib`）。它挂钩结算画面上传成绩时调用的函数：这个函数在联网之前就已经拿到分数和判定数据。模块通过 Unity 的 IL2CPP C API 读取游戏对象。
- 每一局成绩通过游戏自带的曲目索引对应到具体谱面，用社区还原的 Rating 公式（不是官方公式）计算，并存进 App「文稿」目录里的 SQLite。
- Best 20 成绩页显示排名前 20 的谱面，带曲绘、难度颜色和 FC / AP 标记；游戏顶栏的 R 值同步成本地总分。
- 游戏的注册按钮改为创建本地账号，每个账号有独立的成绩库；密码只保存加盐哈希。
- IPA 补丁脚本会先逐项校验二进制，不认识的版本一律拒绝修改，原文件始终不会被改动。

## 验证
实机（iPad Pro，iOS 26.6.2）：抓取真实成绩、真实成绩的 R 值与参考引擎一致、顶栏 R 值、登录和切换本地账号、曲绘解密、Best 20 成绩页。非实机：汇编跳板通过 2000 次循环压力测试，Rating 引擎对照 2000 组生成数据，定数查表 397/397。

未验证：其他 Dynamite 版本、其他 iOS 版本、当前注册卡片的提交流程、修改密码表单。

## 局限
定数只覆盖官服关闭时社区已测出的 397 张排位谱面，之后新导入的谱面显示为「未定级」。项目不提供谱面文件。源码仅供个人、非商业使用，与游戏版权方无关。截图使用示例数据。
