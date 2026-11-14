---
title: "How it works"
description: "Phases, identity, voting, scheduling, kiosk mode, multi-event installs, and emails."
type: concept
---

# How SchellingBoard works

## Attendee identity

Each event sets who can act and who can read ([admin guide](admin-guide.md#events)). In a _Verified_
event attendees sign in with a join link, an emailed code or a password. In an _Open_ event they
pick their own name from the event's guest list.

:::warning "The name picker is not authentication"

In an Open event, anyone who can open the event can select any attendee's name and vote, RSVP, or
edit proposals as them.

:::

There is no site-wide password. A _Public_ event shows its program to anyone, a _Link_ event only to
those who opened its secret event link and its signed-in members, a _Participants_ event only to its
signed-in members. The people (directory, profiles, comments, RSVP lists, labels) are only for those
who may take part; on a Public, Open event that is everyone.

In an Open event, any attendee who wants more can **protect their name** from their own settings
page (see the [attendee guide](../attendee-guide.md#protect-your-name)). Protection is opt-in and
per-person; to require proof from everyone, make the event Verified. Once a name is protected,
picking it asks for a password or an emailed code, and acting as that person needs that verified
browser session. Turning protection off or changing the password needs either the current password
or a fresh code, so a forgotten password is never a dead end.

Protection needs working email
([SMTP settings](../self-hosting/configuration.md#environment-variables)), so the attendee can
receive a code.

## Who can change a session or proposal

Only its hosts, with two exceptions: a proposal with **no** hosts can be edited by anyone, so
unclaimed ideas can be picked up; and an **admin-managed** session can only be changed from the
admin UI.

Name protection doesn't change _who_ may edit — it changes how hard it is to _be_ that person. A
session whose hosts are all unprotected is effectively open to anyone willing to pick one of their
names. Attendees who want their sessions to really be theirs need to protect their name.

## The three phases

Each event has three independent, optional phase windows (start/end), set in the admin UI:

| Phase          | What attendees can do                                                              |
| -------------- | ---------------------------------------------------------------------------------- |
| **Proposal**   | Submit and edit session proposals                                                  |
| **Voting**     | Vote on proposals (Interested / Maybe / Skip); proposals can still be added/edited |
| **Scheduling** | Place proposals on the grid, book open slots, RSVP to sessions                     |

- A phase with no explicit end runs until the _next_ configured phase's start. Giving a phase an
  earlier explicit end creates a dead gap where nothing is active.
- **No phase dates at all** means the event is always in the scheduling phase — useful for a fixed
  schedule with no proposal/voting step.
- Outside the scheduling phase (before it, in a gap, or after it) attendees can still open the
  schedule, read-only: no RSVPs, free slots, editing or claiming a session. Opening an event without
  a link lands on the proposals until scheduling starts, then on the schedule.
- All gating is enforced server-side, so attendees can't act out of phase via an old bookmarked
  link.

## Proposals, voting, and scheduling

- Voting has three choices (Interested / Maybe / Skip), one per guest per proposal; clicking the
  current choice again removes the vote. "Quick Voting" walks through unvoted proposals one at a
  time.
- A proposal's host can click "Schedule" (scheduling phase only) to place it on the grid. The same
  proposal can be scheduled more than once. Each session is a copy: later edits to the proposal do
  not reach it.
- Attendees can also book a blank slot directly in a "bookable" location during that day's booking
  window, without going through a proposal.
- A session's hosts can edit it for the whole scheduling phase, but not move one that has already
  started. Marking a session "admin-managed" is still what puts it beyond their reach entirely.
- Placing a session for someone — after bookings close for the day, in a room that isn't bookable,
  longer than the maximum — leaves the host able to fix its details without being forced to move it
  somewhere legal first. Only a time or room they actually change is held to the booking rules.
- RSVPs happen only during the scheduling phase, and only for guests assigned to the event. If the
  event enforces capacity as a hard limit, RSVPs are rejected once a session is full; otherwise
  capacity is advisory.

### The attendance prediction

From voting on, a host opening their own proposal sees a vote breakdown: turnout among the event's
attendees, the split across the three choices, and a predicted range of attendees (withheld below
10% turnout, or with no ❤️ votes). Proposals with no host show the breakdown to everybody during
scheduling, since anyone may still take them on.

:::warning "Treat the prediction as a very rough guess, and say so if attendees ask"

It rests on one event where thirteen hosts recalled roughly how many people came, and it can be well
out either way.

:::

The formula will be reworked as more events are recorded, and its assumptions — today a fixed nine
sessions running at once, and an attendee list that has to be set up for the prediction to appear at
all — are meant to become per-event settings. **Don't tell attendees that ⭐ Maybe votes are
worthless**: today's formula doesn't use them, but that rests on the same thirteen sessions and is
far from settled.

## Kiosk mode

Append `?kiosk=1` to a schedule URL for an unattended screen at the venue: the view auto-scrolls
back to the red current-time line after a minute of no interaction (everyone else gets that line
too, plus a "Now" button to jump to it, but no auto-scrolling), the screen is kept awake, and it
stays up to date without reloading. It stays fully interactive, and sticks as visitors browse the
site until you turn it off with `?kiosk=0`. Add `&loc=Main+Hall` (repeatable) to show only specific
locations — handy for a kiosk in one room, or a shareable filtered link. If the event is not public,
open the event's **Kiosk link** (admin settings) on the screen first: it shows the schedule and host
names, but no directory or profiles.

![Schedule grid in kiosk mode with a red line marking the current time](../../screenshots/kiosk-mode.webp)

## Multi-event installs

One deployment can host multiple events. With more than one event, the root URL lists them using the
global site title/description/map (set in [Site settings](admin-guide.md#site-settings)); with
exactly one it redirects straight to it. The root URL lists only the events the visitor may read
(public ones, plus those they belong to or hold the link of) and offers a login form, never a list
of names. Each event lives entirely under its own `/{slug}` route, people included: a person's
profile, comments and activity are seen through one event at a time, and a member of one event does
not see the people of another.

![Home page listing multiple events, each with its dates, phase, and quick links](../../screenshots/home-multi-event.webp)

## Email

Email is optional. With SMTP unconfigured, SchellingBoard sends nothing at all and the features
below are simply unavailable. When it is configured, these are the only messages ever sent:

| Email                 | Sent to                                                                  | Opt-out                         |
| --------------------- | ------------------------------------------------------------------------ | ------------------------------- |
| **Login code**        | Someone protecting their name or signing in with a code                  | None — it's requested on demand |
| **Set your password** | Someone who asked for it, or whom a site admin sends a password link     | None — it's requested on demand |
| **Security changed**  | A protected attendee whose password changed or protection was turned off | None                            |
| **Join link**         | Guests an organizer mails links to, or makes a new link for              | None                            |
| **Session moved**     | Hosts and RSVP'd attendees, when a session's time or location changes    | Per-attendee, in their settings |
| **Session deleted**   | Hosts and RSVP'd attendees, when their session is deleted                | Per-attendee, in their settings |
| **No host**           | RSVP'd attendees, when a session loses its last host                     | Per-attendee, in their settings |
| **Added as co-host**  | Attendees newly added as a co-host of a session                          | Per-attendee, in their settings |
| **Co-host joined**    | A proposal's hosts, when someone joins it as a co-host                   | Per-attendee, in their settings |
| **New comment**       | Hosts, a profile's owner, and earlier commenters who opted in            | Per-attendee, in their settings |
| **1-on-1s**           | Requests, answers, cancellations, and asks to open up to 1-on-1s         | Per-attendee, in their settings |
| **Session reminders** | Hosts, an hour before their session and after it ends                    | Per-attendee, in their settings |
| **Test email**        | One guest, from the admin Users page                                     | n/a                             |

Nothing is emailed on votes, RSVPs, phase transitions, or edits to a session's title or description.
Whoever made a change is never emailed about their own change.

Enabling email requires `SITE_URL` as well as the SMTP settings, so the messages can link back to
the site.
