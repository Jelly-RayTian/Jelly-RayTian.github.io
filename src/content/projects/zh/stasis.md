---
pageSlug: "stasis"
lang: "zh"
title: "Stasis"
summary: "帮小型制造商从现有的杂乱资料里准备 ISO 9001 认证：员工把照片、邮件、表格和语音直接丢进来，Stasis 把它们对应到标准条款，并指出还缺什么。K-Dub Hacks 2026 第一名。"
kind: "hackathon"
order: 9.1
featured: true
stack: "TypeScript · Node.js · SQLite · Docker"
period: "2026 年 11 月"
status: "K-Dub Hacks 2026 赛道 3「Audit-Ready, Faster」第一名。与 Jun Xi Ni 两人组队。"
image: "/assets/kdub-stasis.jpg"
award: { place: 1, label: "第一名 · K-Dub Hacks 2026" }
links:
  - label: "在线演示"
    url: https://csclub.uwaterloo.ca/~j49ni/stasis/
  - label: "代码仓库"
    url: https://github.com/ItsMyHack/Stasis
  - label: "K-Dub Hacks 获奖名单"
    url: https://kdubhacks.com/recap
---

## 赛题
赛道 3 要求帮助一家小型制造商更快、更便宜地达到 ISO 9001 认证要求。

## 做什么
「不用整理，直接丢进来。」员工把手头已有的东西直接交上来：流转单照片、邮件、表格、手机上随手打的一句话、巡视车间时录的视频。Stasis 把这些材料整理成对应 ISO 9001:2015 条款的证据，指出缺口，起草缺失的文件，并向具体员工询问只有他们才知道的信息。最终仍由人来审核和签字。

- 每个客户有独立的登录；密码只保存加盐哈希，会话会过期。
- 管理员权限和签字权限分开，服务器会记录每一项是谁提交、谁批准的。
- 没有模型密钥时，它用关键词规则离线运行，整个流程不依赖任何外部服务也能演示。

## 比赛
K-Dub Hacks 2026 是在滑铁卢 Spur Innovation Center 举办的 48 小时、四赛道黑客松（2026 年 11 月 27–29 日）：78 名参赛者、41 个项目、11 支获奖队伍。
