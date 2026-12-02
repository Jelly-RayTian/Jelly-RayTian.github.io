---
pageSlug: "stasis"
lang: "en"
title: "Stasis"
summary: "Gets a small manufacturer ready for ISO 9001 certification from the mess it already has: staff drop in photos, emails, spreadsheets and voice notes, and Stasis maps them to the standard's clauses and shows what is missing. 1st place, K-Dub Hacks 2026."
kind: "hackathon"
order: 9.1
featured: true
stack: "TypeScript · Node.js · SQLite · Docker"
period: "Nov 2026"
status: "1st place, Track 3 — Audit-Ready, Faster, K-Dub Hacks 2026. Two-person team with Jun Xi Ni."
image: "/assets/kdub-stasis.jpg"
award: { place: 1, label: "1st place · K-Dub Hacks 2026" }
links:
  - label: "Live demo"
    url: https://csclub.uwaterloo.ca/~j49ni/stasis/
  - label: "Repository"
    url: https://github.com/ItsMyHack/Stasis
  - label: "K-Dub Hacks winners"
    url: https://kdubhacks.com/recap
---

## The brief
Track 3 asked teams to help a small manufacturer get ISO 9001-ready faster and cheaper.

## What it does
"Don't organize. Just dump." Staff drop in whatever they already have: photos of travelers, emails, spreadsheets, a sentence typed on a phone, a video recorded while walking the floor. Stasis turns the dump into evidence mapped to ISO 9001:2015 clauses, shows the gaps, drafts the missing documents, and asks named employees for what only they know. People still review and sign off.

- Each client has its own sign-ins; passwords are stored as salted hashes and sessions expire.
- Administrator rights and signing rights are separate, and the server records who submitted or approved each item.
- Without a model key it runs offline on keyword rules, so the whole flow can be shown with no external service.

## Event
K-Dub Hacks 2026 was a 48-hour, four-track hackathon at the Spur Innovation Center in Waterloo (Nov 27–29, 2026): 78 builders, 41 projects and 11 winning teams.
