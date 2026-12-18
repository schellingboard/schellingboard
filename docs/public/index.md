---
title: "SchellingBoard"
description: "Documentation for attendees and organizers of events run on SchellingBoard."
type: concept
---

# SchellingBoard

SchellingBoard is a web app for running an unconference-style event: attendees propose sessions,
vote on the ones they want, and place them on a shared schedule.

<iframe title="SchellingBoard explained in three minutes" loading="lazy" allow="autoplay https://www.youtube-nocookie.com; encrypted-media https://www.youtube-nocookie.com; fullscreen https://www.youtube-nocookie.com; picture-in-picture https://www.youtube-nocookie.com" allowfullscreen style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 8px" srcdoc="<style>body { margin: 0; }a { position: absolute; inset: 0; }img { display: block; width: 100%; height: 100%; object-fit: cover; }svg { position: absolute; inset: 0; margin: auto; width: 84px; max-width: 20%; }</style><a href='https://www.youtube-nocookie.com/embed/Pzl6A3nb2kg?autoplay=1&amp;rel=0' aria-label='Play video'><img src='screenshots/explainer-video.webp' alt=''><svg viewBox='0 0 84 84' aria-hidden='true'><circle cx='42' cy='42' r='40' fill='#e05a5a' stroke='#fff' stroke-width='4'/><path d='M34 26v32l26-16z' fill='#fff'/></svg></a>"></iframe>

<p style="margin-top: 0.7rem; text-align: center; font-size: 0.9rem; opacity: 0.7">SchellingBoard in three minutes &middot; <a href="https://www.youtube.com/watch?v=Pzl6A3nb2kg">Watch on YouTube</a></p>

![Scheduling grid with rooms as columns and time slots as rows, and a first column holding the viewer's own 1-on-1s](../screenshots/schedule-grid.webp)

Want a look first? Try the [public demo](https://demo.schellingboard.org). It holds sample data and
resets daily; see [what you can do there](demo.md).

## For attendees

- [Attendee guide](attendee-guide.md) — pick your name, propose, vote, RSVP, and protect your name
  so nobody else can act as you.

:::note "Organizers"

The attendee guide is the page worth sharing with your attendees.

:::

## For organizers

- [How it works](organizers/how-it-works.md) — phases, who may change what, voting and scheduling
  rules, kiosk mode, multi-event installs, and which emails get sent.
- [Admin UI guide](organizers/admin-guide.md) — every setting in `/admin`: events, days, locations,
  guests, proposals, and sessions.

## Self-hosting

- [Deployment](self-hosting/deployment.md) — Docker or `docker compose`.
- [Configuration](self-hosting/configuration.md) — every environment variable, plus how to set up
  email.
- [Backup and restore](self-hosting/backup.md) — what to back up, without stopping the site.
- [Sign-in through a proxy](self-hosting/proxy-sign-in.md) — oauth2-proxy and Authelia, so attendees
  need no name or code.
- [HTTP API](self-hosting/api.md) — scripting event setup and connecting other tools.

SchellingBoard is open source (MIT). The code lives on
[GitHub](https://github.com/schellingboard/schellingboard).
