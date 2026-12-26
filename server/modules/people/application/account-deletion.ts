import { changes } from "@schellingboard/domain/change";

import type { Actor } from "@/server/kernel/actor";
import { byGuest } from "@/server/kernel/change-context";
import { credentialsChanged } from "@/server/kernel/credential-changes";
import { forbidden, ok, type Result } from "@/server/kernel/result";
import { recordingSessionCascade } from "@/server/kernel/session-cascade";
import { withStoredFile } from "@/server/kernel/stored-files";
import type { Tx } from "@/server/kernel/unit-of-work";
import { recordingVoteLoss } from "@/server/kernel/vote-cascade";

import type { PeopleDeps } from "../ports";
import { isLastSiteAdmin, lastSiteAdmin, removeGuest } from "./admin-guests";

export interface AccountItem {
  title: string;
  eventName: string;
}

export interface AccountDeletionPreview {
  sessions: AccountItem[];
  proposals: AccountItem[];
  leftSessions: AccountItem[];
  leftProposals: AccountItem[];
  comments: number;
  meetings: number;
}

// A name anyone could have picked is no proof that the person asking owns it.
async function ownAccount(actor: Actor, tx: Tx): Promise<Result<string>> {
  if (!actor.guest) return forbidden("guest.unselected", "No user is selected");
  const id = actor.guest.id;
  const creds = await tx.guests.getAuthCredentials(id);
  if (!creds) return forbidden("guest.unselected", "No user is selected");
  if (!creds.authProtected)
    return forbidden("account.unverified", "Add an email or a password first");
  if (actor.guest.level !== "verified")
    return forbidden("guest.protected", "Log in first");
  if (await isLastSiteAdmin(tx.guests, id)) return lastSiteAdmin();
  return ok(id);
}

async function hosted(tx: Tx, id: string) {
  const sessions = await tx.sessions.listHostedByGuest(id);
  const proposals = await tx.sessionProposals.listByHost(id);
  const alone = (item: { hosts: unknown[] }) => item.hosts.length === 1;
  return {
    sessions: sessions.filter(alone),
    proposals: proposals.filter(alone),
    leftSessions: sessions.filter((s) => !alone(s)),
    leftProposals: proposals.filter((p) => !alone(p)),
  };
}

export const accountDeletionPreview =
  ({ uow }: PeopleDeps) =>
  (actor: Actor): Promise<Result<AccountDeletionPreview>> =>
    uow.run(async (tx) => {
      const own = await ownAccount(actor, tx);
      if (!own.ok) return own;
      const names = new Map<string, string>();
      const items = async (list: { title: string; eventId: string }[]) => {
        const out: AccountItem[] = [];
        for (const { title, eventId } of list) {
          if (!names.has(eventId))
            names.set(eventId, (await tx.events.findById(eventId))?.name ?? "");
          out.push({ title, eventName: names.get(eventId) ?? "" });
        }
        return out;
      };
      const mine = await hosted(tx, own.value);
      return ok({
        sessions: await items(mine.sessions),
        proposals: await items(mine.proposals),
        leftSessions: await items(mine.leftSessions),
        leftProposals: await items(mine.leftProposals),
        comments: (await tx.comments.listByAuthor(own.value)).length,
        meetings: (await tx.meetings.listByGuest(own.value)).length,
      });
    });

export const deleteMyAccount =
  ({ uow, avatars }: PeopleDeps) =>
  async (actor: Actor, now: Date): Promise<Result<void>> => {
    const result = await withStoredFile(avatars, null, (replaces) =>
      uow.run(async (tx) => {
        const own = await ownAccount(actor, tx);
        if (!own.ok) return own;
        const id = own.value;
        const guest = await tx.guests.findById(id);
        const by = byGuest(id, now);
        // Before the subjects go: a comment whose subject is gone is not listed.
        for (const comment of await tx.comments.listByAuthor(id))
          await tx.comments.delete(comment.id);
        const mine = await hosted(tx, id);
        await recordingSessionCascade(
          tx,
          mine.sessions,
          async () => {
            for (const s of mine.sessions) await tx.sessions.delete(s.id);
          },
          by,
          { tellAttendees: true }
        );
        for (const proposal of mine.proposals) {
          await recordingVoteLoss(
            tx,
            proposal,
            () => tx.sessionProposals.delete(proposal.id),
            by
          );
          tx.record(changes.proposalDeleted(proposal, by));
        }
        await removeGuest(tx, id, by);
        replaces(guest?.avatarUrl ?? null);
        return ok(undefined);
      })
    );
    if (result.ok && actor.guest) credentialsChanged(actor.guest.id);
    return result;
  };
