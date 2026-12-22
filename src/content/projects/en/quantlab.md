---
pageSlug: "quantlab"
lang: "en"
title: "QuantLab"
summary: "A local research and paper-trading terminal for exploring quantitative strategies on crypto markets: public market data in, simulated orders and ledgers out, nothing traded for real."
kind: "software"
order: 6.5
featured: false
stack: "Python · SQLite · WebSocket"
period: "Nov 2026 – present"
image: "/assets/quantlab-dashboard.png"
status: "Personal research tooling; paper trading only, no exchange keys or real funds."
links: [{"label": "Source", "url": "https://github.com/Jelly-RayTian/QuantLab"}]
---

An interest project for learning quantitative research, not professional trading experience.

## What it does
- Streams public Kraken order books over WebSocket, keeps ten levels per side and checks each update with the exchange's CRC32 checksum; a failed check invalidates the book until a fresh verified snapshot arrives.
- Runs simulated orders against those books, with balances, positions and fills written to a local SQLite ledger. Spot and perpetual futures use separate ledgers.
- A strategy registry (momentum, mean reversion, trend following, volume and volatility breakouts) and research replays on their own temporary ledgers.
- Starts without exchange SDKs, API keys, a wallet or payment.
