---
title: "Deployment"
description: "Self-host SchellingBoard with Docker or docker compose."
type: guide
---

# Deployment

The recommended way to self-host SchellingBoard is via Docker.

```bash
docker run -d \
  --name schellingboard \
  -p 3000:3000 \
  -v schellingboard_data:/data \
  schellingboard/schellingboard
```

Or with `docker compose` — copy `docker-compose.yml` and `.env.docker.example` from the
[repository](https://github.com/schellingboard/schellingboard) into the same directory, then:

```bash
cp .env.docker.example .env
# edit .env and fill in what you need, e.g. SITE_URL and the email settings
docker compose up -d
```

`docker compose` automatically reads a `.env` file in the same directory as `docker-compose.yml`, so
you don't need to pass variables on the command line.

On NixOS, [the flake](nixos.md) builds SchellingBoard from source and runs it as a system service.

See [Configuration](configuration.md) for every environment variable, including how to set up email,
and [Backup and restore](backup.md) for keeping a copy of your data.

## Serve it over HTTPS

Put the container behind a reverse proxy with a certificate. Set `SB_TRUSTED_PROXIES` so the app can
tell visitors apart (see [Behind a reverse proxy](configuration.md#behind-a-reverse-proxy)). Two
attendee-facing features only work on an `https://` address, because browsers refuse them anywhere
else:

- **Adding the site to a phone's home screen**, and with it
- **notifications on a phone or laptop** while the site isn't open.

Everything else works over plain HTTP, so a laptop on the venue's wifi is fine for a trial run —
just not for an event people will install.

Nothing needs configuring for notifications beyond the certificate: the keys they are signed with
are generated the first time an attendee turns them on and kept in the database, so a restored
backup keeps working.

## Reporting a vulnerability

Report security problems privately, as described in the
[security policy](https://github.com/schellingboard/schellingboard/blob/main/SECURITY.md).

## Updating

Pull the new image and start the container again; your data stays in the volume. With
`docker compose`:

```bash
docker compose pull
docker compose up -d
```

With plain `docker`, run `docker pull schellingboard/schellingboard`, then stop and remove the
container and `docker run` it again with the same options. Database changes are applied on start.
Take a [backup](backup.md) first.

When you are signed in as admin, a red dot beside the version in the footer says a newer release is
out; select the version to see both releases and their dates. The server looks this up on GitHub at
most once a day and shows nothing if it cannot reach it. Set `SB_UPDATE_CHECK=false` to turn the
lookup off.

## Administration

Events, guests, locations, and content moderation are managed through the web admin UI at `/admin`.
Sign in as a site admin; the first one is made through a link the server logs at start (see
[Site admins](../organizers/admin-guide.md#site-admins)). See the
[Admin UI guide](../organizers/admin-guide.md) for what's configurable, and
[How it works](../organizers/how-it-works.md) for the phase model and attendee-facing behavior.

## Upgrading from a site password

Older versions protected the whole site with `SITE_PASSWORD`. That setting is gone; each event now
says who can read it (see the [admin guide](../organizers/admin-guide.md)). To keep an event
private:

1. Start the new version **once with `SITE_PASSWORD` still set**. Every existing event then becomes
   "link only": nobody can read it without the event link. Without the variable, existing events
   become public.
2. Open each event's admin settings, copy the event link, and send it to your attendees. Opening it
   sets a cookie, and that browser can read the event.
3. Remove `SITE_PASSWORD` and `AUTH_SECRET` from your configuration. Neither is read any more.

Attendees who used to type the password now open the event link instead. If the link leaks, rotate
it in the same settings.
