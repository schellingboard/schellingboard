import {
  createGuestSchema,
  updateGuestSchema,
} from "@schellingboard/contracts/guest";
import { changes } from "@schellingboard/domain/change";
import type { CompleteGuest } from "@schellingboard/domain/guest";
import type { z } from "zod";

import type { Actor } from "@/server/kernel/actor";
import { byAdmin } from "@/server/kernel/change-context";
import { credentialsChanged } from "@/server/kernel/credential-changes";
import { refuseRemovingHosts } from "@/server/kernel/host-members";
import { makePerson } from "@/server/kernel/make-person";
import { recordingProposalCascade } from "@/server/kernel/proposal-cascade";
import {
  conflict,
  type Failure,
  forbidden,
  invalidFields,
  notFound,
  ok,
  type Result,
  unavailable,
  versionConflict,
} from "@/server/kernel/result";
import { recordingSessionCascade } from "@/server/kernel/session-cascade";
import { recordingShownGuests } from "@/server/kernel/shown-guests";
import { withStoredFile } from "@/server/kernel/stored-files";

import type { PeopleDeps } from "../ports";
import { retireTokens } from "./auth-tokens";

export interface AdminGuest {
  id: string;
  name: string;
  email: string | null;
  username: string | null;
  authProtected: boolean;
  siteAdmin: boolean;
  hasPassword: boolean;
  eventIds: string[];
  version: number;
}

export interface GuestInput {
  name: string;
  email?: string | null;
  username?: string | null;
  eventIds?: string[];
}

export const adminRequired = () => forbidden("admin.required", "Unauthorized");
const lastSiteAdmin = () =>
  conflict(
    "siteAdmin.last",
    "This is the last site admin — make someone else one first"
  );
const isLastSiteAdmin = async (
  guests: PeopleDeps["repos"]["guests"],
  id: string
) => {
  const admins = await guests.listSiteAdminIds();
  return admins.length === 1 && admins[0] === id;
};
const guestNotFound = () => notFound("guest.notFound", "User not found");
export const eventNotFound = () =>
  notFound("event.notFound", "Event not found");

const EMAIL_TAKEN = "A user with this email already exists";
const emailTaken = (): Failure => ({
  ok: false,
  error: {
    kind: "conflict",
    code: "guest.emailTaken",
    detail: EMAIL_TAKEN,
    errors: [{ path: "email", message: EMAIL_TAKEN }],
  },
});

function parseGuest<T extends GuestInput>(
  schema: z.ZodType<T>,
  input: unknown
): Result<T> {
  const parsed = schema.safeParse(input);
  if (parsed.success) return ok(parsed.data);
  return invalidFields(
    "guest.invalid",
    parsed.error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }))
  );
}

export const noEmail = (): Failure =>
  conflict("guest.noEmail", "This guest has no email address");
const usernameTaken = (): Failure =>
  conflict("username.taken", "That username is taken");

function toAdminGuest(
  guest: CompleteGuest,
  eventIds: string[],
  siteAdmin: boolean,
  hasPassword: boolean,
  username: string | null
): AdminGuest {
  return {
    id: guest.id,
    name: guest.name,
    email: guest.info.email,
    username,
    authProtected: guest.authProtected ?? false,
    siteAdmin,
    hasPassword,
    eventIds,
    version: guest.version,
  };
}

async function withEvents(
  guests: PeopleDeps["repos"]["guests"],
  guest: CompleteGuest
): Promise<AdminGuest> {
  const events = await guests.listEventsByGuests([guest.id]);
  return toAdminGuest(
    guest,
    (events.get(guest.id) ?? []).map((e) => e.id),
    await guests.getSiteAdmin(guest.id),
    !!(await guests.getAuthCredentials(guest.id))?.passwordHash,
    await guests.getUsername(guest.id)
  );
}

export const listGuests =
  ({ repos }: PeopleDeps) =>
  async (actor: Actor): Promise<Result<AdminGuest[]>> => {
    if (!actor.admin) return adminRequired();
    const guests = await repos.guests.listFull();
    const events = await repos.guests.listEventsByGuests(
      guests.map((g) => g.id)
    );
    const admins = new Set(await repos.guests.listSiteAdminIds());
    const withPassword = new Set(await repos.guests.listPasswordIds());
    const usernames = await repos.guests.listUsernames();
    return ok(
      guests.map((g) =>
        toAdminGuest(
          g,
          (events.get(g.id) ?? []).map((e) => e.id),
          admins.has(g.id),
          withPassword.has(g.id),
          usernames.get(g.id) ?? null
        )
      )
    );
  };

