import { changes } from "@schellingboard/domain/change";
import {
  type EventLabel,
  isLabelColorName,
} from "@schellingboard/domain/event-label";

import type { Actor } from "@/server/kernel/actor";
import { byAdmin } from "@/server/kernel/change-context";
import {
  type Failure,
  invalid,
  invalidFields,
  notFound,
  ok,
  type Result,
} from "@/server/kernel/result";

import type { PeopleDeps } from "../ports";
import { adminRequired, eventNotFound } from "./admin-guests";

interface LabelInput {
  name: string;
  description: string;
  color: string;
}

const labelNotFound = () => notFound("label.notFound", "Label not found");

function refusal(code: string, path: string, message: string): Failure {
  return invalidFields(code, [{ path, message }]);
}

function parsed(
  input: LabelInput
): Failure | Pick<EventLabel, "name" | "description" | "color"> {
  const name = input.name.trim();
  if (!name) return refusal("label.nameRequired", "name", "Name is required");
  if (!isLabelColorName(input.color))
    return refusal("label.colorInvalid", "color", "Pick one of the colours");
  return { name, description: input.description.trim(), color: input.color };
}

export const listLabels =
  ({ repos }: PeopleDeps) =>
  async (
    actor: Actor,
    input: { eventId: string }
  ): Promise<Result<EventLabel[]>> => {
    if (!actor.admin) return adminRequired();
    if (!(await repos.events.findById(input.eventId))) return eventNotFound();
    return ok(await repos.eventLabels.listByEvent(input.eventId));
  };

export const createLabel =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: LabelInput & { eventId: string },
    now: Date
  ): Promise<Result<EventLabel>> => {
    if (!actor.admin) return adminRequired();
    const fields = parsed(input);
    if ("ok" in fields) return fields;
    return uow.run(async (tx) => {
      if (!(await tx.events.findById(input.eventId))) return eventNotFound();
      const created = await tx.eventLabels.create({
        eventId: input.eventId,
        ...fields,
      });
      tx.record(changes.labelChanged(created, byAdmin(actor, now)));
      return ok(created);
    });
  };

export const updateLabel =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: LabelInput & { id: string },
    now: Date
  ): Promise<Result<EventLabel>> => {
    if (!actor.admin) return adminRequired();
    const fields = parsed(input);
    if ("ok" in fields) return fields;
    return uow.run(async (tx) => {
      const updated = await tx.eventLabels.update(input.id, fields);
      if (!updated) return labelNotFound();
      tx.record(changes.labelChanged(updated, byAdmin(actor, now)));
      return ok(updated);
    });
  };

export const deleteLabel =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: { id: string },
    now: Date
  ): Promise<Result<EventLabel>> => {
    if (!actor.admin) return adminRequired();
    return uow.run(async (tx) => {
      const existing = await tx.eventLabels.findById(input.id);
      if (!existing) return labelNotFound();
      await tx.eventLabels.delete(input.id);
      tx.record(
        changes.labelDeleted(existing.id, existing.eventId, byAdmin(actor, now))
      );
      return ok(existing);
    });
  };

export const setGuestLabels =
  ({ uow }: PeopleDeps) =>
  async (
    actor: Actor,
    input: { eventId: string; guestId: string; labelIds: string[] },
    now: Date
  ): Promise<Result<EventLabel[]>> => {
    if (!actor.admin) return adminRequired();
    return uow.run(async (tx) => {
      if (!(await tx.events.findById(input.eventId))) return eventNotFound();
      const memberOf = (
        await tx.guests.listEventsByGuests([input.guestId])
      ).get(input.guestId);
      if (!memberOf?.some((e) => e.id === input.eventId))
        return invalid("guest.notInEvent", "The guest is not in this event");
      const before = await tx.eventLabels.listByEvent(input.eventId);
      const known = new Set(before.map((l) => l.id));
      const labelIds = [...new Set(input.labelIds)];
      if (labelIds.some((id) => !known.has(id))) return labelNotFound();
      await tx.eventLabels.setGuestLabels(
        input.eventId,
        input.guestId,
        labelIds
      );
      const after = await tx.eventLabels.listByEvent(input.eventId);
      for (const label of after) {
        const was = before.find((l) => l.id === label.id);
        if (
          was?.guestIds.includes(input.guestId) !==
          label.guestIds.includes(input.guestId)
        )
          tx.record(changes.labelChanged(label, byAdmin(actor, now)));
      }
      return ok(after);
    });
  };
