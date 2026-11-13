import { newSortSeed } from "@schellingboard/domain/attendee-search";
import { useRouter } from "@tanstack/react-router";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { DirectoryScreen } from "../features/people/directory-screen";
import { peopleLinks } from "../features/people/links";
import { meetingsOpen } from "../features/schedule/meeting-rules";
import { createDirectoryQuery, withLabels } from "../queries/directory";
import { toEvent } from "../replica/selectors";
import { useScrollRestoration } from "../ui/use-scroll-restoration";
import { useEventView } from "./event-page";
import { PanelLanding } from "./panel-landing";
import { useProfileWalk } from "./profile-walk";
import type { AppServices } from "./services";
import { useEventList } from "./use-events";
import { useHistoryEntry } from "./use-history-entry";
import { usePanel } from "./use-panel";
import { useUrlSearchParams } from "./use-url-search-params";
import { useViewer } from "./viewer";

/** The people of an event; a profile opens over it in the side panel. */
export function PeoplePage() {
  const { api, slug, snapshot, now } = useEventView();
  const viewer = useViewer();
  const { params, change } = useUrlSearchParams();
  const { setRows } = useProfileWalk();
  const [randomSeed] = useState(newSortSeed);
  const links = useMemo(() => peopleLinks(slug), [slug]);
  const directory = useMemo(
    () => createDirectoryQuery({ api, slug }),
    [api, slug]
  );
  useEffect(() => {
    void directory.refresh();
  }, [directory]);
  const { status, entries: listed } = useSyncExternalStore(
    directory.subscribe,
    directory.get
  );
  const entries = useMemo(
    () => withLabels(listed, snapshot.labels),
    [listed, snapshot.labels]
  );
  const { panel } = usePanel();
  const formOpen = panel?.item.kind === "profile-form";
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !formOpen) void directory.refresh();
    wasOpen.current = formOpen;
  }, [formOpen, directory]);
  useScrollRestoration(
    null,
    useHistoryEntry(),
    entries.length > 0 || (status !== "loading" && status !== "idle")
  );

  return (
    <DirectoryScreen
      entries={entries}
      status={status}
      now={now}
      viewerId={viewer.guestId ?? null}
      meetingsEnabled={meetingsOpen(toEvent(snapshot.event), now)}
      randomSeed={randomSeed}
      links={links}
      params={params}
      onParams={change}
      onRows={setRows}
    />
  );
}

/** A profile's own address opened directly: the people page is the page behind it. */
export function PersonLanding({ slug, id }: { slug: string; id: string }) {
  const { search } = useUrlSearchParams();
  const item = useMemo(
    () => ({ kind: "profile" as const, slug, id }),
    [slug, id]
  );
  return <PanelLanding item={item} background={`/${slug}/people${search}`} />;
}

/** Where a site-level link to the people goes: the first event whose people the viewer may read. */
function useFirstEventSlug(api: AppServices["api"]) {
  const { events, loaded, failed } = useEventList(api);
  const first = events.find((e) => e.access === "insider") ?? events[0];
  return { slug: first?.slug, settled: loaded || failed };
}

/** `/guests` and `/guests/:id` of old: into the people of the first event. */
export function GuestsRedirect({
  services,
  id,
}: {
  services: AppServices;
  id?: string;
}) {
  const { history } = useRouter();
  const { search } = useUrlSearchParams();
  const { slug, settled } = useFirstEventSlug(services.api);
  useEffect(() => {
    if (!settled) return;
    const to = slug
      ? `/${slug}/people${id === undefined ? "" : `/${encodeURIComponent(id)}`}${search}${history.location.hash}`
      : "/";
    history.replace(to);
  }, [settled, slug, id, search, history]);
  return null;
}

/** `/guests/edit` opened directly: the edit form over the first event's people. */
export function ProfileFormLanding({ services }: { services: AppServices }) {
  const { slug, settled } = useFirstEventSlug(services.api);
  if (!settled) return null;
  return (
    <PanelLanding
      item={{ kind: "profile-form" }}
      background={slug ? `/${slug}/people` : "/"}
    />
  );
}