export const createGuest =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: unknown,
    now: Date
  ): Promise<Result<AdminGuest>> => {
    if (!actor.admin) return adminRequired();
    const parsed = parseGuest(createGuestSchema, input);
    if (!parsed.ok) return parsed;
    const { name, email, username = null } = parsed.value;
    const eventIds = [...new Set(parsed.value.eventIds ?? [])];
    return uow.run(async (tx) => {
      for (const eventId of eventIds)
        if (!(await tx.events.findById(eventId))) return eventNotFound();
      const { guest, created } = await makePerson(
        tx,
        { name, email, eventIds },
        byAdmin(actor, now)
      );
      if (!created) return emailTaken();
      if (
        username !== null &&
        (await tx.guests.setUsername(guest.id, username)) === "taken"
      )
        return usernameTaken();
      const stored = (await tx.guests.findById(guest.id)) ?? guest;
      return ok(toAdminGuest(stored, eventIds, false, false, username));
    });
  };

// For seeding scripts: re-running one must not fail on guests it already made.
export const ensureGuest =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: GuestInput & { eventSlug?: string },
    now: Date
  ): Promise<Result<{ id: string; created: boolean }>> => {
    if (!actor.admin) return adminRequired();
    const parsed = parseGuest(createGuestSchema, input);
    if (!parsed.ok) return parsed;
    const { name, email } = parsed.value;
    if (email === null)
      return invalidFields("guest.invalid", [
        { path: "email", message: "Email is required" },
      ]);

    return uow.run(async (tx) => {
      let eventId: string | undefined;
      if (input.eventSlug) {
        const event = await tx.events.findBySlug(input.eventSlug);
        if (!event) return eventNotFound();
        eventId = event.id;
      }
      const { guest, created } = await tx.guests.findOrCreateByEmail({
        name,
        info: { email },
      });
      if (eventId)
        await recordingShownGuests(
          tx,
          [eventId],
          () => tx.guests.assignToEvent(eventId, [guest.id]),
          byAdmin(actor, now)
        );
      return ok({ id: guest.id, created });
    });
  };

export const updateGuest =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: unknown,
    now: Date
  ): Promise<Result<AdminGuest>> => {
    if (!actor.admin) return adminRequired();
    const parsed = parseGuest(updateGuestSchema, input);
    if (!parsed.ok) return parsed;
    const { id, name, email, username, expectedVersion } = parsed.value;
    const wanted = parsed.value.eventIds && [...new Set(parsed.value.eventIds)];

    return uow.run(async (tx) => {
      const current = await tx.guests.findById(id);
      if (!current) return guestNotFound();
      if (current.version !== expectedVersion)
        return versionConflict(
          "guest",
          await withEvents(tx.guests, current),
          "Someone changed this guest while you edited it. Copy your edits somewhere safe: reloading the page discards them."
        );
      const existing = email ? await tx.guests.findByEmail(email) : undefined;
      if (existing && existing.id !== id) return emailTaken();
      for (const eventId of wanted ?? [])
        if (!(await tx.events.findById(eventId))) return eventNotFound();
      const memberOf = (await tx.guests.listEventsByGuests([id]))
        .get(id)
        ?.map((e) => e.id);
      for (const eventId of memberOf ?? []) {
        if (wanted && !wanted.includes(eventId)) {
          const hosting = await refuseRemovingHosts(tx, eventId, [id]);
          if (hosting) return hosting;
        }
      }
      const by = byAdmin(actor, now);
      let taken = false;
      const updated = await recordingShownGuests(
        tx,
        [...(await tx.guests.listShownEventIds(id)), ...(wanted ?? [])],
        async () =>
          recordingProposalCascade(
            tx,
            await tx.sessionProposals.listByHost(id),
            async () => {
              const row = await tx.guests.update(id, {
                name,
                info: { email },
                expectedVersion,
              });
              if (row && wanted) {
                for (const eventId of memberOf ?? [])
                  if (!wanted.includes(eventId))
                    await tx.guests.removeFromEvent(eventId, [id]);
                for (const eventId of wanted)
                  if (!memberOf?.includes(eventId))
                    await tx.guests.assignToEvent(eventId, [id]);
              }
              if (row && username !== undefined)
                taken = (await tx.guests.setUsername(id, username)) === "taken";
              return row && !taken ? await tx.guests.findById(id) : row;
            },
            by
          ),
        by
      );
      if (taken) return usernameTaken();
      if (!updated) return guestNotFound();
      return ok(await withEvents(tx.guests, updated));
    });
  };

