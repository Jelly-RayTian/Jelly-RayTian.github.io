---
pageSlug: "datanexus"
lang: "en"
title: "DataNexus"
summary: "Turns a small manufacturer's website, PDF spec sheets and spreadsheets into structured product records, with every value linked back to the page, row or element it came from. 2nd place, K-Dub Hacks 2026."
kind: "hackathon"
order: 9.2
featured: true
stack: "Python · FastAPI · React · TypeScript · SQLite"
period: "Nov 2026"
status: "2nd place, Track 2 — Your Data, Working for You, K-Dub Hacks 2026. Two-person team with Jun Xi Ni."
image: "/assets/kdub-datanexus.jpg"
award: { place: 2, label: "2nd place · K-Dub Hacks 2026" }
links:
  - label: "Live demo"
    url: https://csclub.uwaterloo.ca/~j49ni/datanexus/
  - label: "Repository"
    url: https://github.com/ItsMyHack/DataNexus
  - label: "K-Dub Hacks winners"
    url: https://kdubhacks.com/recap
---

## The brief
Track 2 asked teams to turn a small manufacturer's website and messy documents into product data that is ready for trade compliance.

## What it does
DataNexus reads a manufacturer's web page, PDF spec sheets and spreadsheets and builds structured product records. Every value links back to the page, row or HTML element it came from. A reviewer resolves conflicts, with a written reason, before anything is exported.

- Sample roles (Owner, Analyst, Reviewer, Viewer) with server-side permissions.
- File parsing runs in a sandboxed subprocess with resource limits and timeouts; web import uses a fetcher that blocks requests to internal addresses.
- It is not a customs or compliance product: readiness is measured against an illustrative demo ruleset, tariff codes are demo candidates rather than real HS classifications, and nothing is submitted anywhere.

## Event
K-Dub Hacks 2026, Spur Innovation Center, Waterloo (Nov 27–29, 2026).
