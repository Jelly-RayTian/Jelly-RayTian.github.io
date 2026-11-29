---
pageSlug: "exodus"
lang: "en"
title: "Exodus (Clear Council)"
summary: "Turns a City of Toronto council agenda item into one plain-language page, with every sentence linked to the exact passage in the official record. CIVIC Hack 2026 winner, Best storytelling and visualizations."
kind: "hackathon"
order: 10
featured: true
stack: "TypeScript · MapLibre · Static site"
period: "Nov 2026"
status: "Winner, Best storytelling and visualizations, CIVIC Hack 2026 (one of 6 winning teams among 27 submissions). Four-person team."
image: "/assets/exodus-map.jpg"
links:
  - label: "Live site"
    url: https://csclub.uwaterloo.ca/~j49ni/exodus/
  - label: "Devpost project"
    url: https://devpost.com/software/exodus-czjiq5
  - label: "Team repository"
    url: https://github.com/CommunihacksSeed/exodus
  - label: "My pull requests"
    url: https://github.com/CommunihacksSeed/exodus/pulls?q=author%3AJelly-RayTian
---

## What it does
Residents pick a marker on a 3D map of Toronto and see what is proposed, who has decided what so far, and whether they can still have a say. Each statement links to the quoted passage in the City's own record, and the build refuses to publish a quote it cannot find in the source.

CIVIC Hack 2026 was an online hackathon run by the Future Cities Institute at the University of Waterloo (Nov 12–14, 2026).

## My part
I directed and merged AI-assisted pull requests in the team repository (11 merged so far):

- Security hardening: a content security policy, a link allowlist, geocoder checks and CI.
- A game-style 3D decision map with time of day, a guided tour and a drive mode.
- Explainer pages: how decisions are made, a glossary with tooltips, how we check, and "my ward".
- An English / French / Chinese interface and offline support.
- A fix for map tiles whose building shapes could blank the whole page.
- A human review sign-off of all 15 explanations.

## Disclosure
The project's Devpost page discloses that the summaries were drafted with an AI model and that much of the code was written with AI assistance. The live site itself uses no AI. Exodus is an independent prototype, not a City of Toronto service.
