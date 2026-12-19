---
pageSlug: "mathlab"
lang: "zh"
title: "MathLab Studio"
summary: "本地优先的数学研究工作台，用来追踪待证引理、模型审稿和 Lean 4 验证。"
kind: "software"
order: 0.5
featured: true
stack: "TypeScript · React · SQLite · Lean 4"
period: "2026 年 12 月"
status: "源码已在 GitHub 公开。"
image: "/assets/mathlab-zh.jpg"
links: [{"label": "源码与安装说明", "url": "https://github.com/Math-Eray/mathlab-studio"}, {"label": "Muse 选题和研究恢复", "url": "https://github.com/Math-Eray/mathlab-studio/pull/13"}]
---

MathLab Studio 由 Cezar 分支发展而来。我参与了数学研究工作流的开发，包括 Muse 选题、可视化研究路线，以及一次由一个模型求证的模式。

## 从猜想到可核验的成果

- 从明确的数学命题开始，也可以让 Muse 寻找候选问题，或从 GitHub 恢复已有研究。
- 记录证明候选、引理、审稿异议和未完成的证明义务，下次可以从具体缺口接着做。
- 运行对抗审稿，用 Lean 4 检查支持形式化的证明，并导出包含论文稿和验证记录的成果包。

工作台会明确显示结论目前是模型提出的、已经审稿的，还是通过了 Lean 内核验证。已知定理也可以用来测试工作流，原创性审核会记录其已知状态。
