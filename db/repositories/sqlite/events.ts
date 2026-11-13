import type { StoredEvent } from "@schellingboard/domain/event";
import { eq, getTableColumns, inArray, or, sql } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { nanoid } from "nanoid";

import { eventNameToSlug } from "@/utils/utils";

import * as schema from "../../schema";
import type { EventsRepository } from "../interfaces";

type EventRow = typeof schema.events.$inferInsert;

type DB = BetterSQLite3Database<typeof schema>;

// Qualified by hand: drizzle drops table names in a single-table select, which
// would compare days.event_id with days.id.
const eventColumns = {
  ...getTableColumns(schema.events),
  firstDayStart: sql<
    string | null
  >`(select min("days"."start") from "days" where "days"."event_id" = "events"."id")`,
  lastDayStart: sql<
    string | null
  >`(select max("days"."start") from "days" where "days"."event_id" = "events"."id")`,
};

type EventSelectRow = typeof schema.events.$inferSelect & {
  firstDayStart: string | null;
  lastDayStart: string | null;
};

function rowToEvent(row: EventSelectRow): StoredEvent {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    website: row.website,
    proposalHelp: row.proposalHelp,
    firstDayStart: row.firstDayStart ? new Date(row.firstDayStart) : undefined,
    lastDayStart: row.lastDayStart ? new Date(row.lastDayStart) : undefined,
    proposalPhaseStart: row.proposalPhaseStart
      ? new Date(row.proposalPhaseStart)
      : undefined,
    proposalPhaseEnd: row.proposalPhaseEnd
      ? new Date(row.proposalPhaseEnd)
      : undefined,
    votingPhaseStart: row.votingPhaseStart
      ? new Date(row.votingPhaseStart)
      : undefined,
    votingPhaseEnd: row.votingPhaseEnd
      ? new Date(row.votingPhaseEnd)
      : undefined,
    schedulingPhaseStart: row.schedulingPhaseStart
      ? new Date(row.schedulingPhaseStart)
      : undefined,
    schedulingPhaseEnd: row.schedulingPhaseEnd
      ? new Date(row.schedulingPhaseEnd)
      : undefined,
    maxSessionDuration: row.maxSessionDuration,
    breakMinutes: row.breakMinutes,
    breakPlacement: row.breakPlacement,
    slotIncrementMinutes: row.slotIncrementMinutes,
    timezone: row.timezone,
    rsvpCapacityHardLimit: row.rsvpCapacityHardLimit,
    icon: row.icon ?? undefined,
    proxyJoins: row.proxyJoins,
    identityMode: row.identityMode,
    readAccess: row.readAccess,
    linkToken: row.linkToken,
    kioskToken: row.kioskToken,
    meetingsEnabled: row.meetingsEnabled,
    maxOpenMeetingRequests: row.maxOpenMeetingRequests,
    version: row.version,
  };
}

export class SqliteEventsRepository implements EventsRepository {
  constructor(private readonly db: DB) {}

  async list(): Promise<StoredEvent[]> {
    return this.db
      .select(eventColumns)
      .from(schema.events)
      .all()
      .map(rowToEvent);
  }

  async findById(id: string): Promise<StoredEvent | undefined> {
    return this.findByIdSync(id);
  }

  private findByIdSync(id: string): StoredEvent | undefined {
    const row = this.db
      .select(eventColumns)
      .from(schema.events)
      .where(eq(schema.events.id, id))
      .get();
    return row ? rowToEvent(row) : undefined;
  }

  async findByName(name: string): Promise<StoredEvent | undefined> {
    const row = this.db
      .select(eventColumns)
      .from(schema.events)
      .where(eq(schema.events.name, name))
      .get();
    return row ? rowToEvent(row) : undefined;
  }

  async findBySlug(slug: string): Promise<StoredEvent | undefined> {
    const row = this.db
      .select(eventColumns)
      .from(schema.events)
      .where(eq(schema.events.slug, slug))
      .get();
    return row ? rowToEvent(row) : undefined;
  }

  async findByToken(
    token: string
  ): ReturnType<EventsRepository["findByToken"]> {
    const row = this.db
      .select(eventColumns)
      .from(schema.events)
      .where(
        or(
          eq(schema.events.linkToken, token),
          eq(schema.events.kioskToken, token)
        )
      )
      .get();
    if (!row) return undefined;
    return {
      event: rowToEvent(row),
      kind: row.linkToken === token ? "link" : "kiosk",
    };
  }

