---
pageSlug: "quantlab"
lang: "zh"
title: "QuantLab"
summary: "本机运行的量化研究与模拟交易终端，用来在加密货币市场上探索量化策略：接入公开行情，输出模拟委托和账本，不做任何真实交易。"
kind: "software"
order: 6.5
featured: false
stack: "Python · SQLite · WebSocket"
period: "2026 年 11 月至今"
image: "/assets/quantlab-dashboard.png"
status: "个人研究工具；只做模拟交易，不使用交易所密钥或真实资金。"
links: [{"label": "源码", "url": "https://github.com/Jelly-RayTian/QuantLab"}]
---

这是出于兴趣、用来学习量化研究的项目，不代表专业交易经验。

## 做什么
- 通过 WebSocket 接收 Kraken 公开盘口，每侧保留十档，并用交易所的 CRC32 校验核对每次更新；校验失败时盘口作废，直到收到新的、校验通过的快照。
- 基于这些盘口执行模拟委托，余额、持仓和成交写入本机 SQLite 账本；现货和永续合约使用独立账本。
- 内置策略注册表（动量、均值回归、趋势跟踪、量能突破、波动率突破），研究回放使用独立的临时账本。
- 启动时无需安装交易所 SDK、输入密钥、连接钱包或付费。
