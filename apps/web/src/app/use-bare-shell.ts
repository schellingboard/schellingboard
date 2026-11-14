import { useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { hardReload } from "./hard-navigate";
import type { AppServices } from "./services";
import type { ShellProps } from "./shell";
import { useEventList } from "./use-events";
import { useUrlSearchParams } from "./use-url-search-params";
import { useViewer } from "./viewer";

/** The signed-in viewer's id and name; `self` is undefined when signed out or when the profile failed to load. */
function useSelf(api: AppServices["api"]) {
  const { guestId } = useViewer();
  const [loaded, setLoaded] = useState<{
    guestId: string;
    self?: { id: string; name: string };
  }>();
  useEffect(() => {
    if (!guestId) return;
    let stale = false;
    const done = (self?: { id: string; name: string }) => {
      if (!stale) setLoaded({ guestId, self });
    };
    api
      .GET("/api/v1/me/profile")
      .then(({ data }) => done(data && { id: data.id, name: data.name }))
      .catch(() => done());
    return () => {
      stale = true;
    };
  }, [api, guestId]);
  const current = loaded?.guestId === guestId ? loaded : undefined;
  return {
    self: current?.self,
    known: guestId === null || current !== undefined,
  };
}

export function useBareShell(api: AppServices["api"]) {
  const { events, now: serverNow, loaded, failed } = useEventList(api);
  const [loadedAt] = useState(() => new Date());
  const { search } = useUrlSearchParams();
  const pathname = useLocation({ select: (l) => l.pathname });
  const { self, known } = useSelf(api);
  const frame: Omit<ShellProps, "api" | "children"> = {
    events: events.map((e) => ({
      name: e.name,
      href: `/${e.slug}`,
      icon: e.icon,
    })),
    guests: known
      ? [...(self ? [{ ...self, authProtected: false }] : [])]
      : undefined,
    signInOnly: true,
    currentPath: pathname,
    search,
    onClockChange: hardReload,
  };
  return {
    events,
    loaded,
    failed,
    now: serverNow ?? loadedAt,
    pathname,
    frame,
  };
}
