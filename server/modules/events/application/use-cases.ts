import type { EventDeps } from "../ports";
import { createDay, deleteDay, updateDay } from "./days";
import {
  createEvent,
  deleteEvent,
  eventDeletionPreview,
  rotateEventLink,
  updateEvent,
  updateEventPhases,
} from "./events";
import { createMoments, deleteMoment, updateMoment } from "./moments";
import { getEvent, getEventAsAdmin, listEvents } from "./queries";

export function createEventUseCases(deps: EventDeps) {
  return {
    listEvents: listEvents(deps),
    getEvent: getEvent(deps),
    getEventAsAdmin: getEventAsAdmin(deps),
    createEvent: createEvent(deps),
    updateEvent: updateEvent(deps),
    updateEventPhases: updateEventPhases(deps),
    deleteEvent: deleteEvent(deps),
    eventDeletionPreview: eventDeletionPreview(deps),
    rotateEventLink: rotateEventLink(deps),
    createDay: createDay(deps),
    updateDay: updateDay(deps),
    deleteDay: deleteDay(deps),
    createMoments: createMoments(deps),
    updateMoment: updateMoment(deps),
    deleteMoment: deleteMoment(deps),
  };
}

export type EventUseCases = ReturnType<typeof createEventUseCases>;
