---
pageSlug: "dynamite"
lang: "en"
title: "Dynamite Offline Rating"
summary: "Brings back the personal Rating for the iOS rhythm game Dynamite after its servers shut down: every finished chart is recorded on the device, with R and Best 20 computed locally, a Best 20 page and local accounts."
kind: "software"
order: 0.4
featured: true
stack: "Objective-C · C · ARM64 assembly · Python · SQLite"
period: "Nov 2026"
status: "v1.0.0 released with an unsigned IPA (63 downloads as of 2026-11-29). Verified on an iPad Pro with iOS 26.6.2; works only with Dynamite 1.0.2 (build 59)."
image: "/assets/dynamite-best20.jpg"
links:
  - label: "Source"
    url: https://github.com/Jelly-RayTian/dynamite-offline-rating
  - label: "Release v1.0.0"
    url: https://github.com/Jelly-RayTian/dynamite-offline-rating/releases/tag/v1.0.0
---

## Why
Dynamite's official servers shut down in June 2022. The game still plays offline, but the personal Rating was computed on the server, so the client has no rating formula and nothing records your results any more.

## How it works
- A small native module (`OfflineRating.dylib`) is added to the game. It hooks the function that the result screens call to upload a play, which already receives the score and judgments before any network access, and reads the game's objects through Unity's IL2CPP C API.
- Each play is matched to its chart through the game's own song index, scored with a community-reconstructed rating formula (not the official one), and stored in SQLite inside the app's Documents folder.
- A Best 20 page shows the top charts with covers, difficulty colours and FC / AP marks, and the game's top-bar R follows the local total.
- The game's sign-up button now creates local accounts, each with its own results database; passwords are stored only as salted hashes.
- The IPA patcher checks every assumption about the binary first and refuses to modify a build it does not recognise; the original file is never changed.

## Verification
On the device (iPad Pro, iOS 26.6.2): capturing real plays, R of real plays matching the reference engine, the top-bar R, logging in and switching local accounts, cover decryption and the Best 20 page. Off the device: the assembly trampoline under a 2000-iteration stress test, the rating engine against 2000 generated vectors, and the chart-constant lookup (397 of 397).

Not verified: other Dynamite builds, other iOS versions, the current registration card's submit path and the change-password form.

## Limits
Chart constants cover only the 397 ranked charts the community had measured when the servers closed; charts imported later show as unrated. Chart files are not distributed. The source is available for personal, non-commercial use, and the project is unaffiliated with the game's owners. The screenshot uses sample data.
