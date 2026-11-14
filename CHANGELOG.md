# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

> **Developers**: keep entries short — see [AGENTS.md § Changelog](AGENTS.md#changelog). If the
> change is a highlight of the coming release, it also belongs in
> [`apps/web/src/app/release-highlights.ts`](apps/web/src/app/release-highlights.ts), which holds
> 3-5 of them.

## [Unreleased]

> **Breaking change**: `SITE_PASSWORD` is gone. To keep existing events private, start the new
> version once with it still set, then send attendees each event's link (see "Upgrading from a site
> password" in the deployment guide). Without it, existing events become public.
>
> **Breaking change**: the API no longer has `/attendees`, `/guests` and `/guests/{id}`; use an
> event's `/events/{slug}/people`.

### Added

- **Choose who can read an event**: organizers pick public, event link or signed-in members, see in
  plain words who gets access, and copy or replace the event and kiosk links.
- **Delete your own account**: in Settings, once your name is protected. It lists what goes;
  sessions and proposals you co-host stay with the others.

### Changed

- **Dialogs fill the screen on phones**: forms, lists and information now do, instead of rising from
  the bottom. Short confirmations stay at the bottom.
- **Admins can pick a host from outside the event**: the host lists offer everyone, and picking
  someone who is not in the event asks to add them to it.
- **The site password is gone**: each event decides who reads it. Before upgrading, see "Upgrading
  from a site password" in the deployment guide.
- **A home page that shows only what you may see**: visitors get the public events and a login form,
  never a list of names; once logged in, your own events appear too.
- **Deleting an event shows what goes and removes its people**: members in no other event go too
  (not site admins); locations stay unless you clear "Keep locations". The events list reminds you
  30 days after.

### Removed

- **The API has no site-wide list of people**: use an event's people, `/events/{slug}/people`,
  instead of `/attendees`, `/guests` and `/guests/{id}`.

### Fixed

- **Statistics help on profile comments**: it said they count in every event of a person; since
  5.5.0 they count only in the event they were written in.

## [5.5.1] - 2026-12-17

### Changed

- **Roomier events page and footer on phones**: the list of all events no longer touches the screen
  edges, its dates stay on one line, and the footer has more space.

### Fixed

- **Scrollbar in Chrome**: an empty bar no longer runs down the right edge of the schedule and other
  short pages, and the scrollbar no longer covers the schedule's "Live" status or footer links.

## [5.5.0] - 2026-12-17

### Added

- **Schedule slot height**: short schedules expand automatically. Choose Automatic, Small, Medium,
  or Large in Settings; the choice stays in this browser.
- **Breaks after sessions**: organizers can put the break after each session instead of before, so
  sessions start on time, e.g. 10:00–10:50 instead of 10:10–11:00.
- **Password links** ([#1683](https://github.com/schellingboard/schellingboard/issues/1683)): admins
  send or copy a link that sets a user's password, also without email and for new site admins.
- **Sign in through a proxy**: sites behind an SSO proxy (oauth2-proxy, Authelia) sign people in by
  their email: no name picker or code, and Log out leads to the proxy. Site admins set it up in the
  admin settings. Unknown emails can become new people, and each event can add everyone the proxy
  signs in.

### Changed

- **Join links no longer replace passwords**
  ([#1683](https://github.com/schellingboard/schellingboard/issues/1683)): they sign in only people
  without a password. Ask an admin for a password link to recover one.
- **Verified events ask you to log in instead of listing names**: the header shows Log in, and a
  first action such as Add Proposal opens the login page, then returns you to the same page.
- **Calmer shared moments in dark mode**: their stripes on the schedule grid are fainter, so they no
  longer draw the eye away from the sessions.
- **Label changes appear without reloading**
  ([#629](https://github.com/schellingboard/schellingboard/issues/629)): badges and filters follow
  an organizer's edits live.
- **People are seen per event**: the directory, profiles and profile comments live inside each
  event, for its own people. Hosts must be members of the event.

### Fixed

- **Clearer schedule headers**: a divider separates room details and photos from the time slots,
  including rooms without photos.

### Security

- **Join links never give admin rights**
  ([#1682](https://github.com/schellingboard/schellingboard/issues/1682)): a site admin signed in by
  one must log in with a password or emailed code, and cannot set a password there.

## [5.4.0] - 2026-12-01

### Added

- **Public demo**: try SchellingBoard with sample data at demo.schellingboard.org, reset daily.

### Changed

- **Actions that need your name now open the name picker**: Add Proposal, voting, "My proposals" and
  Join as co-host used to say "Select a user first"; Add Proposal and the filters then carry on.

### Fixed

- **Server errors showed as "Page not found"**: on an address that belongs to something else, such
  as a login proxy, a browser that had opened the site before hid the error.
- **Choosing your name on a phone**: the name list now fills the screen, so the keyboard no longer
  covers the matching names.

## [5.3.0] - 2026-11-22

### Added

- **SchellingBoard in German, Spanish and Portuguese**
  ([#1328](https://github.com/schellingboard/schellingboard/issues/1328)): choose Deutsch, Español
  or Português in Settings or the page footer; the app, emails and notifications follow, and your
  choice stays with your name.
- **Labels for attendees** ([#629](https://github.com/schellingboard/schellingboard/issues/629)):
  organizers tag people (Orga team, Volunteer, Sponsor); badges show on profiles and in the
  directory, where you can filter and search by label.
- **Choose your conversation starters**
  ([#1108](https://github.com/schellingboard/schellingboard/issues/1108)): pick a prompt by name
  instead of only getting a random one, with new prompts for when you arrive and leave.
- **Remove comments left on your profile**
  ([#901](https://github.com/schellingboard/schellingboard/issues/901)): profile owners, session and
  proposal hosts, and admins can now delete other people's comments.
- **"Need ideas?" help for proposers**
  ([#1337](https://github.com/schellingboard/schellingboard/issues/1337)): a button on the proposals
  page and the new-proposal form opens prompts to start from. Organizers can replace the text for
  each event.
- **"My comments" lists everything you wrote**
  ([#993](https://github.com/schellingboard/schellingboard/issues/993)): open it from your name
  menu, filter and search it, and click a comment to jump to it.
- **Shared moments on the schedule**
  ([#861](https://github.com/schellingboard/schellingboard/issues/861)): organizers mark lunch or a
  keynote as a striped band across every room. Sessions can still be booked inside it; hosts are
  told and can go ahead.
- **Hover over a name to see who it is**
  ([#789](https://github.com/schellingboard/schellingboard/issues/789)): with a mouse, a small card
  shows the person's photo and short summary; clicking still opens the profile.
- **See and turn off the devices that get your notifications**
  ([#969](https://github.com/schellingboard/schellingboard/issues/969)): Settings lists each phone
  or laptop with notifications on, so a lost one can be switched off from another.
- **12-hour or 24-hour times**
  ([#607](https://github.com/schellingboard/schellingboard/issues/607)): choose a time format in
  Settings; Automatic follows your browser's language.
- **Ask someone to open up to 1-on-1s**
  ([#1046](https://github.com/schellingboard/schellingboard/issues/1046)): a profile without free
  slots now has an "Ask them to open up" button; you are told when they do.
- **The read-only schedule says why**: clicking an empty part of it before scheduling opens, or
  after the event, says when scheduling opens or that the event is over.

### Changed

- **Compact label fields**: the label field in the admin guest list and the label filter on the
  attendee page are as high as the controls around them.
- **The menu and the admin pages list events in date order**, the same as the home page.
- **Messages at the bottom of the screen go away by themselves**: only those asking you to check
  something stay until dismissed. Hovering or focusing one keeps it open.
- **"Add a conversation starter"** replaces "Suggest a prompt" on the profile form, which read as
  proposing a new question to the organizers.
- **Browser tabs show your site title**: the title set in Settings replaces "SchellingBoard".
- **A compact event icon picker**: organizers see only the icons; hovering one shows its name.
- **Clearer dates in the phase bar**: each phase says when it starts, ends or ended, date first, in
  your 12- or 24-hour clock.
- **Same switch between proposals and schedule**: both pages start with the same Proposals and
  Schedule tabs and an Event details button.
- **Upload pictures of any size and shape**: pick the part of a profile or room picture to show by
  moving and resizing a frame; it is no longer refused for its size or aspect ratio.
- **The session, proposal and profile forms open in a side panel**: you keep your place, and closing
  over typed text asks before discarding it.
- **1-on-1s are mentioned only where an event offers them**: the phase bar, the Clashes hint and
  Settings no longer name them for events without 1-on-1s.
- **Long descriptions are easier to read**: session, proposal and event descriptions use larger text
  with more space between lines, and headings stand out by level.
- **Sessions, proposals, 1-on-1s, profiles and event details open in a side panel**
  ([#1590](https://github.com/schellingboard/schellingboard/issues/1590)): the page stays usable
  beside it and you can drag its edge to resize it. Each has its own shareable link.
- **The schedule and the proposals list keep their search, filter and sort**: they are part of the
  page address, so Back and a reload bring them back.
- **Back returns to where you were scrolled**: the schedule, the proposals list and the attendee
  directory come back at the same place, also after a reload.
- **A session you add from the schedule is shown after saving**: the schedule scrolls to it, and
  opens its day if that was folded.
- **Conversation-starter answers can have several lines**
  ([#1070](https://github.com/schellingboard/schellingboard/issues/1070)): press Enter for a new
  line, and start lines with `-` for a list.
- **Long lists are split into pages**
  ([#831](https://github.com/schellingboard/schellingboard/issues/831)): proposals, attendees,
  notifications, events and the admin lists show 50 at a time, with page numbers and a choice of 25,
  50 or 100; the page stays in the address, except in the statistics tables.
- **Form errors and failure messages carry a warning icon**
  ([#754](https://github.com/schellingboard/schellingboard/issues/754)): they no longer rely on red
  alone, which was easy to mistake for the rose accent colour.
- **Duration options light up on hover**
  ([#1585](https://github.com/schellingboard/schellingboard/issues/1585)): in the session and
  proposal forms.
- **Long lists can be searched by typing**
  ([#204](https://github.com/schellingboard/schellingboard/issues/204)): the session form's
  proposal, room and start time, the "Who are you?" sign-in list and the statistics event picker
  narrow as you type. Times that are taken are no longer listed.
- **Close the side panel with Esc or a click beside it**: Esc now works wherever you are, and a
  click on an empty part of the page closes the panel too.
- **Tab goes straight from a field to the text box**: the Edit, Preview and formatting buttons above
  descriptions and comments are one Tab stop; the arrow keys move between them.

### Fixed

- **Menus close when you click elsewhere or press Escape**: your name menu and the phone menus
  stayed open, and a click on the schedule left the search field active.
- **Long links in Quick Voting now wrap**
  ([#200](https://github.com/schellingboard/schellingboard/issues/200)): they used to push the page
  wider than the screen on phones.
- **The grid schedule has a line above each day's room names**
  ([#1589](https://github.com/schellingboard/schellingboard/issues/1589)): days ran into each other.
- **Suggestion lists close when you tap outside**
  ([#683](https://github.com/schellingboard/schellingboard/issues/683)): on phones, tapping beside
  the list in Pronouns or Language left it open, or followed a link underneath.
- **Ctrl+Z undoes Markdown toolbar formatting**
  ([#1145](https://github.com/schellingboard/schellingboard/issues/1145)): after clicking Bold, a
  link or a list button, undo used to leave the text as it was.
- **Code blocks show as code**: text between ``` lines in descriptions, profiles and comments now
  shows as a code block with a copy button. It used to fall apart into ordinary paragraphs.
- **Hover cards stay on screen**: a person's card or a hint near the bottom of the window now opens
  above its name instead of being cut off.

### Internal

- **Faster `make precommit`**: checks only the last change's files, related tests and changed E2E
  specs; the full suite is now `make prepush`.

## [5.2.0] - 2026-11-20

### Added

- **See which phase the event is in**
  ([#771](https://github.com/schellingboard/schellingboard/issues/771),
  [#1591](https://github.com/schellingboard/schellingboard/issues/1591)): a thin bar under the menu
  on the proposals page and the schedule shows Proposals, Voting and Scheduling, the current one
  highlighted, until scheduling starts. Hover or tap a phase to see what it is for and when it
  starts and ends.
- **Admin lists have page numbers and a page size**
  ([#684](https://github.com/schellingboard/schellingboard/issues/684)): jump to the first, last or
  any page, and show 10, 25, 50, 100 or all rows.
- **Read the schedule before scheduling opens**
  ([#1336](https://github.com/schellingboard/schellingboard/issues/1336)): **View Schedule** now
  works in every phase, read-only, with a note saying when scheduling opens.
- **A session link shows the session on the schedule**
  ([#994](https://github.com/schellingboard/schellingboard/issues/994)): opening one (from an email,
  say) unfolds its day and scrolls the grid or agenda to it behind the session window.
- **Show clashes in your schedule**
  ([#1104](https://github.com/schellingboard/schellingboard/issues/1104)): a **Clashes** filter
  lists sessions and 1-on-1s of yours that overlap, and clashing blocks get a warning icon.
- **Hide sessions you are not interested in**
  ([#1103](https://github.com/schellingboard/schellingboard/issues/1103)): "Hide on the schedule" in
  the session window greys the session out on the grid and drops it from the agenda; a **Hidden**
  filter brings it back.
- **Bookmark sessions privately**
  ([#864](https://github.com/schellingboard/schellingboard/issues/864),
  [#264](https://github.com/schellingboard/schellingboard/issues/264),
  [#865](https://github.com/schellingboard/schellingboard/issues/865)): a bookmark icon in the
  session window keeps a session in view, and "My schedule" can list your bookmarks. Not an RSVP;
  others do not see it.

### Fixed

- **Reasons for unavailable buttons read better**: their hover box has padding, and a tap shows the
  reason once, as a notice that goes away by itself, instead of stacking copies under a hover box.
- **Hover hints match the app's style**: they replace the browser's plain tooltips, and on phones a
  tap on a vote count, your vote or a badge shows its meaning.

### Changed

- **Tidier proposal and attendee filters**: search fills the width beside Sort by, filter chips and
  the result count below it; no empty corners on phones.
- **One "My schedule" filter on the schedule**
  ([#865](https://github.com/schellingboard/schellingboard/issues/865)): replaces My sessions,
  RSVP'd and Hosting. A menu beside it picks which of your RSVP'd and hosted sessions it shows.

## [5.1.0] - 2026-11-18

### Added

- **Hosting on NixOS** ([#1664](https://github.com/schellingboard/schellingboard/issues/1664)): a
  NixOS module runs SchellingBoard as a system service. See the NixOS guide under Self-hosting.
- **Organizers can create a session from a proposal**: a Create session button on each proposal in
  the admin area opens the session form prefilled with its title, description, hosts and end time
  (from its duration), in any phase.

### Fixed

- **Event icons are shown** ([#1588](https://github.com/schellingboard/schellingboard/issues/1588)):
  the icon picker in the event settings draws each icon, and the chosen icon appears beside the
  event's name in the menu and on the home page.
- **Notifications arrive the moment they are sent**: the bell and the notification list updated only
  on reload, so reminders (such as for your own session) could go unnoticed.

## [5.0.0] - 2026-11-11

> **Breaking change**: behind a reverse proxy, set `SB_TRUSTED_PROXIES` (usually `1`) when
> upgrading. Without it, everyone shares one limit on failed logins, so a few mistyped site
> passwords can lock all visitors out for some minutes.
>
> **Breaking change**: the old `/api/…` addresses for scripts (seeding, RSVPs, sessions, proposals,
> votes, comments, meetings) are gone; use the documented `/api/v1` API.

### Added

- **Confirm before moving a session people RSVP'd to**
  ([#289](https://github.com/schellingboard/schellingboard/issues/289)): saving a new time or room
  shows how many people RSVP'd and that they will be told.
- **Told when a session loses its last host**
  ([#953](https://github.com/schellingboard/schellingboard/issues/953)): attendees who RSVP'd get an
  email and a notification, and can take the session over themselves.
- **Become the host of a session nobody hosts**
  ([#714](https://github.com/schellingboard/schellingboard/issues/714)): attendees can take over a
  session left without a host; organizers can filter the sessions list by "No hosts".
- **Event statistics** ([#389](https://github.com/schellingboard/schellingboard/issues/389)): a
  Statistics area in the admin shows how an event went in explained charts and searchable tables,
  downloadable as CSV or ZIP; locations, hosts or session kinds can be left out.
- **Site admins**: organizers can make people site admins, who open the admin pages after signing in
  with a password or email code. The first one is made through a one-time link the server logs.
- **Verified events**: organizers choose per event whether attendees must prove who they are. New
  events are verified; existing events stay open.
- **Personal join links**: organizers make a link for a guest, or mail new links to all or chosen
  guests. Opening it signs the guest in and adds them to the event.
- **Guests without an email**
  ([#1331](https://github.com/schellingboard/schellingboard/issues/1331)): organizers can add guests
  and import CSV rows with no email or a username only. Such guests sign in with a join link and can
  set a password themselves.
- **Choose events when adding or editing a user**
  ([#1335](https://github.com/schellingboard/schellingboard/issues/1335)): the event checkboxes stay
  ticked after adding a user, so several users can join the same events quickly.
- **New days default their booking window**
  ([#1330](https://github.com/schellingboard/schellingboard/issues/1330)): "Bookings open" and
  "Bookings close" follow the day's start and end until you edit them.
- **Placeholder for locations without an image**
  ([#1334](https://github.com/schellingboard/schellingboard/issues/1334)): the admin list and the
  schedule show a picture stand-in instead of a blank space.
- **Failed changes now say what failed**: a refused or unsaved RSVP, comment or attendee count names
  the session and the reason, and says when it might not have been saved.
- **Admins see when a newer release is out**
  ([#788](https://github.com/schellingboard/schellingboard/issues/788)): a red dot beside the
  footer's version names the latest release and links to how to update. Turn the look-up off with
  `SB_UPDATE_CHECK=false`.
- **The schedule opens without a connection**: it shows what your device last saved, marked as
  possibly out of date. After a site upgrade an open page offers a reload; kiosk screens reload by
  themselves.
- **The schedule updates without a reload**
  ([#1111](https://github.com/schellingboard/schellingboard/issues/1111)): session changes, RSVP
  counts, rooms and days appear for everyone as they happen, in the grid, agenda and kiosk. A note
  on the schedule says when it is live, reconnecting, or not updating.
- **An API for scripts and integrations**
  ([#677](https://github.com/schellingboard/schellingboard/issues/677)): organizers can set up
  events, rooms, guests and sessions from a script over a documented, versioned API, with a
  reference at `/api/v1/docs`. Edits made from an outdated copy are refused, not overwritten, and
  long lists come in pages.

### Changed

- **Admin pages no longer shift between tabs**: header, titles and tabs stay in the same place, and
  pulling the page down no longer shows a grey band above the header.
- **Account security is part of Settings**: protecting your name, changing your password and signing
  out other browsers now sit at the end of the Settings page; the old address still works.
- **1-on-1 requests confirm with a message that fades**: after sending a request the pop-up closes
  and a short message says who was asked, instead of a "Done" step. It stays while you hover it.
- **Choose your name with the keyboard**: in "Who are you?", the arrow keys move through the names
  and Enter picks one; typing makes the first match ready to pick.
- **Search for a time zone**
  ([#1329](https://github.com/schellingboard/schellingboard/issues/1329)): an event's time zone is a
  searchable field instead of a long list.
- **Hosts see the vote breakdown of their own proposals during voting**
  ([#1383](https://github.com/schellingboard/schellingboard/issues/1383)): turnout and the split
  across the three choices, for hosts only; it stays hidden from everyone else until scheduling.
- **Site admins replace the admin password**: sign in at `/admin` as a site admin; the server logs a
  link for the first one at start, and `ADMIN_PASSWORD` now only logs a warning. Scripts sign in
  through `/api/v1/auth/login` instead of `/api/auth/login`.
- **Pages now live under `/legacy/`**: only the sign-in screens and the event list still show
  `/legacy/…` in the address bar; every other page keeps its plain address. Old links still work.
- **The schedule, session forms, attendee profiles, settings, notifications and the admin area are
  now faster-loading app pages**: all work as before; Back closes a session. Password protection
  moved to an Account security page linked from Settings.
- **Deleting a day or location now tells RSVPed guests**: attendees whose session is removed or
  moved by it are notified, in the app and by email or push as their settings allow.
- **Self-hosters behind a reverse proxy must set `SB_TRUSTED_PROXIES`**
  ([#679](https://github.com/schellingboard/schellingboard/issues/679)): the app no longer trusts
  the forwarded address by default, so without it all visitors share one limit on failed logins.
- **Everyone signs in again once; sessions then last 30 days from last use**: you stay signed in
  while you visit at least monthly. Before, a sign-in expired after 7 days.

### Security

- **Fewer known vulnerabilities in the Docker image**: it now includes the latest Debian security
  fixes and no longer contains npm or Yarn, which the app does not use.
- **Very long email addresses no longer stall the server**: adding or importing a guest with one
  used to take seconds to be rejected.

### Fixed

- **"Now the host" email for a sole host**
  ([#954](https://github.com/schellingboard/schellingboard/issues/954)): when you become a session's
  only host, the email says you are the host instead of a co-host.
- **The RSVP clash warning lists every clash**
  ([#1042](https://github.com/schellingboard/schellingboard/issues/1042)): it used to name only the
  first session or 1-on-1 it overlaps.
- **The schedule stays visible after an event ends**: it used to be replaced by "Event unavailable"
  once the scheduling phase was over.
- **Room descriptions no longer slide over the time column**: scrolling the schedule sideways showed
  a room's location text across the times on the left.
- **Opening a profile no longer flashes "no longer listed"**: the message showed while the attendee
  list was still loading. A photo that is slow or broken now shows initials, not its description.
- **Scrolling inside a pop-up no longer moves the page behind it**: reaching the end of a long
  pop-up used to scroll the page underneath.
- **Hosts are told when deleting a day or location removes or moves their session**: until now only
  guests who RSVPed were.
- **A proposal says "proposal", not "session"**
  ([#1338](https://github.com/schellingboard/schellingboard/issues/1338)): the hosting prompt and
  its button on a proposal now read "Host this proposal".
- **Form fields no longer zoom the page on phones**
  ([#1333](https://github.com/schellingboard/schellingboard/issues/1333)): tapping a text field used
  to zoom in on some phones.
- **Closing a window no longer loses what you typed**
  ([#1361](https://github.com/schellingboard/schellingboard/issues/1361)): Esc, the close button or
  a click outside asks before discarding an unsent comment or message.
- **A double click or double submit no longer repeats the action**
  ([#141](https://github.com/schellingboard/schellingboard/issues/141)): proposals, sessions,
  comments and RSVPs sent twice by a slow connection or a retry count once.
- **Deleting a guest deletes their photo too**: it used to stay on the server.
- **Edits no longer overwrite each other**
  ([#1111](https://github.com/schellingboard/schellingboard/issues/1111)): saving a session,
  proposal, event setting, profile, guest, day, room or meeting point from a form someone changed in
  the meantime now says so, instead of silently undoing their change.
- **Edit opens the session form reliably**: on a slow device, pressing Edit in a session's details
  sometimes left you on the schedule.
- **Edit in session details opens in a new tab**: Ctrl/Cmd-click on Edit used to close the details
  and open the form in the same tab.

## [4.0.0] - 2026-10-04

> **Breaking change**: the session import API now stores times exactly as sent, so scripts that
> relied on the break being added to each start must add it themselves. The event creation API
> ignores start and end dates, the Text and RSVP'd schedule views are gone, and locations no longer
> have a Hidden setting.

### Added

- **Longer 1-on-1s**: when you ask someone for a 1-on-1 you can choose its length, such as 50
  minutes instead of 20, as long as they are free for all of it.
- **Location unavailability**
  ([#1059](https://github.com/schellingboard/schellingboard/issues/1059)): organizers can mark when
  locations can't be used, several at once, such as a room only free on Saturday, instead of filling
  the grid with blockers.
- **Sessions at any minute, with or without a break**: organizers can place a session at any time,
  not just on the schedule's slots, and leave out the break before one, such as an opening keynote.
- **Clear a search with one tap**: every search box shows an × while it holds text, which empties it
  and brings back the full list.
- **Search the schedule**: a search box above the Grid and Agenda views finds sessions by title,
  description, host or room, and your 1-on-1s by name; on the grid, arrows step from one match to
  the next.
- **Sort proposals by last update**
  ([#778](https://github.com/schellingboard/schellingboard/issues/778)): the proposal list opens
  with new and freshly edited proposals first, and its Sort by menu now shows on every screen size.
  Votes and comments don't count as updates.
- **Find and take on proposals that want a host**
  ([#774](https://github.com/schellingboard/schellingboard/issues/774),
  [#775](https://github.com/schellingboard/schellingboard/issues/775)): a Host wanted filter lists
  proposals with no host or whose hosts ask for a co-host, and one click makes you a host.
- **Comments in Quick Voting** ([#780](https://github.com/schellingboard/schellingboard/issues/780),
  [#781](https://github.com/schellingboard/schellingboard/issues/781)): each proposal shows its
  discussion below it, and its title opens the full proposal to join in; closing it returns you to
  Quick Voting.
- **Filter the schedule to your own sessions**: My sessions, RSVP'd and Hosting narrow the Grid and
  Agenda views to what you are attending or hosting.

### Changed

- **Editing or deleting a session is quicker**
  ([#1005](https://github.com/schellingboard/schellingboard/issues/1005)): it no longer waits for
  every attendee's email before saving; they hear a moment later, and failed notification emails are
  retried.
- **Clearer Delete, and a Cancel button**: proposal and session edit forms gain Cancel to leave
  without saving; Delete now has a trash icon, sits apart from Submit, and is confirmed with a red
  Delete button instead of Yes.
- **1-on-1s open with the scheduling phase**
  ([#952](https://github.com/schellingboard/schellingboard/issues/952)): before it, there is no
  schedule to fit them around, so attendees can no longer offer, ask for or answer 1-on-1s then.
- **Scheduled proposals say so**
  ([#853](https://github.com/schellingboard/schellingboard/issues/853)): the forms to schedule or
  edit a proposal that is already on the schedule link to its sessions and explain that they don't
  follow the proposal.
- **Quicker session setup for organizers**: the admin session form takes a day and two times instead
  of two full dates, offers All locations and Duplicate (e.g. lunch on every day), and fills in the
  room's capacity.
- **Session capacity on the Agenda**: a session's RSVP count shows its capacity too, e.g. 31/45, as
  on the Grid.
- **Sessions and 1-on-1s sit on the schedule where they really start**: one in the 9:00 slot now
  starts at 9:10 on the grid, after the break, instead of looking as if it began at 9:00.
- **Changing an event's break affects only sessions booked afterwards**: sessions already on the
  schedule keep the times attendees have seen.
- **The session import API stores times as sent**: import scripts that relied on the break being
  added to each start must now add it themselves.
- **Every search box searches as you type**: the attendee directory and the organizer lists no
  longer wait for a press of Search, just like the session and proposal searches.
- **A room's whereabouts and capacity show behind its name**: tapping or hovering a room name on the
  schedule now also tells where the room is and how many fit, not just at the top of the grid.
- **The "Open to 1-on-1s" filter only shows when 1-on-1s are on**: the attendee directory hides it
  unless at least one event has 1-on-1s enabled.
- **Confirmed 1-on-1s carry the agenda's booked mark**
  ([#1047](https://github.com/schellingboard/schellingboard/issues/1047)): the same check as on a
  session you have RSVP'd to, so everything you are booked into is marked alike.
- **A tidier site password page**: just the password box and the footer, on one screen. It used to
  sit under an empty header and scroll.
- **Event dates come from its days**
  ([#1058](https://github.com/schellingboard/schellingboard/issues/1058)): creating an event no
  longer asks for start and end dates; the dates shown are those of the days you add. The event
  creation API ignores them too.
- **SchellingBoard has a new home on GitHub**: the source, the issue tracker and the changelog now
  live at github.com/schellingboard/schellingboard, and every link in the app points there.
- **The Agenda view is out of beta**: it no longer carries a beta label or notice.

### Removed

- **The Text and RSVP'd schedule views are gone**: the Agenda, with its search and its My sessions,
  RSVP'd and Hosting filters, does what they did.
- **Locations no longer have a Hidden setting**
  ([#855](https://github.com/schellingboard/schellingboard/issues/855)): to take a room off an
  event's schedule, unassign it from the event. Hidden rooms are unassigned when you upgrade.

### Fixed

- **Screen readers name the phone's menu button**: it used to be announced as an unlabelled button.
- **The session close button no longer covers the RSVP'd and hosting marks**: they sat under it in
  the session details.
- **The schedule grid no longer jumps sideways on load**: your 1-on-1s column used to appear a
  moment later and push every room to the right.
- **Empty required fields no longer show as errors on load**: they now turn red only after you leave
  one empty or try to submit the form.
- **The proposals table fits on narrow screens**
  ([#847](https://github.com/schellingboard/schellingboard/issues/847)): on tablet-sized screens,
  the Edit and Schedule buttons, votes and durations used to be cut off, and vote buttons overlapped
  them.
- **Editing a session keeps all its rooms**: a host's edit used to reduce a session that an
  organizer had put in several rooms to one room.
- **Session details list every room**: a session held in several rooms showed only one of them in
  its details and on the proposal it was scheduled from.
- **Admin errors show where you acted**: a rejected save, create or delete now explains why next to
  its buttons, instead of at the top of the page, often out of sight.
- **Searching sessions and proposals keeps up with typing**: the results now update once you pause,
  instead of after every keystroke, which could make typing stutter on large events.
- **1-on-1s start after the break, like sessions**
  ([#1049](https://github.com/schellingboard/schellingboard/issues/1049)): a 1-on-1 in the 12:00
  slot now reads 12:10 wherever it is shown, and sits with that slot's sessions on the agenda
  instead of ten minutes ahead of them.
- **Saving an outdated proposal form no longer undoes newer changes**: if the proposal changed while
  you were editing it, such as a co-host joining, the save is refused.

### Internal

- **Next.js is gone** ([#1339](https://github.com/schellingboard/schellingboard/issues/1339)): the
  server is its own Node process serving the API and the web app.
- **Developer docs are published** at developers.schellingboard.org from `main`, with interactive
  architecture diagrams; `CONTRIBUTING.md` is now a short entry point into them.
- **Tests name the use cases they cover**
  ([#1084](https://github.com/schellingboard/schellingboard/issues/1084)): every E2E test is tagged
  from a catalogue of use cases, and `make use-cases` reports gaps and over-tested ones.
- **Domain and contracts are workspace packages**
  ([#965](https://github.com/schellingboard/schellingboard/issues/965)): they replace `model/` and
  take the entity types out of `db/`, with CI-enforced boundaries (ADR 0010).

## [3.8.1] - 2026-09-24

### Fixed

- **Footer's "Report a Bug" link opens the right repository again**: it still pointed at the
  project's previous, now-legacy, repository.

## [3.8.0] - 2026-09-12

### Added

- **Hosts set a session's max attendees**
  ([#1032](https://github.com/schellingboard/schellingboard/issues/1032)): the session form starts
  at what the room holds and the host can change it — lower for a hands-on session, higher for
  standing room, 0 for no limit
- **Shuffle the attendee directory**
  ([#1037](https://github.com/schellingboard/schellingboard/issues/1037)): "Sort by → Random"
  reorders everyone, and draws a new order on every page load, so 1-on-1 requests don't all land on
  the names at the top of the alphabet

### Changed

- **Hosts can edit more of their sessions**
  ([#1027](https://github.com/schellingboard/schellingboard/issues/1027)): one that has already
  started is editable apart from its start, and one an organizer placed outside bookable hours or in
  a room nobody may book can be fixed without being forced to move it first.
- **1-on-1 details link to the other attendee**
  ([#1020](https://github.com/schellingboard/schellingboard/issues/1020)): their name in the
  request's heading now opens their profile.

### Fixed

- **RSVPing over a 1-on-1 warns you**
  ([#1033](https://github.com/schellingboard/schellingboard/issues/1033)): the clash warning only
  knew about sessions, so a session overlapping a confirmed 1-on-1 could be RSVP'd without a word

## [3.7.0] - 2026-09-11

### Added

- **Agenda view (beta)**: a list of sessions and your 1-on-1s in start-time order, all rooms
  together, as an alternative to the grid on narrow screens

### Changed

- **Session capacity on the Grid**: a session's RSVP count shows its capacity too, e.g. 31/45

### Fixed

- **Your 1-on-1s in the Text and RSVP'd views**
  ([#1023](https://github.com/schellingboard/schellingboard/issues/1023)): Text lists them among the
  sessions and RSVP'd the confirmed ones, where until now only the Grid view showed them
- **Links to another attendee open their profile**
  ([#1022](https://github.com/schellingboard/schellingboard/issues/1022)): following one from inside
  an open profile — a comment's author, say — left the old one on screen. Closing still returns to
  the list
- **Theme switch centred in the footer**: on wider screens it sits in the middle of the page rather
  than off to one side

## [3.6.0] - 2026-09-08

### Added

- **Install it on your phone**
  ([#317](https://github.com/schellingboard/schellingboard/issues/317)): attendees can add the site
  to their home screen and open it like an app — its own icon, its own window, and no browser
  address bar taking up a line of the schedule. Nothing changes for anyone who doesn't install it
- **Notifications on your phone**
  ([#317](https://github.com/schellingboard/schellingboard/issues/317)): Settings has a new
  **Notifications on this device** section that sends the notifications you already get to the phone
  or laptop itself, so they arrive while the site is closed. Each device is turned on separately and
  gets all of them — the email settings only govern email. On iPhone and iPad the site has to be on
  your home screen first. Needs the site to be served over HTTPS
- **The schedule shows where you are in the day**
  ([#863](https://github.com/schellingboard/schellingboard/issues/863)): a red line marks the
  current time and a "Now" button jumps to it, both while the event is running — until now the line
  was only drawn on kiosks
- **In-app notifications** ([#750](https://github.com/schellingboard/schellingboard/issues/750)): a
  bell in the header counts what is waiting, and the notifications page lists everything newest
  first. Anything that emails you appears here too, so an event with no email set up still reaches
  its attendees
- **Delete or mark read the notifications you tick**
  ([#936](https://github.com/schellingboard/schellingboard/issues/936)): a checkbox per row and a
  page-wide "Select all" drive Mark as read and Delete; with nothing ticked the buttons do nothing,
  and deleting asks first because it cannot be undone
- **1-on-1 meetings, set up by the organizer**
  ([#392](https://github.com/schellingboard/schellingboard/issues/392)): an event's Config tab gains
  a Meetings section — switch 1-on-1s on, list the places you suggest people meet, and cap how many
  unanswered requests one attendee may have out at a time
- **Asking an attendee for a 1-on-1**
  ([#392](https://github.com/schellingboard/schellingboard/issues/392)): attendees mark the slots
  they are free for under Settings, ask someone from their profile, and accept or decline what they
  are asked. Both sides are told the outcome; an unanswered request lapses at its slot
- **Your 1-on-1s on the schedule**
  ([#392](https://github.com/schellingboard/schellingboard/issues/392)): the grid's first column is
  yours alone — agreed 1-on-1s and open requests, stacked where several share a slot. Hover for what
  it clashes with, tap to open or cancel it
- **Arrange a 1-on-1 straight from the schedule**
  ([#945](https://github.com/schellingboard/schellingboard/issues/945)): tapping an empty slot in
  your 1-on-1 column lists who is free then, profile links included, and the request form follows on
- **Say why, when you call a 1-on-1 off**
  ([#946](https://github.com/schellingboard/schellingboard/issues/946)): cancelling takes an
  optional note, which the other person reads on the meeting itself
- **Find the attendees who are open to 1-on-1s**
  ([#945](https://github.com/schellingboard/schellingboard/issues/945)): a new filter in the
  attendee directory, beside Session host and Has profile. It covers every event on the site, not
  only this one
- **Hosts can record how many people came**
  ([#852](https://github.com/schellingboard/schellingboard/issues/852)): a finished session offers
  its hosts a field for the real attendance figure. Only its hosts see it, and 0 means "held, nobody
  came"
- **Two reminders nudge hosts to count the room**
  ([#852](https://github.com/schellingboard/schellingboard/issues/852)): an hour before a session
  starts and a quarter of an hour after it ends, in the app and — where email is set up — by email

### Changed

- **Reading on while a profile is still sliding**: pressing Next or Prev — or swiping again — during
  the slide now moves on another profile instead of being ignored until it lands, so reading through
  the directory keeps up with the finger. Before, every press that arrived mid-slide was lost
- **Session save confirmations clear themselves**
  ([#859](https://github.com/schellingboard/schellingboard/issues/859)): the message confirming a
  session was added, updated or deleted now goes after ten seconds instead of waiting to be closed
- **Schedule details wait until you stop moving**: the pop-up on a session, 1-on-1 or room name now
  appears once the mouse rests on it, instead of at every block the cursor crosses on its way
- **Every pop-up closes the same way**: a small × in the top right corner. Some used to end instead
  in a full-width button that looked like the thing to press next

### Fixed

- **Picking a meeting spot no longer shifts the 1-on-1 form**: the spot's description appeared only
  once it was picked, pushing the rest of the form down under your finger
- **Event names a site page would hide are rejected**: an event named "Guests", "Settings" or
  "Notifications" got a web address the site's own page of that name answers, so the event could
  never be opened
- **Picking your name works however many events a site runs**: from about seven events on, the
  header's event links crowded the name chip off the row, leaving no way to say who you are. The
  links now scroll instead of pushing
- **Picking your name is less fiddly**
  ([#777](https://github.com/schellingboard/schellingboard/issues/777)): the search box is focused
  as soon as the "My name is" box opens, and erasing what you typed no longer closes the box
- **The password prompt names the account it is asking about**
  ([#777](https://github.com/schellingboard/schellingboard/issues/777)): choosing a protected name
  left a blank password box with nothing to say whose password it wanted
- **Account settings says why enabling protection failed**
  ([#716](https://github.com/schellingboard/schellingboard/issues/716)): on a site with no email set
  up, "Enable protection" looked like it did nothing at all
- **A comment opened from an email no longer strands the page it lands on**
  ([#930](https://github.com/schellingboard/schellingboard/issues/930)): a link to a comment on a
  long profile could leave the profile scrolled under its own header
- **A deleted name no longer leaves you half logged in**
  ([#931](https://github.com/schellingboard/schellingboard/issues/931)): the header asked you to
  pick a name again while the comment box still let you post, and posting then failed
- **Kiosk displays move to the current time as soon as the day starts**: a display left on overnight
  sat at the top of the schedule for up to three minutes after the first slot began
- **A modal closed while still opening no longer gets stuck**: pressing Escape or Close before a
  modal had finished fading in could leave it open with no way out but a reload
- **Pull to refresh works on the schedule again**
  ([#858](https://github.com/schellingboard/schellingboard/issues/858)): on a phone, pulling down
  from the top reloads it — a deliberate pull, so panning the grid never reloads by accident
- **The schedule keeps your place**
  ([#860](https://github.com/schellingboard/schellingboard/issues/860)): adding or editing a
  session, or coming back to the schedule from another page, used to return you to its top-left
  corner
- **Leaving an event page while your RSVPs and votes are still loading is quiet**: the browser
  cancels those requests on the way out, and the page used to log each as an error

### Internal

- **`make arch` checks the module graph**
  ([#965](https://github.com/schellingboard/schellingboard/issues/965)) for circular dependencies
  and layer violations, and runs as part of `make precommit`. See `docs/dev/architecture-rules.md`
- **Lint bans ambient clock reads** in `app/`, `db/`, `emails/`, `model/` and `utils/`: "now" comes
  from the request boundary, so the dev fake clock cannot be bypassed. See ADR 0004
- **The dev server accepts a Cloudflare quick tunnel as an origin**, so the site can be tried on a
  phone — the way to test notifications there — without the page arriving script-less

## [3.5.0] - 2026-08-30

### Added

- **What's new, in the app**: clicking the version at the bottom of any page opens a short summary
  of what the last three releases changed, each with its release date, so it is easy to see whether
  the site is running something recent. A site running a build made since the last release lists
  those changes too, as "Unreleased". A link goes on to the full changelog on GitHub
- **Comments on attendee profiles**: a profile now ends with the same comment section sessions and
  proposals already have — threaded replies, likes, editing and deleting your own comments. Open
  anyone in the directory to say hi or arrange to meet up
- **Comments on sessions**: a session's details now have the same comment section proposals already
  had — threaded replies, likes, editing and deleting your own comments. Open any session in the
  schedule to discuss times, rooms or last-minute changes
- **Emails for session and profile comments**: hosts hear when someone comments on a session they're
  hosting, and you hear when someone writes on your profile — the way proposal hosts already did.
  Both are on by default and can be turned off in Settings. "Someone comments on a thread I've
  commented on" now covers sessions and profiles too, and stays off by default
- **Moving between attendee profiles slides instead of jumping**: Prev, Next and the arrow keys now
  slide one profile out as the next slides in, the way a swipe already moves between them

### Changed

- **Proposing a session or booking one now asks who you are first**: "Add Proposal" is greyed out
  until you pick your name, the way voting already was, and both forms ask for a name instead of
  opening. Before, either could be submitted with no name chosen at all, leaving an entry nobody was
  recorded as having created
- **What a room offers is easier to find**: room names on the schedule grid that have a description
  now carry an ⓘ, and tapping or hovering the name opens it. Before, the description only appeared
  when a mouse happened to rest on the name, with nothing to suggest it was there, and on a phone it
  was cut off at the edge of the screen
- **"Back to ..." links look the same everywhere**: on the session form, the proposal form and the
  user import page they were red buttons or gray buttons that competed with the page's real action.
  All of them are now the same quiet "← Proposals" style already used elsewhere
- **The session form starts where every other form does**: the add and edit session pages left an
  empty band above the form that no other page has
- **Notification emails link instead of quoting**: emails about a session being moved or deleted, or
  about you being added as a co-host, no longer repeat the session's description, and comment emails
  no longer repeat the comment. Each says what happened and links to it. Before, the full text went
  out to every recipient's email provider whether or not it had anything to do with the notification

### Fixed

- **Deleting a proposal goes straight to the list**: the delete could throw an error into the
  browser on the way out, because the page of the proposal just deleted was rendered once more
  before the list appeared
- **The session form shows which day owns the small hours**: a day that runs past midnight is now
  labelled with the hour it ends ("Friday, June 13 (until 03:00 Sat)"), and its start times after
  midnight carry their weekday ("Sat 01:10"), so it's clear that the late slots belong to the
  evening's day. Day names also follow the event's timezone instead of the reader's, which could
  show the day before or after near midnight
- **Sessions after midnight are scheduled on the right date**: on a day that runs past midnight (say
  Friday 09:00 to Saturday 03:00), booking a session at 01:00 saved it on the Friday morning instead
  — almost a day early — where it vanished from the schedule entirely. Late-night times now land on
  the following calendar date, including on the last night of an event
- **Interrupting a profile slide no longer restarts it**: pressing Next or Prev (or swiping again)
  while a profile was still sliding into place used to snap the card back to the start and replay
  the whole slide, putting off the arrival a little more with every press. Repeated presses in the
  same direction now let the first slide simply finish, a press the other way turns the card around
  smoothly from wherever it is, and catching a sliding card with a finger picks it up where it is
  instead of teleporting it
- **Setting a password no longer leaves your name stuck in the header**: after protecting your name
  from the same browser you had already picked it in, the header kept showing your name while the
  site had stopped recognising it — so "Edit profile" and "Settings" both answered that no name was
  selected, and the chip for picking one again was nowhere to be found. Setting a password now signs
  that browser out on the spot, so the header offers "Select your name" straight away and you pick
  your name again with the password you just set. A password reset signs you out the same way
- **A protected name is asked to log in, not to pick a name it already picked**: if you protected
  your name from your phone while your laptop still had that name selected, Settings and Edit
  profile on the laptop told you to select who you are — advice that could not help, since your name
  was selected. Both pages now say the name is protected and point you at the header chip to switch
  to it with your password or emailed code

### Security

- **Sessions can only be booked in the hours their day allows**: a session's times were taken on
  trust from the form, so a hand-crafted request could place one at any hour of the day it named —
  before bookings opened, after they closed, running on into the hours you kept for yourself, or off
  the schedule grid. The day is now looked up in the site's own records and the session required to
  start and finish inside its booking window. Organizers are unaffected: the admin pages place
  sessions as before
- **A booked session can't outlast the event's maximum**: the length also came from the form and was
  never rechecked, so a hand-crafted request could hold a room for the whole booking window. Hosts
  booking for themselves are now held to the longest duration the form offers
- **A cap on how much login mail one attendee can be sent**: asking for a login code, or for a link
  to set a password, sends mail to the address on file, and nothing limited how often. At most 20
  such mails a day now go to any one attendee
- **Uploaded pictures now need the site password too**: profile photos, room photos and the venue
  map were handed to anyone who asked for them by address, with no authentication required. A
  photo's address ends in a long random code nobody could guess, so this mattered only for the venue
  map, which sits at a fixed address. The reason for this was that, surprisingly, it's the default
  way Next.js handles images. See the note _"If the src image requires authentication, consider
  using the unoptimized property to disable Image Optimization."_
  [here](https://nextjs.org/docs/app/api-reference/components/image).

### Internal

- Room photos shipped with the demo data no longer make Next warn that the image loader ignores the
  requested width. The custom loader hands anything outside `/media/` back unchanged, so those
  `<Image>`s now declare `unoptimized` instead of asking for a srcset of identical URLs
- Releases are made by CI instead of by hand on a laptop: pushing a `vX.Y.Z` tag builds the image,
  runs the E2E suite against it, and only then publishes it to Docker Hub and opens the GitHub
  release. Whether the release takes over `:latest` is worked out from the repository's tags instead
  of being remembered, so a patch to an older line can no longer displace a newer one. See
  [docs/dev/releasing.md](docs/dev/releasing.md)
- Release-upgrade tests: `make test` now restores an older release's seeded database, migrates it
  forward and exercises CRUD on it, so a migration that only breaks against real data, or a read
  path that assumes a shape only new rows have, fails before it ships. Releasing records the
  fixture, once per release that changes the schema. See
  [docs/dev/testing.md § Release-upgrade tests](docs/dev/testing.md#release-upgrade-tests)
- The E2E test for comment likes is marked slow and waits for the reloaded modal's like count before
  asserting that the hover preview is hidden. Two identities, a second browser context and a reload
  ran it just over the 30s default, and the tooltip assertion failed on an element that had not
  rendered yet
- Every server action that isn't a login or logout checks the site-auth cookie itself. Next only
  dispatches an action on the route that defines it, so one on a protected page was already
  unreachable without site auth — but that is a framework detail, not a control this codebase owns.
  A test enumerates the `"use server"` exports and fails on one that is neither classified as
  pre-auth nor shown to refuse an unauthenticated caller
- Comments live behind a scope-agnostic core (find, edit, like, delete) plus one repository per
  subject, so proposals, sessions and profiles share a single implementation. Adding a fourth thing
  to comment on is a join table and one line of wiring, not another copy of the same forty lines
- `scripts/e2e-flake-hunt.sh` runs the E2E suite N times against one build and keeps every run's
  JSON report plus traces of what failed; `scripts/e2e-flake-report.ts` aggregates those into a
  report ranking flaky tests by failure rate and grouping them by error signature. See
  [docs/dev/testing.md § Flake hunting](docs/dev/testing.md#flake-hunting)
- CI names the E2E tests that only passed on retry — a warning annotation and a job-summary table
  from `scripts/ci-flaky-summary.ts`, plus Playwright's `github` reporter putting each failed
  attempt next to the line that failed — and uploads the Playwright reports plus the traces of
  failed attempts as an artifact. Before, retries turned a flake into a plain green check with
  nothing kept to debug it. See [docs/dev/testing.md § Flaky tests](docs/dev/testing.md#flaky-tests)
- A local E2E run retries a failing test once and still fails if it then passes
  (`failOnFlakyTests`). The retry is what makes `trace: on-first-retry` record anything, so a flake
  now leaves a trace to open instead of a bare error message, and a broken test is told apart from a
  flaky one — without letting either through `make precommit`
- eslint ignores the Playwright output directories. It parsed the trace-viewer bundle inside
  `playwright-report/`, which ran it out of heap — so `make lint`, and with it `make precommit`,
  crashed after any local E2E run until the report was deleted. Prettier was unaffected: it skips
  gitignored files by default, eslint does not
- Throwaway names in E2E tests carry the worker's process id and a counter, not just `Date.now()`:
  two parallel workers can land in the same millisecond, and the duplicate name would surface as an
  unreproducible locator failure somewhere else entirely
- E2E specs that change site-wide settings run in their own Playwright project, after the parallel
  bulk and with the site to themselves. `settings.spec.ts` restored what it changed, but only after
  asserting on it, and nothing stopped a future test from reading the site title in that window
- The attendee-directory E2E tests assert the order of two named seeded attendees instead of who
  sits first in the whole list, which a user created by a parallel admin test could take. The rule
  behind it — never assert on a global aggregate of shared data — is written down in
  [docs/dev/testing.md § E2E conventions](docs/dev/testing.md#e2e-conventions)
- The schedule-layout E2E tests scroll until what they assert on has moved, instead of wheeling a
  fixed amount and waiting 300–500ms for it. The room-details hover retries too: under load the
  mouse could arrive before the grid had hydrated, and that first hover was simply lost
- E2E tests settle the page before reloading it rather than after. The kiosk tests wait for the dev
  clock's refresh to finish streaming, and the view-session test for the fetches the session modal
  starts; a reload aborts whatever is still in flight, which logs the RSC-payload and `NetworkError`
  failures the console guard fails on. Waiting only afterwards was too late
- Mail E2E tests wait for the mail they triggered by its identity instead of counting how many match
  its subject. Mailpit answers a search with the newest 50 matches and keeps only the newest 500
  messages, so once a few suite runs had filled those the count of "Set your password" mails for one
  guest stopped growing and every test waiting for one failed. The waits are also 15s now:
  rendering, SMTP and indexing all stretch under parallel load
- E2E tests no longer decide what to assert from a single `isVisible()` sample (quick voting, the
  voting-disabled state, admin login, the RSVP capacity test). Each now waits for the state it
  expects, and the RSVP capacity test books a slot that overlaps nothing, so whether it has to
  confirm a clash warning no longer depends on what else is scheduled
- The session modal cancels its RSVP request when it closes and ignores one the browser kills on the
  way out of the page. The rejection had nowhere to go and surfaced as an uncaught "NetworkError
  when attempting to fetch resource" — noise in the browser console, and a failed E2E run whenever a
  reload caught the request in flight
- The kiosk E2E test waits for the `kiosk` cookie to be gone before it navigates on. `?kiosk=0`
  leaves the now line out of the server render, so the assertion after it could pass before the page
  had hydrated and run the effect that clears the cookie — and the page after that came up in kiosk
  mode again. The rule behind it — an assertion the server render already satisfies says nothing
  about what a page does on hydration — is written down in
  [docs/dev/testing.md § E2E conventions](docs/dev/testing.md#e2e-conventions)
- The E2E name-switcher helper taps the header chip again when neither the menu nor the modal
  opened. The header comes from the server render, so the chip satisfies every check Playwright
  makes a moment before React has attached its handler, and a click in that window is dropped — the
  test then sat out its full 90s waiting for a modal that was never going to open
- The emoji, label and display order of a vote live only in `app/(site)/votes.ts`, and
  `VotesContext` exposes `proposalVoteLabel` beside `proposalVoteEmoji`. The choice→label mapping
  had been copied into three components, each free to drift from the emoji next to it
- The ❤️/⭐ tally against a proposal is one `VoteTally` component instead of three hand-written
  copies, and the vote breakdown lists its rows from `VOTE_CHOICES`. Both had the emoji spelled out
  inline, so a change in `votes.ts` would have left them behind
- The proposal table's sortable column headers, filter buttons and Edit/Schedule pair are each
  written once rather than copied five, three and two times. Copies had already drifted: the
  "Host(s)" header was the only one not left-aligned, only "My proposals" announced itself as
  pressed to a screen reader, and the "No proposals found" row stopped one column short of the table
  during the scheduling phase
- `date-fns` is gone from the dependencies. The day picker held its last import; every other date is
  formatted with luxon, which is what the timezone-aware formatting needs anyway
- The admin cookie check for server actions and server components is one `isAdminRequest` in
  `utils/acting-admin.ts`, the counterpart to `utils/acting-guest.ts`, instead of the same private
  helper copied into all eleven admin action modules, the admin layout and `require-admin.ts`
- `update-session` establishes that the caller hosts the session before it judges the times sent
  with the request, so a stranger gets `403 Only a host may edit this session` rather than a
  complaint about the booking window
- The session routes check that the day id they were sent is a string before looking it up: any
  other JSON value reached the query as an unbindable parameter and failed the request as a server
  error

## [3.4.2] - 2026-08-24

### Fixed

- **Only the event's own rooms can be booked**: the location list when adding or editing a session
  offered every bookable room in the system, so a session scheduled from the proposal list could end
  up in a room belonging to another event — and then never appear on the schedule. Attendees are now
  offered exactly the rooms assigned to that event, that are bookable and not hidden, and a session
  saved in any other room is refused
- **The session form says why it was refused**: adding or editing a session that the site turned
  down showed only "Failed to update session". It now shows the actual reason, such as the name
  protection or room message

### Security

- **A session's capacity always comes from its room**: the session form sent the room's capacity
  along with the session, so a hand-crafted request could claim any capacity and get past a hard
  RSVP limit. Capacity is now read from the room itself

## [3.4.1] - 2026-08-21

### Fixed

- **Long profiles scroll again**: a profile with more in it than fits the window was cut off at the
  bottom with no way to reach the rest. Only a phone held upright was unaffected

## [3.4.0] - 2026-08-21

### Added

- **Hosts see how their proposal did**: during the scheduling phase your own proposal shows a vote
  breakdown — how many attendees voted, and how the votes split between ❤️ Interested, ⭐ Maybe and
  👋🏽 Skip — ending with a rough range for how many people to expect. That range comes from a formula
  fitted to 13 sessions at a single event, so it can be well out in either direction: use it to pick
  a room, not to plan handouts. Expect it to change as more events are recorded. No figure is shown
  when fewer than one attendee in ten voted, when nobody voted ❤️, or before the event has
  attendees. Only a proposal's hosts see it; a proposal nobody has taken on shows it to everyone.
  Who voted which way is still never shown
- **Dark mode**: chosen with the System / Light / Dark switch at the bottom of every page (and under
  "Appearance" in settings). "System" — the default — follows your phone or laptop. The choice is
  remembered per device and applies on the login screen and on a kiosk display too
- **Read through the attendees one after another**: a profile now opens over the list instead of
  replacing it, with **Prev** and **Next** at the top, so closing puts you back exactly where you
  were with your search and filters intact. Arrow keys do the same, Escape closes, and on a phone
  you swipe sideways. Prev and Next follow whatever the list is showing, and the count at the top
  ("12 of 87 attendees") says where you are. Profiles opened from a session, proposal or comment
  work the same way, over the full attendee list. Each profile is a step in browser history, so Back
  retraces the ones you read
- **Sort the attendee directory by who edited their profile last**: a "Sort by" choice switches
  between "Name (A–Z)" and "Recently updated", and each row shows when that profile was last edited.
  Nothing recorded edit times before this version, so every profile that already has something in it
  is dated from the upgrade and they rank together, ahead of the empty ones. While a search is
  active the list stays ordered by match quality and the choice is unavailable
- **Show only the attendees who have filled something in**: a "Has profile" filter hides the names
  that carry nothing but a name, and combines with "Session host". Anything an attendee entered
  counts — bio, pronouns, location, languages, photo, an answered conversation starter or a contact
  detail
- **Formatting and clickable links in the rest of your profile**: conversation-starter answers and
  contact details now accept Markdown, like "About me" already did, and a plainly pasted web or
  email address becomes clickable

### Fixed

- **The link button now guesses which half of the link you selected**: selecting a word and pressing
  the link button (or Ctrl+K) used to put it where the web address belongs, leaving `[](my blog)`.
  It now becomes the link's visible text, `[my blog](url)`, with `url` left to replace. A selected
  web address still goes where the address belongs
- **The vote you picked is now unmistakable**: a chosen vote button was marked only by a pale blue
  tint, nearly invisible with a dark-mode browser extension or for anyone who has trouble telling
  colours apart. It is now filled solid blue with a check mark, and screen readers announce it as
  selected
- **Proposal search reads the whole description**: "Search proposals" only looked at titles and the
  opening words of a description, so a term further down found nothing. Descriptions are now
  searched all the way through, bold or italic text is matched as it reads on screen, and matching
  is stricter — the handful of proposals that genuinely match, not half the list. A small typo is
  still forgiven
- **Searching a long proposal list no longer makes the page stutter**: with a couple of hundred
  proposals, every letter typed into "Search proposals" left the page unresponsive for a moment, as
  did sorting, filtering or voting from the list. Searching now keeps up with typing
- **Room colours on the schedule are readable**: a session block was filled with its room's colour
  at full strength and lettered in white, leaving titles all but invisible on yellow, lime or amber.
  Blocks are now a light wash of the colour with a strong border in it and ordinary text, so all 22
  room colours read equally well

### Changed

- **Profiles show the photo big**: instead of a small round thumbnail, with name, pronouns, location
  and languages under it and the bio, prompts and contact details beside it on a wide screen. Photo
  and name stay in view while scrolling; on a phone everything stacks as before. Photos are cropped
  to a square around their centre, so upload one with the face roughly in the middle
- **The attendee directory shows who people are, not just their names**: each row now carries the
  first couple of lines of the bio — or, failing that, the first conversation starter answered — so
  the list can be read straight through. Faces are bigger, and the whole directory is on one page
  instead of 25 names at a time
- **Searching and filtering the attendee directory is instant**: it no longer reloads the list from
  the server and drops you at the top. The address bar still carries what you are looking at, so a
  filtered or searched list can be bookmarked and shared as before
- **The attendee directory is wider on a large screen**: update times no longer crowd the names. On
  a phone the update time sits under the name, and a "Session host" badge no longer squeezes the
  name into two lines
- **"Back to attendees" is now a small link, not a big red button**: on the edit-profile and
  settings pages it is a quiet "← Attendees" link in the corner, the same as everywhere else
- **The documentation is shorter and easier to skim**: walls of prose became bullet lists, the
  important warnings — an RSVP is a commitment, the name picker is not a login, don't copy a live
  database — are now highlighted boxes, and the background on how the attendance prediction was
  fitted is down to a sentence. The attendee guide is a fifth shorter without losing anything you
  need to use the app. See [the documentation](https://docs.schellingboard.org/)
- **Attendee search now looks at the whole profile**: it also matches the contact details attendees
  chose to publish (handles, usernames, websites, and the service they belong to) and the prompt
  questions themselves, not only their answers. Private email addresses are never searched

### Internal

- A fitted model for predicting session attendance from voting results, in
  `docs/dev/attendance-model/`, based on 13 sessions from a 259-attendee event. It predicts a range
  rather than a number, and the write-up is anonymised so it can be shared with hosts. With 13
  sessions the vote–attendance correlation is not statistically significant, so it is a best guess —
  counting attendance at the next event is what would settle it
- Comments and the likers of a comment are ordered by when they were written, falling back to
  insertion order rather than their random id on a tie. `tests/integration/comment-likes.test.ts`
  failed intermittently because of it, and the same coin flip could reorder a thread in production
- Groundwork for dark mode: colours are named by role (`bg-surface`, `text-fg-muted`) and defined
  once in `app/globals.css`, where a `@variant dark` block holds the values that differ. A unit test
  holds both themes to a WCAG contrast ratio per pair, so a washed-out colour fails the build. See
  [ADR 0005](docs/dev/adr/0005-dark-mode.md)
- The schedule, the session and proposal forms and the admin locations page name colours by role
  instead of by palette shade. A location's colour is derived from its hue with `color-mix()`
  against the current surface and foreground, so a single `loc-<name>` class works in both themes
  and the `@source inline(...)` safelist is gone; `tests/unit/location-colors.test.ts` recomputes
  the contrast of all 22 hues in both themes. The rest of the app still uses palette shades
- Dependabot now keeps the mailpit image up to date. Its pin was repeated in
  `docker-compose.dev.yml` and both CI workflows, and Dependabot cannot see a workflow's `services:`
  image ([dependabot-core#5819](https://github.com/dependabot/dependabot-core/issues/5819)), so CI
  starts mailpit from the compose file and the pin has a single home. The image carries a tag as
  well as a digest, since a digest alone gives Dependabot no version to compare
- Seeded guests with a profile now carry a last-edited date spread over the past month, instead of
  all being undated — "Recently updated" had nothing to sort in dev and demos
- The dev seed (`make dev-db-seed`) defaults to a `large` profile: 400 guests, ~750 proposals and a
  mostly filled Gamma schedule, generated deterministically on top of the unchanged curated
  fixtures, so slow list rendering surfaces before a real event hits it. The E2E suite always seeds
  the curated-only `small` profile (`SEED_PROFILE` selects one explicitly), so tests stay fast and
  cannot come to depend on bulk data. The seed script is split into `scripts/seed/`: curated data
  under `data/`, the bulk generator in `bulk.ts`
- All screenshots on the landing page and in the docs recaptured against the large seed profile, so
  lists scroll and the schedule looks like a real event. The settings shot is in dark mode, which is
  the one place both sites show that the app has themes
- Conference Gamma gets four more seeded proposals: two hosted by Hana Kobayashi, the most complete
  seeded profile, and two with no host yet. Both cases were previously only reachable through random
  host assignment, which made them awkward to point a screenshot at

## [3.3.1] - 2026-08-08

### Fixed

- **A greyed-out button now says why it is greyed out**: for a greyed-out vote button, "Go to Quick
  Voting!", "View Schedule", "Add Proposal", "Schedule" or one of the proposal filters, the reason —
  "Voting will be enabled at …", "Select a user first" — used to appear only when hovering with a
  mouse, which a phone cannot do, so there the button just looked broken. Tapping or clicking one
  now shows the reason at the bottom of the screen for a few seconds. Those buttons also keep their
  place in the Tab order, and a screen reader now announces that they are unavailable together with
  the reason, instead of skipping past them in silence
- **Quick Voting reads better on a phone**: the text no longer runs into the edges of the screen.
  The big "Back to Proposals" button at the top has become a small "← Proposals" link, so the
  proposal you are voting on is the first thing you see, and the "You are: …" line is gone — your
  name is already in the header
- **The "← Events" link in the admin area is easier to hit**: it was too small to tap reliably with
  a thumb

### Added

- **Every documentation page says when it was last updated**: pages on
  [docs.schellingboard.org](https://docs.schellingboard.org) now end with the date of the last
  change to that page, and hovering it lists the recent ones — so it's clear at a glance whether
  what you're reading has kept up. Each version of the documentation is dated from its own release,
  not from the newest
- **The attendee guide now explains the parts attendees kept asking about**: what the three phases
  are and what each one lets you do; why the vote buttons are greyed out before voting opens (the
  most common source of confusion); that vote counts stay hidden until voting closes, so nobody's
  vote sways anyone else's; that Quick Voting is the fast way through and your votes can be changed
  at any time; both routes for putting a proposal on the schedule, including that hostless proposals
  are up for grabs and the same proposal can be scheduled twice; that only vote counts are ever
  shown and never who voted which way; a rough rule of thumb for reading vote counts as expected
  attendance; and that proposing and voting commit you to nothing while an RSVP does. See the
  [attendee guide](https://docs.schellingboard.org/attendee-guide/)
- **A guide to backing up your instance**: self-hosters now have a documented way to take a copy of
  their data — the database and everything uploaded through the admin UI — while the site keeps
  running, along with how to restore it and what else to keep safe. See
  [Backup and restore](https://docs.schellingboard.org/self-hosting/backup/)

### Internal

- `scripts/docmd-git-history.js` dates the docs pages from git. docmd's own git plugin was
  configured for it and worked in `make docs`, but it asks the build engine for the log and the
  engine runs `git log` in the working directory — so the worktrees `build-docs.sh` builds each
  published version from were all rejected as outside the repository, the error was swallowed, and
  every page of the live site shipped undated. `build-docs.sh` now fails the build if any page comes
  out without a date, since nothing else notices. Avatars are left off so readers aren't sent to
  Gravatar. See
  [docs/dev/documentation.md § Dating each page](docs/dev/documentation.md#dating-each-page)

## [3.3.0] - 2026-08-01

### Added

- **Comments on proposals**: attendees can discuss a proposal by leaving a comment on it. Replies
  are threaded and can be folded away; you can like a comment and see who else liked it, edit or
  delete your own comments, and link to any single comment. Deleting discards the text for good —
  there is no history and no undo.
- **Emails when a session is deleted**: hosts and RSVP'd attendees are now told when a session
  disappears, not only when it moves. It uses the same two settings attendees already have for
  session changes, so nobody has anything new to turn on
- **Emails on new comments**: proposal hosts are emailed when someone comments on their proposal (on
  by default), and anyone can opt in to be emailed about later comments on a proposal they commented
  on (off by default). Both are in Settings
- **`SCHELLINGBOARD_VERSION` in `docker-compose.yml`**: self-hosters can now pin the image to a
  specific release tag instead of always running `latest`

### Changed

- **A proposal without a host is now clearly a request, not an oversight**: leaving the host field
  empty has always meant "I'd like someone to offer this", but nothing said so. The proposal form
  now explains it, a proposal with nobody hosting it shows "No host yet" in italics in the list and
  on its own page instead of a dash, and its page invites anyone who could give the session to add
  themselves as a host. The attendee guide explains it too
- **A simpler `docker-compose.yml` for self-hosting**: the file you copy to run SchellingBoard now
  describes only SchellingBoard itself. It used to also include a mail-catching tool that only
  developers of SchellingBoard need, and instructions for building the app from source rather than
  using the published image — both of which invited the question of whether you were supposed to run
  them. `.env.docker.example` also drops `COMMIT_HASH`, a setting that had no effect. Nothing to do
  if you already run it: your existing file and settings keep working
- **Saving a form that has errors now says why, right where you clicked**: on longer forms — editing
  your profile, proposing a session, adding or editing a location — a summary of everything that
  needs fixing appears next to the Save button, instead of the page simply not moving because the
  message sits somewhere further up. Each entry is clickable and takes you to the field it belongs
  to, opening the "Languages", "Contact details" or "Conversation starters" section first if the
  field is hidden inside it

### Fixed

- **The "Scheduling will be enabled at …" note is no longer cut off**: on a proposal's page,
  hovering the greyed-out Schedule button showed a note that was clipped at the left edge of the
  window it opened in, so it started mid-word. It is now shown in full
- **"Voting will be enabled at …" now shows the time on your own clock**: on the proposals list and
  a proposal's page, the note saying when voting or scheduling opens was given in the time zone of
  the machine running the site, so a site hosted abroad announced the wrong time. It now shows the
  time in your own time zone — useful when you are reading it weeks before travelling to the venue —
  and names that zone whenever it differs from the event's, the same way comment timestamps do

### Internal

- Dev-only services moved to `docker-compose.dev.yml`, so `docker-compose.yml` is purely the
  deployment file self-hosters copy. `make mailpit` is unchanged; a bare `docker compose up mailpit`
  now needs `-f docker-compose.dev.yml`. `make docker-build` builds via `docker build`, since the
  deployment file no longer carries a build context, and tags only `:$VERSION` — `:latest` is now
  tagged in the release checklist next to the `major` and `major.minor` tags, so a build from an
  arbitrary working tree can't claim to be the newest release. That build now lives in
  `scripts/docker-build.sh`, which `make docker-build` and `scripts/e2e-docker.sh` both run, so the
  release build stays a cache hit of the image the E2E suite tested
- `tests/unit/docker-compose-env.test.ts` guards the environment variables in `docker-compose.yml`
  against the Configuration reference and `.env.docker.example`. Nothing executes that file — its
  only user is a self-hoster — so a variable the app started needing could be documented and set in
  a `.env` yet never reach the container, with nothing to say why the feature was inert
- `docs/dev/coding-guidelines.md` states when a comment earns its place: comment the WHY, default to
  none, never restate the code or repeat a signature in a doc block. It explicitly outranks
  consistency with surrounding code, so an agent asked to match the local style doesn't reproduce
  noisy comments. `CONTRIBUTING.md § Code Style` and `AGENTS.md` both point at it
- `CONTRIBUTING.md` was split: it keeps the day-to-day material and now indexes five longer chapters
  moved to `docs/dev/` — testing, database migrations, running multiple instances, the documentation
  and landing-page build, and the release checklist. `AGENTS.md` links to them directly instead of
  restating them
- `make test-e2e-docker` runs the E2E suite against a container built from the working tree, instead
  of the `next start` server the other E2E runs use — the only tier that exercises the image we
  actually publish, including its standalone build, its `/data` volume and its UTC clock. It is a
  step in the release checklist, between tagging and pushing the tag, and it is what found the time
  zone bug fixed above. See
  [docs/dev/testing.md § Testing the Docker image](docs/dev/testing.md#testing-the-docker-image)

## [3.2.0] - 2026-07-29

### Added

- **Documentation website**: the attendee guide and the organizer and self-hosting documentation now
  live at [docs.schellingboard.org](https://docs.schellingboard.org), searchable and readable on a
  phone. A version selector lets you read the documentation for the release you're actually running,
  rather than whatever is newest
- **Help link in the footer**: every page, including `/admin`, now links to the documentation next
  to "Report a Bug". On narrow phones the footer wraps onto a second line instead of squeezing the
  links together
- **A logo**: SchellingBoard now has one — two schedule grid lines crossing at a single filled slot.
  It appears on [schellingboard.org](https://schellingboard.org) and
  [docs.schellingboard.org](https://docs.schellingboard.org), and replaces the generic calendar icon
  that used to show in the browser tab and on a phone home screen. In the browser tab it switches to
  a light version when your browser is in dark mode, so it doesn't disappear against a dark toolbar
- **Formatting toolbar for descriptions**: every box that accepts Markdown — session and proposal
  descriptions, "About me", and the event description in the admin area — now has a small toolbar
  for bold, italics, links, bullet and numbered lists, quotes and code, with keyboard shortcuts
  (Ctrl+B, Ctrl+I, …). A **Preview** tab shows how the text will look before saving
- **Bigger profile photos**: on an attendee's page, click their profile picture to see it enlarged;
  press Escape, tap outside it, or use the close button to dismiss. Profile pictures are now kept at
  a higher resolution so the enlarged view stays sharp — photos uploaded before this release keep
  their old, smaller size until the attendee uploads a new one. Small pictures are never blown up:
  one uploaded at, say, 300×300 is still stored at 300×300, and a long, flat one that can't be
  cropped to a square of at least 256×256 is now refused with an explanation instead of being
  stretched

### Changed

- **Search ignores accents**: searching the schedule or the attendee list for "Jose", "Munchen" or
  "Espanol" now finds "José", "München" and "Español" — and the other way round, so a name typed
  with accents still finds it. The same applies to the suggestion lists when editing your profile
  and to picking session hosts
- **Footer always visible in the text and RSVP'd schedule views**: on a large screen it now stays at
  the bottom of the window instead of following the last session, so it no longer floats mid-page
  when there is little to show — the same as the proposals list. On phones it still ends the page,
  and the grid view keeps it at the end of the schedule, where a fixed footer would add an extra
  scrollbar
- **One less click after creating/updating/deleting a session**: now goes straight back to the
  schedule, replacing the intermediate confirmation page with a message you dismiss when you've read
  it
- **Clearer errors when adding or editing users**: the admin users page now points at the field
  that's wrong — "Name is required" under the name, "Invalid email address" or "A user with this
  email already exists" under the email — instead of showing one message above the whole list
- **Clearer errors when adding or editing locations**: the admin locations page now points at the
  field that's wrong — "Name is required" under the name, "Capacity must be a non-negative whole
  number" under the capacity, the reason a photo was rejected under the image — instead of showing
  one message above the whole list

### Fixed

- **Email configuration in Docker Compose**: `SITE_URL` now reaches the app when it is set in the
  Docker environment file, so enabling email no longer prevents the container from starting
- **"RSVP'd" view no longer shows every session**: before you had RSVP'd to anything, the RSVP'd
  view listed the whole schedule instead of nothing. It now always shows only the sessions you have
  RSVP'd to or are hosting
- **Saved passwords no longer get mixed up**: browsers couldn't tell this site's different passwords
  apart — the site password, the organizer password, and each attendee's own password all looked
  like the same login — so a saved password could be overwritten or offered in the wrong place. Each
  is now saved as its own entry
- **Emails about a session's time now match the schedule**: when a session was rescheduled or you
  were added as a co-host, the emailed start time didn't account for the break at the start of the
  slot, showing a time earlier than what the schedule actually displayed

### Internal

- Flaky E2E tests fixed at the source rather than by retrying: the shared `selectUser` helper now
  waits for the name switch to actually land (it used to return while the picker was still open over
  the page, so the next click could be swallowed), the phase tests assert that vote buttons are
  _disabled_ outside the voting phase instead of absent — they are always rendered for a non-host,
  so the old assertion only passed by beating the name switch — the attendee-search test waits for
  the query to reach the URL before following a link, and the profile-prompt test matches the prompt
  pool with one locator instead of sixty round trips per poll
- E2E tests moved to their own CI workflow (`.github/workflows/ci-e2e.yml`), skipped for changes
  that cannot reach the app — `docs/`, `www/`, and repository prose. Documentation-only pull
  requests no longer wait for a browser run; lint, build, type check and the unit and integration
  tests still run on everything
- The displayed app version now describes the parent of the jj working-copy commit instead of `@`
  itself, preferring a tag on it over its hash, with `-dirty` appended when `@` has changes.
  `jj new v3.1.0` therefore shows `v3.1.0`, so screenshots and demos of a released version aren't
  labelled with an anonymous working-copy hash
- **Admin API auth hardened**: the `/api/admin/*` seeding endpoints are now authenticated in the
  proxy rather than in each route, so they reply with JSON (401/403/404) instead of an HTML login
  redirect, no longer require a site cookie alongside the admin one, and reject cross-site requests
  (CSRF). Scripts that only handled a 401 should also handle 403 (cross-site) and 404 (admin API
  disabled)
- The [schellingboard.org](https://schellingboard.org) landing page moved into this repository as
  `www/`, and its screenshots into `docs/screenshots/` as the project's single copy — the
  documentation site can use the same files, so a screenshot is recaptured once instead of twice.
  `make www` builds it; a workflow publishes it to the `schellingboard.org` repository on every push
  to `main`, since GitHub Pages allows only one custom domain per repository and this one serves
  `docs.schellingboard.org`. See
  [docs/dev/documentation.md § The landing page](docs/dev/documentation.md#the-landing-page)
- The [schellingboard.org](https://schellingboard.org) landing page now points visitors at
  [docs.schellingboard.org](https://docs.schellingboard.org): a sticky top bar on both pages, a
  documentation call to action in the hero, and a section linking each guide directly. The two
  pages' duplicated CSS moved into a shared `www/style.css`
- Documentation is built with [docmd](https://docmd.io) from `docs/public/`, which holds a single
  copy — the next release's documentation — with no per-version snapshots in the working tree.
  Published versions are reconstructed from release tags at build time, so releasing documentation
  is tagging the repository, and a published version can be corrected without a release by pushing a
  `docs-<version>` branch. Developer documentation (ADRs, design notes) moved to `docs/dev/` and
  stays out of the published site. See
  [CONTRIBUTING.md § Documentation](CONTRIBUTING.md#documentation)

### Security

- **Login attempts are now rate limited**: repeated wrong passwords (site password, admin password,
  or an attendee's name password) temporarily block further attempts, so passwords can no longer be
  guessed by brute force. An attendee locked out this way can still sign in with an emailed one-time
  code, and the message they see says so
- **Emailed codes and reset links are harder to knock out**: entering wrong codes against an
  attendee's name used to use up the code or reset link that attendee had just been emailed after
  only ten tries, locking them out of their own name. Reset links can no longer be used up this way
  at all; a login code now takes ten times as many wrong tries, is unaffected by a mistyped
  password, and an attendee whose code was used up is told so and can request a new one a minute
  later
- Framing the site in other pages is now blocked (clickjacking protection), along with other
  standard browser hardening headers

## [3.1.0] - 2026-07-24

### Added

- **Protect your name**: attendees can secure the name they act as with a password, so on a shared
  device others can't pick it and act as them. A protected name shows a small lock in the name
  selector; choosing it asks for the password, or for a one-time code emailed to the attendee (each
  code works only once). To turn protection on, the attendee sets their first password from a link
  emailed to them — proving the address is really theirs, which is what stops anyone else from
  claiming the name. Forgot the password? The same emailed link resets it, from either the name
  selector's "Forgot your password?" or Settings. The password is changed, or protection turned off,
  from Settings using the current password — no email needed to start, and a heads-up email is sent
  afterwards so an unexpected change doesn't go unnoticed. Requires SMTP
- **Email notifications**: attendees are emailed when a session they've RSVP'd to changes time or
  location, hosts are emailed when a session they're hosting changes time or location, and guests
  are emailed when they're added as a co-host of a session. Each notification can be turned on or
  off individually from the new settings page (requires SMTP and `SITE_URL` to be configured)
- **Profile and settings in the header**: once attendees pick their name, the name chip in the
  header opens a menu with quick links to their own profile, profile editing, and a new Settings
  page
- **Richer attendee profiles**: attendees can now share where they're based, the languages they
  speak, contact details (email, phone, WhatsApp, Signal, Telegram, Discord, website, or anything
  else), and conversation starters — answers to prompts like "Ask me about", "Looking for", and
  "Offering", with a button that suggests more playful prompts to pick from
- **Smarter attendee search**: searching the attendees page now looks through whole profiles (name,
  languages, location, bio, and prompt answers) and shows the best matches first — searching
  "Italian" finds Italian speakers before someone who merely mentions Italian food

### Changed

- **Kiosk mode stays on while browsing**: opening a schedule with `?kiosk=1` used to only stay in
  kiosk mode on that exact page — clicking any link (e.g. to Proposals) dropped back to the normal
  view. It now stays on across the whole site until turned off with `?kiosk=0`
- **RSVPs are private to each attendee**: a profile no longer lists the sessions that person is
  going to — you can still see who's coming on each session's own details, but their RSVPs are no
  longer gathered together on their profile, and only they can pull up their own full list. When
  scheduling, a host who is already busy at the chosen time still triggers a clash warning, but it
  now just says they're busy at that time rather than naming the session they're attending
- **Settings separated from the public profile**: email notification preferences moved from the
  profile edit page to the dedicated Settings page, so private preferences are clearly apart from
  what other attendees can see
- **Your name is always visible**: the attendee you're acting as now shows as a chip in the header
  on every page — proposals, voting, and schedule — so it's always clear who "you" are, and you can
  switch attendee from there (handy for a shared device)
- **Attendee list shows location, not bio**: rows on the attendees page now show each person's
  pronouns and where they're based instead of a preview of their bio
- **Smoother schedule scrolling**: the grid view now has a single scroll area instead of nested
  scrollbars, and wide schedules can be dragged sideways with the mouse. The view controls (Grid,
  Text, RSVP'd) sit on one bar alongside an "Event details" popup and a "Proposals" link; the bar
  scrolls away with the schedule while the room headers stay pinned. The redundant schedule title is
  gone, since the header already shows the current event

### Fixed

- **Host RSVPs cleared on edit**: adding an attendee as a session host now removes their RSVP to
  that session, including when an organizer edits the session from the admin panel
- **Hosts can no longer RSVP to their own session**: this was already prevented everywhere in the
  interface, but a direct request could still add the RSVP
- **Alphabetical sorting ignores case**: attendee, session, and proposal lists now sort names and
  titles case-insensitively, so e.g. "bob" no longer sorts after "Zoe"
- **"Back to attendees" keeps your place**: returning from an attendee's profile now goes back to
  the same page, search, and filter you were viewing, instead of resetting to the top of the list
- **Session and proposal editing is now enforced everywhere, not just hidden in the interface**:
  only a session or proposal's hosts (or, for an unclaimed proposal, anyone) can create, edit, or
  delete it — previously the interface hid those actions from everyone else, but a direct request
  could still make the change. Creating or editing as a protected name now always requires that
  name's password or emailed code, matching the rule already documented

### Security

- **Logging out now clears your selected name too**: previously it only ended the site login, so on
  a shared device the next person past the password screen was still acting as whoever came before —
  including a still-verified protected name, selectable without a password. "Log out" in the
  name-chip menu is now the only way to end a session or switch names (the separate header logout
  button and the "Switch name" menu entry are gone); logging out then picking a new name is how you
  switch, and on a password-protected site that now means re-entering the password — a deliberate
  speed bump against casually acting as someone else on a shared device

### Internal

- **Dev fake clock**: with `SB_ENABLE_DEV_TOOLS=1`, a `?dev=1` toolbar lets you time-travel the app
  (real time / +1h / +1d / +7d / pick a date) so an event can be walked through its proposal →
  voting → scheduling phases without editing dates in the database. The override is a request-scoped
  cookie honoured only when the env var is set, so it is inert in production; the phase helpers now
  take an explicit `now` instead of reading `Date.now()`. See
  [ADR 0004](docs/dev/adr/0004-dev-fake-clock.md)
- **Single guest-identity cookie**: the plain `user` name-selection cookie and the signed
  `user-auth` proof cookie are merged into one httpOnly `guest` cookie carrying the selected name
  plus a level (`open` for a mere selection, `verified` for a password/code-checked session). This
  removes the forgeable plaintext `user` cookie that server code could accidentally trust, and
  routes every read through the `acting-guest` helpers. Only the `verified` level is signed, so a
  passwordless site with no protected guests still needs no `AUTH_SECRET`. All behaviour is
  unchanged; the split cookies were never in a release
- **More seed locations**: dev seed data now includes 5 additional locations (reading room,
  boardroom, auditorium, courtyard, rooftop terrace) with photos, for a more realistic local dev
  environment
- **Richer seed profiles**: dev/test seed guests now come with realistic based-in, languages,
  contact details, and conversation-starter data, with a few guests still left blank to keep the
  "empty profile" case covered
- **Configurable mailpit ports**: mailpit's host ports can now be overridden with
  `MAILPIT_SMTP_PORT`/`MAILPIT_UI_PORT`, so multiple project instances (e.g. separate clones or
  workspaces) can run on one machine without port clashes. New `make mailpit` target starts it,
  reading these from `.env.dev.local`; CONTRIBUTING.md documents the recommended per-clone setup
- **Email tests are opt-in locally**: tests that need mailpit are skipped (and reported as skipped)
  unless the mail variables are set in `.env.test.local`, so a fresh checkout passes without Docker.
  CI sets the variables explicitly and the tests fail there if they go missing, so they can never be
  silently skipped in CI. `make precommit` now includes the e2e tests
- **Consistent verified-session checks**: three pages (profile edit, public profile, attendee
  directory) checked who's "logged in" by reading the plain name-selection cookie instead of the
  verified session, so a protected name without a verified session could still see edit controls
  meant only for a proven session. They now go through the same verified-session check used
  elsewhere
- **Seed data exercises account protection**: 10 dev/test seed guests now have account protection
  enabled with a shared demo password (`seed-password`), so the lock icon and protected-name flows
  have real data to show off locally

## [3.0.0] - 2026-07-13

> **Breaking change**: the database backend has switched from Airtable to SQLite. There is no
> automated migration path — data must be re-entered manually or migrated via a custom script.

### Added

- **SQLite replaces Airtable**: the database backend is now SQLite (via Drizzle ORM); no Airtable
  account is needed. `DATABASE_URL` defaults to `./data.db` and migrations run automatically on
  startup
- **Full admin web UI**: create, edit, and delete events, locations, guests, users, sessions, and
  proposals at `/admin`, with search, pagination, and bulk actions throughout
- **Dedicated admin password**: `/admin` requires its own `ADMIN_PASSWORD`, separate from the
  site-wide password, so admin access can be granted independently
- **Kiosk mode** (`?kiosk=1`): an unattended schedule view for screens at the venue — auto-scrolls
  back to the current time (marked with a red line), refreshes itself so it never goes stale, and
  keeps the display awake, while staying fully interactive for RSVPs
- **Markdown support**: profile bios and session/proposal/event/site descriptions can now use
  markdown formatting
- **Editable user profiles**: attendees can add an avatar and pronouns to their profile, with inline
  validation on the form
- **Configurable break time and schedule increment**: the break time between sessions and the
  schedule's time grid (15/30/45/60 min) are now configurable per event
- Admins can send an email directly to a user from the admin panel (requires SMTP configuration)
- The schedule folds past days by default, keeping the view focused on what's coming up
- **Per-event timezone**: each event stores its own timezone, selectable from a dropdown; hardcoded
  offsets are gone
- **Configurable maximum session duration**: set per event; duration buttons in forms are generated
  dynamically (30-minute increments up to the configured limit)
- **Location images**: images can be attached to locations via the admin UI
- **Dynamic navigation from database**: nav items are generated from events stored in the database,
  with an optional icon per event
- **Configurable site settings**: the site title, description, and an optional venue map are stored
  in the database and editable at `/admin/settings`; the map modal appears only when a map has been
  uploaded
- **Production Docker Compose setup**: `compose.yml`, `Dockerfile`, and `.env.example` for running
  the app in production
- **MIT License**: the project is now explicitly MIT-licensed
- Sticky schedule header for a cleaner mobile view
- **Optional hard RSVP capacity limit**: admins can enable a per-event setting that closes RSVPs
  once a session's capacity is reached, instead of only using capacity as a soft suggestion
- **HTTP API for scripting**: sessions, votes, and RSVPs can be created, updated, or removed over
  plain HTTP (`/api/*`), and an admin-authenticated API (`/api/admin/*`) supports seeding events,
  days, locations, guests, users, proposals, sessions, and RSVPs from external scripts

### Changed

- **Project renamed to SchellingBoard**: playful nod to Schelling points (coordination without
  communication), ironically applied to a tool that enables explicit coordination
- Upgraded to Next.js 16, React 19, Tailwind CSS v4, and headlessui v2
- Times now display in 24-hour format
- Session details now open in a modal directly from the schedule, with real, shareable links, and
  open instantly instead of waiting on the server
- The nav bar now shows the event icon and name even when there is only one event, so it's easy to
  jump back to the event's main page (e.g. from the attendees list)

### Fixed

- Session overlap validation incorrectly allowing boundary-coincident sessions
- `SelectHosts` Combobox switching between controlled and uncontrolled when no host is selected
- Several Next.js 15/16 compatibility issues (params and searchParams are now async)
- React 19 compatibility: `useFormState` replaced with `useActionState`
- Empty location `imageUrl` causing a render error
- RSVPing twice on the same session no longer creates duplicate entries or inflates the attendee
  count
- Voting twice in quick succession no longer creates duplicate votes
- Vote and RSVP counts could show outdated numbers due to caching; responses are no longer cached
- Header no longer overlays page content when only one event exists
- Various mobile layout issues fixed (footer, overscroll, sticky headers, stretching grid cells)
- Login sessions last longer before requiring re-authentication
- Proposal form no longer shows a stray error message after a successful submit
- Event URLs are now guaranteed unique and no longer misresolve for events with similar names
- "Attendees" nav link is now reachable from the mobile menu instead of being squeezed out of the
  header
- Session details now show max capacity (previously only visible on hover from the schedule
  overview)
- Session description field couldn't be resized, making it hard to edit longer text
- The schedule now shows only the locations assigned to that event, instead of every location across
  all events
- Guests who are not part of an event can no longer add or edit sessions, create or edit proposals,
  or vote in it (previously only RSVPs were blocked)

### Security

- **HMAC-signed auth cookie**: the static cookie value was replayable by any client, bypassing
  `SITE_PASSWORD`. The value is now HMAC-SHA256-signed with `AUTH_SECRET` and freshness-checked on
  every request. `AUTH_SECRET` is required whenever `SITE_PASSWORD` is set.

### Internal

- Unit tests with Vitest (coverage floor enforced in CI)
- Integration tests for API routes
- E2E tests on Firefox added to CI alongside Chromium
- E2E suite now also runs against a production build, not just dev mode
- ESLint now covers all files (previously only `app/`, `db/`, `utils/`)
- CONTRIBUTING.md added with architecture overview and development workflow
- Dependabot update grouping with cooldown to reduce PR noise

## [2.0.0] - 2025-08-29

The version number 2.0.0 is a retroactive label assigned here purely as a reference point — it was
never designated as such. It is chosen to signal the significant deviation from the upstream
baseline accumulated since the fork was created.

This version corresponds to commit
[9aa2a273](https://github.com/schellingboard/schellingboard/commit/9aa2a273). It was never properly
released since it was deployed directly from the Git repository.

### Added

- **Session proposals**: Attendees can submit session ideas (title, description, duration, hosts)
  before scheduling begins
- **Voting on proposals**: Three-option voting (interested / maybe / skip) with vote counts
  displayed in a sortable table during and after the voting phase
- **Event phases**: Configurable proposal, voting, and scheduling phases that control which features
  are active at any given time
- **Site-wide password authentication**: Optional single-password gate to restrict access to the
  entire app
- **RSVP clash detection**: Users are warned when RSVPing to a session that overlaps with another
  they are already attending or hosting
- **Blocker sessions**: Organizers can place fixed, non-attendable blocks on the schedule (e.g.
  meals) that reserve time slots
- **Closed sessions**: Sessions can be marked as closed (no latecomers)
- **Session attendee list**: Session details show the full list of people who RSVPd
- **Break enforcement**: Sessions display 5 minutes shorter (10 for sessions > 60 min) to reserve
  break time; stored duration is unchanged
- **Proposal-to-session linking**: Sessions created from a proposal retain the link, navigable in
  both directions
- **Schedule-from-proposal button**: Proposals can be directly scheduled from the proposals view,
  pre-filling the session form
- **Session details modal**: Clicking a session opens a modal with full details plus dedicated RSVP
  and Edit buttons
- **Host icon on session blocks**: Session blocks show a distinct icon when the current user is the
  host (vs. just attending)
- **Session location badge**: Location shown as a badge directly on schedule session blocks
- **Proposal table sorting**: Sort by vote count, creation time, duration, and more — on both
  desktop and mobile
- **Quick voting**: Streamlined voting directly from the proposals list without opening each
  proposal individually
- **Footer with build info**: Configurable footer displaying the commit hash and other deployment
  metadata

### Changed

- Session blocks: clicking anywhere opens session details; clicking the RSVP count in the corner
  RSVPs/un-RSVPs
- Session form pre-fills the current user as host when creating a new session
- Improved mobile layout throughout (reduced padding, better button sizing, no fixed footer on
  landscape phones)
- User selector closes automatically after a selection when only a single user can be chosen

### Fixed

- RSVP toggle bug: clicking RSVP was adding a duplicate entry instead of toggling
- Un-RSVP not decrementing the displayed RSVP count
- RSVPing broken on mobile (tapping a session block was opening the user-select modal instead)
- Session creation crashing when the current user had an RSVP in a different event
- Session clash validation incorrectly including sessions from the next calendar day
- Session clash validation incorrectly flagging sessions from different events
- Schedule grid breaking when 13 or more locations were shown (Tailwind CSS `grid-cols` limitation)
- Tooltips rendering behind other elements instead of on top
- Updating a nonexistent session returning 500 instead of 404
- Deleting a session not removing all associated RSVPs
- Remove-guest button in the host selector causing a browser console error
- Modals not dismissible with the Esc key

### Internal

- Airtable schema migrations: a migration system for evolving the Airtable schema over time
- E2E tests: Playwright-based end-to-end tests covering core user flows
- GitHub Actions CI: automated PR checks (lint, build)
- Dependabot: automated dependency update PRs

## [1.0.0] - 2025-04-07

The version number 1.0.0 is a retroactive label assigned here purely as a reference point to mark
the upstream baseline — it was never designated as such. This is the upstream codebase at the point
the fork was created, taken from commit
[babcd627](https://github.com/rachelweinberg12/scheduling-app/commit/babcd6275a853f1911cd48bbdaf4f2b1725c3d47)
of [rachelweinberg12/scheduling-app](https://github.com/rachelweinberg12/scheduling-app)
([full log](https://github.com/rachelweinberg12/scheduling-app/commits/babcd6275a853f1911cd48bbdaf4f2b1725c3d47/)).
It was never properly released since it was deployed directly from the Git repository.

[Unreleased]: https://github.com/schellingboard/schellingboard/compare/v5.5.1...HEAD
[5.5.1]: https://github.com/schellingboard/schellingboard/compare/v5.5.0...v5.5.1
[5.5.0]: https://github.com/schellingboard/schellingboard/compare/v5.4.0...v5.5.0
[5.4.0]: https://github.com/schellingboard/schellingboard/compare/v5.3.0...v5.4.0
[5.3.0]: https://github.com/schellingboard/schellingboard/compare/v5.2.0...v5.3.0
[5.2.0]: https://github.com/schellingboard/schellingboard/compare/v5.1.0...v5.2.0
[5.1.0]: https://github.com/schellingboard/schellingboard/compare/v5.0.0...v5.1.0
[5.0.0]: https://github.com/schellingboard/schellingboard/compare/v4.0.0...v5.0.0
[4.0.0]: https://github.com/schellingboard/schellingboard/compare/v3.8.1...v4.0.0
[3.8.1]: https://github.com/schellingboard/schellingboard/compare/v3.8.0...v3.8.1
[3.8.0]: https://github.com/schellingboard/schellingboard/compare/v3.7.0...v3.8.0
[3.7.0]: https://github.com/schellingboard/schellingboard/compare/v3.6.0...v3.7.0
[3.6.0]: https://github.com/schellingboard/schellingboard/compare/v3.5.0...v3.6.0
[3.5.0]: https://github.com/schellingboard/schellingboard/compare/v3.4.2...v3.5.0
[3.4.2]: https://github.com/schellingboard/schellingboard/compare/v3.4.1...v3.4.2
[3.4.1]: https://github.com/schellingboard/schellingboard/compare/v3.4.0...v3.4.1
[3.4.0]: https://github.com/schellingboard/schellingboard/compare/v3.3.1...v3.4.0
[3.3.1]: https://github.com/schellingboard/schellingboard/compare/v3.3.0...v3.3.1
[3.3.0]: https://github.com/schellingboard/schellingboard/compare/v3.2.0...v3.3.0
[3.2.0]: https://github.com/schellingboard/schellingboard/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/schellingboard/schellingboard/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/schellingboard/schellingboard/compare/9aa2a273...v3.0.0
[2.0.0]:
  https://github.com/schellingboard/schellingboard/compare/babcd6275a853f1911cd48bbdaf4f2b1725c3d47...9aa2a273
[1.0.0]:
  https://github.com/rachelweinberg12/scheduling-app/commits/babcd6275a853f1911cd48bbdaf4f2b1725c3d47
