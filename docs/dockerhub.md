# SchellingBoard

**Let your attendees build the program.** SchellingBoard is an open-source web app for unconferences
and participant-driven conferences: attendees propose sessions, vote on what they want to see, and
put them on a shared schedule.

[Website](https://schellingboard.org) · [Demo](https://demo.schellingboard.org) ·
[Documentation](https://docs.schellingboard.org) ·
[Source](https://github.com/schellingboard/schellingboard)

[![Watch the SchellingBoard introduction on YouTube](https://raw.githubusercontent.com/schellingboard/schellingboard/main/docs/screenshots/explainer-video-play.webp)](https://www.youtube.com/watch?v=Pzl6A3nb2kg)

SchellingBoard in three minutes · [Watch on YouTube](https://www.youtube.com/watch?v=Pzl6A3nb2kg)

![Scheduling grid](https://raw.githubusercontent.com/schellingboard/schellingboard/main/docs/screenshots/schedule-grid.webp)

## Quick start

```bash
docker run -d \
  --name schellingboard \
  -p 3000:3000 \
  -v schellingboard_data:/data \
  -e SITE_PASSWORD=changeme \
  -e AUTH_SECRET=$(openssl rand -hex 32) \
  schellingboard/schellingboard
```

Then open http://localhost:3000. For `docker compose`, see the
[deployment guide](https://docs.schellingboard.org/self-hosting/deployment/).

- **Port**: `3000`
- **Data**: everything (database and uploads) lives in the `/data` volume. Back it up.
- **Configuration**: environment variables, listed in the
  [configuration guide](https://docs.schellingboard.org/self-hosting/configuration/), including how
  to set up email.
- **HTTPS**: installing the site on a phone and notifications need an `https://` address. Put the
  container behind a
  [reverse proxy](https://docs.schellingboard.org/self-hosting/deployment/#serve-it-over-https).

## Tags

- `latest` — the newest release
- `X`, `X.Y`, `X.Y.Z` — a major line, a minor line, or one exact release

Images are `linux/amd64`. See the
[changelog](https://github.com/schellingboard/schellingboard/blob/main/CHANGELOG.md) before
upgrading.

## License

MIT. Source and issues on [GitHub](https://github.com/schellingboard/schellingboard).
