---
pageSlug: "civicverse"
lang: "zh"
title: "CivicVerse"
summary: "为安大略省 St. Jacobs 做的社区门户演示：居民在地图上查看地点、服务和活动，向基于门户自身数据回答的助手提问，并上报非紧急问题；工作人员在后台处理这些报告。K-Dub Hacks 2026 第三名。"
kind: "hackathon"
order: 9.3
featured: true
stack: "TypeScript · React · MapLibre · Python · FastAPI"
period: "2026 年 11 月"
status: "K-Dub Hacks 2026 赛道 4「Smalltown Big Portal」第三名。与 Jun Xi Ni 两人组队。"
image: "/assets/kdub-civicverse.jpg"
award: { place: 3, label: "第三名 · K-Dub Hacks 2026" }
links:
  - label: "在线演示"
    url: https://csclub.uwaterloo.ca/~j49ni/civicverse/
  - label: "代码仓库"
    url: https://github.com/ItsMyHack/CivicVerse
  - label: "K-Dub Hacks 获奖名单"
    url: https://kdubhacks.com/recap
---

## 赛题
赛道 4 要求给一个小镇做它在互联网上的「门户」。

## 做什么
CivicVerse 是为 St. Jacobs（滑铁卢区 Woolwich 镇下属社区）做的门户演示。居民可以在地图上查看地点、服务和活动，向一个基于门户自身数据回答问题的助手提问，并上报非紧急问题。工作人员在后台处理这些工单，居民那边的页面会实时更新。

- 演示视图把居民端和工作人员端并排显示，两边各有独立的服务器会话。
- 示例角色（Resident、Staff、Admin）由服务器端控制权限。
- 没有配置模型接口时，助手会退回到固定规则回答。

这是独立的黑客松项目，不是 Woolwich 镇的官方服务，上报的问题不会发给市政部门。

## 比赛
K-Dub Hacks 2026，滑铁卢 Spur Innovation Center（2026 年 11 月 27–29 日）。赛道 4 有两支队伍并列第一，所以第三名就是紧随其后的名次。
