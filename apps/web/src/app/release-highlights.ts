import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

/** Source text is English; the dates live in the domain's `releaseNotes`. */
export const releaseHighlights: Record<string, MessageDescriptor[]> = {
  "5.5.1": [
    msg`**Roomier events page on phones**: the list of events and the footer have more space, and event dates stay on one line.`,
    msg`**Cleaner schedule in Chrome**: no empty bar down the right edge, and the scrollbar no longer covers the schedule's "Live" status.`,
  ],
  "5.5.0": [
    msg`**Sign in with your SSO proxy**: people are signed in by their email, with no name picker, and site admins turn it on in the admin settings.`,
    msg`**Breaks before or after sessions**: organizers choose whether sessions start once the break is over or start on time and end early.`,
    msg`**Password links**: admins send or copy a link that sets a user's password, also without email and for new site admins.`,
    msg`**Schedule slot height**: short schedules expand automatically, or choose Small, Medium or Large in Settings.`,
  ],
  "5.4.0": [
    msg`**Try the public demo**: explore SchellingBoard with sample events at demo.schellingboard.org; the data resets daily.`,
    msg`**Choose your name when you need it**: proposing, voting and joining as co-host now open the name picker instead of asking you to select a user first.`,
    msg`**Choose your name on a phone**: the name list fills the screen, keeping matching names above the keyboard.`,
  ],
};
