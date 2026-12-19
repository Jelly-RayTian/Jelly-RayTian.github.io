---
pageSlug: "mathlab"
lang: "en"
title: "MathLab Studio"
summary: "A local-first workbench for mathematical research that tracks open proof obligations, model reviews, and Lean 4 checks."
kind: "software"
order: 0.5
featured: true
stack: "TypeScript · React · SQLite · Lean 4"
period: "Dec 2026"
status: "Public source code on GitHub."
image: "/assets/mathlab-en.jpg"
links: [{"label": "Source and setup", "url": "https://github.com/Math-Eray/mathlab-studio"}, {"label": "Muse discovery and research recovery", "url": "https://github.com/Math-Eray/mathlab-studio/pull/13"}]
---

MathLab Studio started as a fork of Cezar. I worked on the mathematical research workflow, including problem discovery, the research timeline, and an option to use one prover at a time.

## From a conjecture to a checkable result

- Start with a precise statement, scout possible problems with Muse, or resume a project recovered from GitHub.
- Track candidates, lemmas, review objections, and unresolved obligations so a later run can pick up from the actual gap.
- Run adversarial reviews, check supported formal proofs with Lean 4, and export a package containing the manuscript and verification records.

The workbench distinguishes a model's claim, a reviewed proof, and a Lean-checked proof. A known theorem can be useful for testing the workflow, while the novelty audit records it as a known result.