export const deleteGuest =
  ({ uow, avatars }: PeopleDeps) =>
  async (
    actor: Actor,
    input: { id: string },
    now: Date
  ): Promise<Result<void>> => {
    if (!actor.admin) return adminRequired();
    const result = await withStoredFile(avatars, null, (replaces) =>
      uow.run(async (tx) => {
        const guest = await tx.guests.findById(input.id);
        if (!guest) return guestNotFound();
        if (await isLastSiteAdmin(tx.guests, input.id)) return lastSiteAdmin();
        const by = byAdmin(actor, now);
        const sessions = new Map(
          [
            ...(await tx.sessions.listHostedByGuest(input.id)),
            ...(await tx.sessions.listRsvpdByGuest(input.id)),
          ].map((s) => [s.id, s])
        );
        const meetings = await tx.meetings.listByGuest(input.id);
        const proposals = await tx.sessionProposals.listByHost(input.id);
        await recordingShownGuests(
          tx,
          await tx.guests.listShownEventIds(input.id),
          () =>
            recordingProposalCascade(
              tx,
              proposals,
              () =>
                recordingSessionCascade(
                  tx,
                  [...sessions.values()],
                  () => tx.guests.delete(input.id),
                  by
                ),
              by
            ),
          by
        );
        for (const meeting of meetings)
          tx.record(changes.meetingDeleted(meeting, by));
        replaces(guest.avatarUrl);
        return ok(undefined);
      })
    );
    if (result.ok) credentialsChanged(input.id);
    return result;
  };

/** Never the last admin: the site would have none left to sign in as. */
export const setSiteAdmin =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: { id: string; siteAdmin: boolean; resetPassword?: boolean },
    now: Date
  ): Promise<Result<AdminGuest>> => {
    if (!actor.admin) return adminRequired();
    const result = await uow.run(async (tx) => {
      if (!input.siteAdmin && (await isLastSiteAdmin(tx.guests, input.id)))
        return lastSiteAdmin();
      const done = await recordingShownGuests(
        tx,
        await tx.guests.listShownEventIds(input.id),
        async () => {
          const granting =
            input.siteAdmin &&
            input.resetPassword &&
            !(await tx.guests.getSiteAdmin(input.id));
          const found = await tx.guests.setSiteAdmin(input.id, input.siteAdmin);
          // In one step, so a password of unknown origin never administers.
          // Only while granting: a stale list must not lock out a sitting admin.
          if (found && granting) {
            await tx.guests.setAuthProtection(input.id, {
              authProtected: true,
              passwordHash: null,
            });
            await tx.loginSessions.deleteForGuest(input.id);
            await retireTokens(tx, input.id);
          }
          return found;
        },
        byAdmin(actor, now)
      );
      if (!done) return guestNotFound();
      const guest = await tx.guests.findById(input.id);
      return guest ? ok(await withEvents(tx.guests, guest)) : guestNotFound();
    });
    if (result.ok) credentialsChanged(input.id);
    return result;
  };

export const sendTestEmail =
  ({ repos, sendTestEmail: send }: PeopleDeps) =>
  async (actor: Actor, input: { id: string }): Promise<Result<void>> => {
    if (!actor.admin) return adminRequired();
    const guest = await repos.guests.findById(input.id);
    if (!guest) return guestNotFound();
    if (!guest.info.email) return noEmail();
    try {
      await send({
        name: guest.name,
        email: guest.info.email,
        locale: guest.info.locale,
      });
    } catch (err) {
      console.error("Failed to send test email:", err);
      const detail = err instanceof Error ? err.message : String(err);
      return unavailable("mail.failed", `Failed to send test email: ${detail}`);
    }
    return ok(undefined);
  };
