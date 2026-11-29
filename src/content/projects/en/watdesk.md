---
pageSlug: "watdesk"
lang: "en"
title: "WatDesk"
summary: "One side panel for Waterloo deadlines, exams and grades from LEARN, Crowdmark and Odyssey, kept in your own browser."
kind: "software"
order: 1
featured: true
stack: "TypeScript · React · Vite · Edge extension"
period: "Oct 2026 – Present"
status: "v1.11.0 is live on Microsoft Edge Add-ons and GitHub (checked 2026-11-29)."
image: "/assets/watdesk.jpg"
imageDark: "/assets/watdesk-dark.jpg"
links: [{"label": "Latest release", "url": "https://github.com/Jelly-RayTian/WatDesk/releases/latest"}, {"label": "Source", "url": "https://github.com/Jelly-RayTian/WatDesk"}]
---

WatDesk is an independent student project, not a University of Waterloo product.

## What it does
- One timeline for assignments, quizzes and exams, grouped by day and filterable by course.
- A two-week workload view that shows which days are crowded before they arrive.
- An exam page with countdowns, room and seat, and change alerts.
- Sortable grades, with released scores kept separate from estimates.
- Calendar and `.ics` export, reminders, English and Simplified Chinese, light and dark, and five looks including Liquid Glass.
- An optional, read-only Course Outlines source (v1.10.1) that adds explicitly dated assessments from each course outline; dates that are not published are never guessed.
- Optional one-way Google Calendar sync (v1.11.0) into a dedicated "WatDesk" calendar, kept up to date hourly or on demand, with a different colour for each course.
- Hover a day in the workload view to see that day's tasks.
- Quiet background sync that does not take over your tabs and keeps the last good data if a site is down.

## From student feedback to Google Calendar sync

Students trying WatDesk told me they wanted to see their academic deadlines and exams in Google Calendar. I added optional sync that sends those events to a dedicated WatDesk calendar when the user connects their Google account.

It shipped in [v1.11.0](https://github.com/Jelly-RayTian/WatDesk/releases/tag/v1.11.0). WatDesk asks only for the `calendar.app.created` permission, so it can reach the calendar it created and cannot read your other calendars or events.

## Privacy design
WatDesk reads each site in your signed-in browser session and does not upload academic data to a WatDesk backend. If you enable Google Calendar sync, WatDesk sends deadlines and exams to the dedicated calendar in your own Google account. It never reads or stores passwords, cookies or verification codes, and never submits schoolwork. You can turn off the anonymous usage counter in setup or Settings, where the data it sends is listed.

## Verification
On the v1.11.0 release commit, the CI run passed type checks, 297 tests across 71 test files and a production build. The project has 10 tagged releases (latest v1.11.0, 2026-11-28).
