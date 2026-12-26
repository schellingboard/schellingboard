import { t } from "@lingui/core/macro";
import type { IdentityMode, ReadAccess } from "@schellingboard/domain/event";

export type Access = { readAccess: ReadAccess; identityMode: IdentityMode };

export const readAccessOptions = (): { value: ReadAccess; label: string }[] => [
  { value: "public", label: t`Public: anyone can see the schedule` },
  { value: "link", label: t`Link: only people with the event link` },
  {
    value: "participants",
    label: t`Participants: only signed-in members`,
  },
];

export const programText = (readAccess: ReadAccess) =>
  ({
    public: t`Anyone can see the schedule, sessions and proposals.`,
    link: t`Only people who opened the event link can see the schedule, sessions and proposals.`,
    participants: t`Only signed-in members can see the schedule, sessions and proposals.`,
  })[readAccess];

export function peopleText({ readAccess, identityMode }: Access) {
  if (readAccess === "public" && identityMode === "open")
    return t`Everyone can see the attendees and their profiles, because anyone can pick a name.`;
  if (readAccess === "link")
    return t`Only people who opened the event link can see the attendees and their profiles.`;
  return t`Only signed-in members can see the attendees and their profiles.`;
}

export const entryText = (identityMode: IdentityMode) =>
  identityMode === "open"
    ? t`People get in by picking a name.`
    : t`People get in with a personal join link, an emailed code or a password.`;

export function changeEffects(saved: Access, next: Access): string[] {
  const effects: string[] = [];
  if (next.readAccess !== saved.readAccess) {
    if (next.readAccess === "public")
      effects.push(t`Anyone will be able to see the schedule.`);
    else if (next.readAccess === "link")
      effects.push(
        saved.readAccess === "public"
          ? t`Everyone without the event link loses access.`
          : t`Anyone with the event link will be able to see the event.`
      );
    else
      effects.push(
        t`Everyone who is not a signed-in member loses access, event link holders included.`
      );
  }
  if (next.identityMode !== saved.identityMode)
    effects.push(
      next.identityMode === "open"
        ? t`Anyone will be able to act as any member by picking a name.`
        : t`Everyone will have to prove who they are.`
    );
  if (peopleText(next) !== peopleText(saved)) effects.push(peopleText(next));
  return effects;
}
