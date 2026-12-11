import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

/** Source text is English; the dates live in the domain's `releaseNotes`. */
export const releaseHighlights: Record<string, MessageDescriptor[]> = {
  Unreleased: [
    msg`**Sign in with your SSO proxy**: people are signed in by their email, with no name picker, and site admins turn it on in the admin settings.`,
    msg`**Breaks before or after sessions**: organizers choose whether sessions start once the break is over or start on time and end early.`,
  ],
  "5.4.0": [
    msg`**Try the public demo**: explore SchellingBoard with sample events at demo.schellingboard.org; the data resets daily.`,
    msg`**Choose your name when you need it**: proposing, voting and joining as co-host now open the name picker instead of asking you to select a user first.`,
    msg`**Choose your name on a phone**: the name list fills the screen, keeping matching names above the keyboard.`,
  ],
  "5.3.0": [
    msg`**SchellingBoard in German, Spanish and Portuguese**: choose Deutsch, Español or Português in Settings or the footer, and the app, emails and notifications follow, on every device you use.`,
    msg`**Shared moments**: organizers mark lunch or a keynote as a striped band across every room, so hosts see when most people are away, and can still book there.`,
    msg`**A side panel for details**: sessions, proposals, 1-on-1s and profiles open beside the page, which keeps its search, filters and scroll position.`,
  ],
};
