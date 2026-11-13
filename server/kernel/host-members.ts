import type { ChangeContext } from "@schellingboard/domain/change";

import { type Failure, invalid } from "./result";
import { recordingShownGuests } from "./shown-guests";
import type { Tx } from "./unit-of-work";

/**
 * A host is always a member of the event (ADR 0022). Hosts who are not yet
 * members are refused, naming them, unless `addToEvent` joins them.
 */
export async function requireHostsAreMembers(
  tx: Tx,
  eventId: string,
  hostIds: string[],
  addToEvent: boolean,
  by: ChangeContext
): Promise<Failure | null> {
  if (hostIds.length === 0) return null;
  const members = new Set(
    (await tx.guests.listByEvent(eventId)).map((g) => g.id)
  );
  const missing = [...new Set(hostIds)].filter((id) => !members.has(id));
  if (missing.length === 0) return null;
  if (addToEvent) {
    await recordingShownGuests(
      tx,
      [eventId],
      () => tx.guests.assignToEvent(eventId, missing),
      by,
      missing
    );
    return null;
  }
  const people = await tx.guests.listByIds(missing);
  const refusal = invalid(
    "host.notMember",
    `Not members of this event: ${people.map((g) => g.name).join(", ")}`
  );
  refusal.error.errors = people.map((g) => ({ path: g.id, message: g.name }));
  return refusal;
}

export async function refuseRemovingHosts(
  tx: Tx,
  eventId: string,
  guestIds: string[]
): Promise<Failure | null> {
  const hosting: string[] = [];
  for (const id of new Set(guestIds)) {
    const sessions = await tx.sessions.listHostedByGuest(id);
    const proposals = await tx.sessionProposals.listByHost(id);
    if (
      sessions.some((s) => s.eventId === eventId) ||
      proposals.some((p) => p.eventId === eventId)
    )
      hosting.push(id);
  }
  if (hosting.length === 0) return null;
  const people = await tx.guests.listByIds(hosting);
  const refusal = invalid(
    "host.stillHosts",
    `Still hosting in this event: ${people.map((g) => g.name).join(", ")}`
  );
  refusal.error.errors = people.map((g) => ({ path: g.id, message: g.name }));
  return refusal;
}
