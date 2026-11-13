import type { ApiClient } from "@schellingboard/api-client";
import type { eventListSchema } from "@schellingboard/contracts/event";
import type { Snapshot } from "@schellingboard/contracts/snapshot";
import { useEffect, useState } from "react";
import type { z } from "zod";

import { byStart } from "../replica/selectors";
import type { NavItem } from "./nav-bar";

export type EventSummary = Snapshot["event"];
export type ListedEvent = EventSummary &
  z.infer<typeof eventListSchema>["events"][number];

/** Every event, soonest first, and the server's clock as it answered; both undefined until it has. */
export function useEventList(api: ApiClient): {
  events: ListedEvent[];
  now: Date | undefined;
  loaded: boolean;
  failed: boolean;
} {
  const [list, setList] = useState<{ events: ListedEvent[]; now: Date }>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let stale = false;
    api
      .GET("/api/v1/events")
      .then(({ data }) => {
        if (stale) return;
        if (data)
          setList({ events: byStart(data.events), now: new Date(data.now) });
        else setFailed(true);
      })
      .catch(() => setFailed(true));
    return () => {
      stale = true;
    };
  }, [api]);
  return { events: list?.events ?? [], now: list?.now, loaded: !!list, failed };
}

/** The events for the nav bar, linking to each event's page. */
export function useEvents(
  api: ApiClient,
  href: (slug: string) => string
): NavItem[] {
  return useEventList(api).events.map((e) => ({
    name: e.name,
    href: href(e.slug),
    icon: e.icon,
  }));
}