  async create(
    data: Parameters<EventsRepository["create"]>[0]
  ): Promise<StoredEvent> {
    const id = nanoid();
    const slug = eventNameToSlug(data.name);
    this.db
      .insert(schema.events)
      .values({
        id,
        name: data.name,
        slug,
        description: data.description,
        website: data.website,
        proposalHelp: data.proposalHelp,
        proposalPhaseStart: data.proposalPhaseStart?.toISOString() ?? null,
        proposalPhaseEnd: data.proposalPhaseEnd?.toISOString() ?? null,
        votingPhaseStart: data.votingPhaseStart?.toISOString() ?? null,
        votingPhaseEnd: data.votingPhaseEnd?.toISOString() ?? null,
        schedulingPhaseStart: data.schedulingPhaseStart?.toISOString() ?? null,
        schedulingPhaseEnd: data.schedulingPhaseEnd?.toISOString() ?? null,
        maxSessionDuration: data.maxSessionDuration,
        breakMinutes: data.breakMinutes,
        ...(data.breakPlacement && { breakPlacement: data.breakPlacement }),
        slotIncrementMinutes: data.slotIncrementMinutes,
        timezone: data.timezone,
        rsvpCapacityHardLimit: data.rsvpCapacityHardLimit,
        icon: data.icon ?? null,
        ...(data.proxyJoins !== undefined && { proxyJoins: data.proxyJoins }),
        ...(data.identityMode && { identityMode: data.identityMode }),
        ...(data.readAccess && { readAccess: data.readAccess }),
        ...(data.meetingsEnabled !== undefined && {
          meetingsEnabled: data.meetingsEnabled,
        }),
        ...(data.maxOpenMeetingRequests !== undefined && {
          maxOpenMeetingRequests: data.maxOpenMeetingRequests,
        }),
      })
      .run();
    // Read back rather than returning `data`: the meeting settings are
    // optional, and the caller must see the defaults the schema supplied.
    const created = await this.findById(id);
    if (!created) throw new Error("Failed to create event");
    return created;
  }

  async update(
    id: string,
    patch: Parameters<EventsRepository["update"]>[1]
  ): Promise<StoredEvent | undefined> {
    const set: Partial<EventRow> = {};
    if (patch.name !== undefined) set.name = patch.name;
    if (patch.description !== undefined) set.description = patch.description;
    if (patch.website !== undefined) set.website = patch.website;
    if (patch.proposalHelp !== undefined) set.proposalHelp = patch.proposalHelp;
    if ("proposalPhaseStart" in patch)
      set.proposalPhaseStart = patch.proposalPhaseStart?.toISOString() ?? null;
    if ("proposalPhaseEnd" in patch)
      set.proposalPhaseEnd = patch.proposalPhaseEnd?.toISOString() ?? null;
    if ("votingPhaseStart" in patch)
      set.votingPhaseStart = patch.votingPhaseStart?.toISOString() ?? null;
    if ("votingPhaseEnd" in patch)
      set.votingPhaseEnd = patch.votingPhaseEnd?.toISOString() ?? null;
    if ("schedulingPhaseStart" in patch)
      set.schedulingPhaseStart =
        patch.schedulingPhaseStart?.toISOString() ?? null;
    if ("schedulingPhaseEnd" in patch)
      set.schedulingPhaseEnd = patch.schedulingPhaseEnd?.toISOString() ?? null;
    if (patch.maxSessionDuration !== undefined)
      set.maxSessionDuration = patch.maxSessionDuration;
    if (patch.breakMinutes !== undefined) set.breakMinutes = patch.breakMinutes;
    if (patch.breakPlacement !== undefined)
      set.breakPlacement = patch.breakPlacement;
    if (patch.slotIncrementMinutes !== undefined)
      set.slotIncrementMinutes = patch.slotIncrementMinutes;
    if (patch.timezone !== undefined) set.timezone = patch.timezone;
    if (patch.rsvpCapacityHardLimit !== undefined)
      set.rsvpCapacityHardLimit = patch.rsvpCapacityHardLimit;
    if ("icon" in patch) set.icon = patch.icon ?? null;
    if (patch.proxyJoins !== undefined) set.proxyJoins = patch.proxyJoins;
    if (patch.identityMode !== undefined) set.identityMode = patch.identityMode;
    if (patch.readAccess !== undefined) set.readAccess = patch.readAccess;
    if (patch.linkToken !== undefined) set.linkToken = patch.linkToken;
    if (patch.kioskToken !== undefined) set.kioskToken = patch.kioskToken;
    if (patch.meetingsEnabled !== undefined)
      set.meetingsEnabled = patch.meetingsEnabled;
    if (patch.maxOpenMeetingRequests !== undefined)
      set.maxOpenMeetingRequests = patch.maxOpenMeetingRequests;

    const applied = this.db.transaction(
      (tx) => {
        const before = this.findByIdSync(id);
        if (
          !before ||
          (patch.expectedVersion !== undefined &&
            before.version !== patch.expectedVersion)
        )
          return false;
        if (Object.keys(set).length === 0) return true;
        tx.update(schema.events).set(set).where(eq(schema.events.id, id)).run();
        if (JSON.stringify(before) !== JSON.stringify(this.findByIdSync(id))) {
          tx.update(schema.events)
            .set({ version: sql`${schema.events.version} + 1` })
            .where(eq(schema.events.id, id))
            .run();
        }
        return true;
      },
      { behavior: "immediate" }
    );
    return applied ? this.findByIdSync(id) : undefined;
  }

  async delete(id: string): Promise<void> {
    this.db.transaction((tx) => {
      tx.update(schema.locations)
        .set({ version: sql`${schema.locations.version} + 1` })
        .where(
          inArray(
            schema.locations.id,
            tx
              .select({ id: schema.eventLocations.locationId })
              .from(schema.eventLocations)
              .where(eq(schema.eventLocations.eventId, id))
          )
        )
        .run();
      tx.update(schema.guests)
        .set({ version: sql`${schema.guests.version} + 1` })
        .where(
          inArray(
            schema.guests.id,
            tx
              .select({ id: schema.eventGuests.guestId })
              .from(schema.eventGuests)
              .where(eq(schema.eventGuests.eventId, id))
          )
        )
        .run();
      tx.delete(schema.events).where(eq(schema.events.id, id)).run();
    });
  }
}
