<p align="center">
  <picture>
    <source
      media="(prefers-color-scheme: dark)"
      srcset="docs/logo/logo-reversed.svg"
    />
    <img src="docs/logo/logo.svg" alt="SchellingBoard" width="420" />
  </picture>
</p>

**Let your attendees build the program.** SchellingBoard is an open-source web app for unconferences
and participant-driven conferences: attendees propose sessions, vote on what they want to see, and
put them on a shared schedule.

[Try the demo](https://demo.schellingboard.org) · [Read the docs](https://docs.schellingboard.org) ·
[See screenshots](https://schellingboard.org)

<p align="center">
  <a href="https://www.youtube.com/watch?v=Pzl6A3nb2kg">
    <img
      src="docs/screenshots/explainer-video-play.webp"
      alt="Watch the SchellingBoard introduction on YouTube"
      width="560"
    />
  </a>
  <br />
  SchellingBoard in three minutes &middot;
  <a href="https://www.youtube.com/watch?v=Pzl6A3nb2kg">Watch on YouTube</a>
</p>

## Features

- **Session proposals** — attendees submit, discuss and browse session ideas
- **Voting** — interested / maybe / skip, with an estimate of how many people a session will draw
- **Shared schedule** — sessions go on a time-and-room grid; attendees RSVP to the ones they attend
- **1-on-1s** — attendees mark when they are free and book short meetings with each other
- **Attendee directory** — profiles that help people find whom to meet
- **Event phases** — proposal, voting and scheduling, each with its own dates
- **Kiosk mode** — the live schedule on screens at the venue
- **Made for phones** — installable, with email and push notifications
- **Multilingual** — attendees pick their language, or it follows their browser
- **Flexible access** — public events, private ones behind a secret link, personal join links, or
  single sign-on through a proxy

…and much more: see the [documentation](https://docs.schellingboard.org).

![Scheduling board](docs/screenshots/schedule-grid.webp)

## Hosting

See [docs.schellingboard.org](https://docs.schellingboard.org/self-hosting/deployment/) for
deployment and administration instructions. Docker images are published on
[Docker Hub](https://hub.docker.com/r/schellingboard/schellingboard). One installation can host many
events, and an [HTTP API](https://docs.schellingboard.org/self-hosting/api/) lets you script them.

## Attendees

See the [attendee guide](https://docs.schellingboard.org/attendee-guide/) for how to propose, vote,
and use the schedule — worth sharing with your event's attendees.

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Development

SchellingBoard is built with React, Hono and SQLite. See [CONTRIBUTING.md](CONTRIBUTING.md) to get
started, and [developers.schellingboard.org](https://developers.schellingboard.org) for the full
developer documentation (the same documentation but as _plain_ markdown files lives under
[`docs/dev/`](docs/dev/README.md)).

## The name

A tongue-in-cheek reference to
[Schelling points](<https://en.wikipedia.org/wiki/Focal_point_(game_theory)>): focal points that
people converge on _without_ coordination. SchellingBoard is the ironic opposite: explicit
coordination through proposals and voting.

## License

MIT. See [LICENSE.txt](LICENSE.txt).

SchellingBoard is a public open-source fork of
[rachelweinberg12/scheduling-app](https://github.com/rachelweinberg12/scheduling-app). Rachel
Weinberg, the original author, does not wish to maintain a public open-source project herself but
agreed to this fork serving that role. See [LICENSING_HISTORY.md](LICENSING_HISTORY.md) for details.
Since then, SchellingBoard has evolved significantly and differs substantially from the original.
