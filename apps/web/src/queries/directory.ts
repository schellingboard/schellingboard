import type { ApiClient } from "@schellingboard/api-client";
import type { attendeeViewSchema } from "@schellingboard/contracts/guest";
import type { Snapshot } from "@schellingboard/contracts/snapshot";
import type { AttendeeLabel } from "@schellingboard/domain/event-label";

import { problemCode } from "../commands/problem";
import { createObservable } from "./store";

type AttendeeView = (typeof attendeeViewSchema)["_output"];

export type DirectoryEntry = Omit<AttendeeView, "profileUpdatedAt"> & {
  profileUpdatedAt: Date | null;
  /** Filled from the replica by `withLabels`; the people list carries none. */
  labels: AttendeeLabel[];
};

export function withLabels(
  entries: DirectoryEntry[],
  labels: Snapshot["labels"]
): DirectoryEntry[] {
  return entries.map((entry) => ({
    ...entry,
    labels: labels
      .filter((l) => l.guestIds.includes(entry.id))
      .map(({ id, eventId, name, description, color }) => ({
        id,
        eventId,
        eventName: "",
        name,
        description,
        color,
      })),
  }));
}

export type DirectoryQuery = ReturnType<typeof createDirectoryQuery>;

export type DirectoryState = {
  status: "idle" | "loading" | "ready" | "error";
  entries: DirectoryEntry[];
  code?: string;
};

/** An event's people; without a slug, everyone on the site (until the site-wide pages go). */
export function createDirectoryQuery({
  api,
  slug,
}: {
  api: ApiClient;
  slug?: string;
}) {
  const state = createObservable<DirectoryState>({
    status: "idle",
    entries: [],
  });
  let latest = 0;
  let destroyed = false;
  return {
    get: state.get,
    subscribe: state.subscribe,
    destroy() {
      destroyed = true;
    },
    async refresh() {
      const { entries } = state.get();
      state.set({ status: "loading", entries });
      const mine = ++latest;
      const current = () => !destroyed && mine === latest;
      const next: DirectoryEntry[] = [];
      try {
        let cursor: string | undefined;
        do {
          const query = { limit: 1000, cursor };
          const { data, error, response } = slug
            ? await api.GET("/api/v1/events/{slug}/people", {
                params: { path: { slug }, query },
              })
            : await api.GET("/api/v1/attendees", { params: { query } });
          if (!current()) return;
          if (!data) {
            state.set({
              status: "error",
              code: problemCode(error, response.status),
              entries,
            });
            return;
          }
          for (const item of data.items)
            next.push({
              ...item,
              labels: [],
              profileUpdatedAt: item.profileUpdatedAt
                ? new Date(item.profileUpdatedAt)
                : null,
            });
          cursor = data.nextCursor ?? undefined;
        } while (cursor);
        state.set({ status: "ready", entries: next });
      } catch {
        if (current())
          state.set({ status: "error", code: "network.unreachable", entries });
      }
    },
  };
}
