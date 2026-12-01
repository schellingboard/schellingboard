---
title: "NixOS"
description: "Run SchellingBoard as a NixOS service, built from source by the repository's flake."
type: guide
---

# NixOS

The repository is a Nix flake. It builds SchellingBoard from source and has a NixOS module that runs
it as a system service: started at boot, restarted if it fails, logging to the journal, sandboxed,
and with all its data in one directory you can back up.

## Add it to your system

```nix
{
  inputs.schellingboard.url = "github:schellingboard/schellingboard";

  outputs = { nixpkgs, schellingboard, ... }: {
    nixosConfigurations.venue = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        schellingboard.nixosModules.default
        {
          services.schellingboard = {
            enable = true;
            settings.SITE_URL = "https://sessions.example.org";
          };
        }
      ];
    };
  };
}
```

Point the input at a release tag, `github:schellingboard/schellingboard/v<version>`, to choose when
the app changes under your attendees; the releases after 5.0.0 have the flake. To update, change the
tag and rebuild. Built from a release tag, the footer shows the release, and the admin sees the
[update notice](deployment.md#updating) when a newer one is out; built from any other commit, it
shows the commit.

The package is built with the nixpkgs the flake pins, which is the one its CI tests. To build it
with your system's nixpkgs instead, so that Node and libvips get the security fixes your system
gets, add `inputs.schellingboard.inputs.nixpkgs.follows = "nixpkgs";`.

The flake also has `packages.<system>.default` (Linux only) and `overlays.default`, which adds
`pkgs.schellingboard`.

## Settings and secrets

`services.schellingboard.settings` takes the environment variables from
[Configuration](configuration.md), except the secret ones. Those end up in the Nix store, which
every user on the machine can read, so `SITE_PASSWORD`, `AUTH_SECRET`, `SMTP_PASSWORD` and
`SMTP_URL` go in `environmentFile` instead: a file of `NAME=value` lines placed by your secret
manager or by hand with mode `0400`. The module refuses to build if one of them is in `settings`.

```nix
services.schellingboard.environmentFile = "/run/secrets/schellingboard";
```

You don't need to set `AUTH_SECRET`: without one, the service generates it on the first start and
keeps it in `/var/lib/schellingboard/auth-secret`.

## The first site admin

On its first start the app logs a one-time link that makes whoever opens it a site admin:

```bash
journalctl -u schellingboard | grep -i admin
```

Or [declare one](#declare-the-events-and-people).

## Declare the events and people

Instead of entering them in the admin, you can declare the site's events in
`services.schellingboard.declared`:

```nix
services.schellingboard.declared = {
  site.title = "Example Retreats";

  locations.hall = {
    name = "Great Hall";
    capacity = 80;
    bookable = true;
  };

  # The key is the last part of the event's URL.
  events.summer-retreat = {
    name = "Summer Retreat";
    timezone = "Europe/Berlin";
    identityMode = "verified";
    readAccess = "link";
    phases = {
      proposalPhaseStart = "2027-05-01T00:00:00+02:00";
      proposalPhaseEnd = "2027-06-01T00:00:00+02:00";
    };
    locations = [ "hall" ];
    days.friday = {
      start = "2027-06-18T08:00:00+02:00";
      end = "2027-06-18T22:00:00+02:00";
      startBookings = "2027-06-18T09:00:00+02:00";
    };
  };

  people.ada = {
    name = "Ada";
    username = "ada";
    initialPasswordFile = "/run/secrets/ada-password";
    siteAdmin = true;
    events = [ "summer-retreat" ];
  };
};
```

The declaration is applied before every start of the service, all of it or nothing. Building the
system tries it on an empty database first, so most mistakes fail the build.

### When it can't be applied

A declaration can still fail on the site: a day would leave out a scheduled session, or one of the
`files` is missing or malformed. Then nothing of it is applied, and the site starts anyway. The
journal has the reason, followed by a line you can alert on:

```bash
journalctl -u schellingboard -p err | grep "DECLARED CONFIGURATION NOT APPLIED"
```

**Every declared setting then stays as it was, security settings included.** A tightening that fails
does not take effect: an event you switched to `identityMode = "verified"` still lets people act by
picking a name, and someone you declared `siteAdmin = false` is still a site admin. Rebuilding
succeeds all the same, so check the journal after such a change. On a first start nothing is made,
and the site logs its [admin link](#the-first-site-admin).

A missing file counts as an empty one. A file that systemd can't hand over for another reason, such
as one above 1 MB, still keeps the service from starting.

### What the site keeps

- **A declared field is yours.** A change to it in the admin lasts until the next start. Phase dates
  go together: once `phases` is declared, the dates you leave out are cleared.
- **A field you leave out is the admin's.** So are events, locations and people you don't declare,
  and whatever attendees make.
- **Nothing is ever deleted.** When you remove an event, a day, a location or a person, or take one
  out of a `locations` or `events` list, it stays on the site. Delete it in the admin if you want it
  gone. The other way round, what you delete in the admin but still declare is made again, empty, at
  the next start.
- **Keys are identity.** Names can change; a changed key declares something new. The key of an event
  is its URL, and an event that has that URL already is taken over. Someone who has a declared
  person's email already is taken over too, but not made a site admin.
- **People own their account.** The name, the username and the initial password are given to a new
  person only. `siteAdmin = false` takes the role away, except from the last site admin; removing
  the person from the declaration does not.

With a declared site admin, the first start logs no admin link. They need an initial password, or an
email and a site that can send to it.

### What must not be in the Nix store

Everything in `declared` ends up in the Nix store, which every user on the machine can read, and
often in a repository. Passwords never do: `initialPasswordFile` is a path, which the service reads
when it starts. Keep people's emails out of it too, by declaring them in JSON files outside the
store:

```nix
services.schellingboard.declared.files = [ "/run/secrets/schellingboard-people.json" ];
```

```json
{ "people": { "ada": { "email": "ada@example.org" } } }
```

The files have the same structure as the options and are merged into them, later files last. Only
root needs to be able to read them and the password files. They are checked when the service starts,
not when the system is built, and changing one takes a restart of the service to apply.

Shared moments, closed rooms, meeting points, labels and images can't be declared yet. Event and
kiosk links, join links and sign-ins can't be: the app makes those secrets itself.

## Serve it over HTTPS

The app listens on `services.schellingboard.port` (3000) on every address, and the firewall keeps
that port closed. Put a reverse proxy in front of it: adding the site to a phone's home screen, and
the notifications that come with it, only work on an `https://` address.

```nix
services.schellingboard.settings.SB_TRUSTED_PROXIES = "1";

services.nginx = {
  enable = true;
  # Passes X-Forwarded-For and X-Forwarded-Proto, which the app needs.
  recommendedProxySettings = true;
  virtualHosts."sessions.example.org" = {
    enableACME = true;
    forceSSL = true;
    locations."/".proxyPass = "http://127.0.0.1:3000";
  };
};
```

`SB_TRUSTED_PROXIES` tells the app how many proxies stand in front of it, so that it limits failed
logins per visitor; see [Behind a reverse proxy](configuration.md#behind-a-reverse-proxy).

Set `services.schellingboard.openFirewall` instead to reach the app directly, such as a laptop on
the venue's wifi for a trial run, where installing to the home screen is not wanted.

## Data and backups

Everything is in `/var/lib/schellingboard`: `data.db`, the uploaded files, and the generated
`auth-secret`. The service runs as a dynamic user, so systemd keeps the directory at
`/var/lib/private/schellingboard` and links it to the usual path. Your `environmentFile` is not in
it; keep a copy of that with your system's configuration.

As [Backup and restore](backup.md) explains for Docker, never `cp` or `tar` a live `data.db`.
SQLite's own backup command takes a consistent snapshot while the site runs:

```bash
DIR=/var/lib/schellingboard
STAMP=$(date +%Y%m%d-%H%M%S)
sudo mkdir -p /root/backups
sudo nix shell nixpkgs#sqlite -c sqlite3 $DIR/data.db ".backup '/root/backups/data-$STAMP.db'"
sudo tar czf /root/backups/files-$STAMP.tar.gz -C $DIR --exclude='./data.db*' .
```

To restore, stop the service, put the files back, and give them to the service's user, which is
whoever owns the directory:

```bash
sudo systemctl stop schellingboard
sudo rm -rf $DIR/data.db $DIR/data.db-wal $DIR/data.db-shm $DIR/uploads
sudo cp /root/backups/data-$STAMP.db $DIR/data.db
sudo tar xzf /root/backups/files-$STAMP.tar.gz -C $DIR
sudo chown -R --reference=$DIR/ $DIR/
sudo systemctl start schellingboard
```

## A shell for working on it

The same flake has a development shell with Bun, Node, Make and SQLite:

```bash
nix develop
make install
make dev
```
