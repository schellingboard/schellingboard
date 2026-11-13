import { t } from "@lingui/core/macro";
import type { ApiClient } from "@schellingboard/api-client";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { actingGuestRefusal } from "../commands/acting-guest-message";
import { failureNotice } from "../commands/failure-message";
import { newKey } from "../commands/keys";
import { meetingRequestCalls } from "../commands/meeting-request";
import { profileFormCalls } from "../commands/profile-form";
import { createCommandRunner } from "../commands/runner";
import { cardsFrom, everyoneIn } from "../features/people/directory-model";
import { profileLinks } from "../features/people/links";
import {
  type ProfileDraft,
  ProfileForm,
} from "../features/people/profile-form";
import { ProfilePanel } from "../features/people/profile-panel";
import { useFormatLocale } from "../i18n/format-locale";
import { createDirectoryQuery, withLabels } from "../queries/directory";
import { createProfileActivityQuery } from "../queries/profile-activity";
import { blankSnapshot } from "../replica/blank";
import { createReplicaStore } from "../replica/store";
import { useNotify } from "../ui/notices";
import { SidePanel } from "../ui/side-panel";
import { FormBody } from "./panel-host";
import { useProfileWalk } from "./profile-walk";
import { useCommentSource } from "./use-comment-actions";
import { usePanel } from "./use-panel";
import { useViewer } from "./viewer";

/** The open profile, over whatever page is behind it; the host sits outside every page. */
export function ProfilePanelHost({ api }: { api: ApiClient }) {
  const { panel } = usePanel();
  if (panel?.item.kind === "profile-form")
    return <ProfileFormHost api={api} depth={panel.depth} />;
  if (panel?.item.kind !== "profile") return null;
  return (
    <ProfileHost
      api={api}
      slug={panel.item.slug}
      id={panel.item.id}
      depth={panel.depth}
    />
  );
}

function ProfileHost({
  api,
  slug,
  id,
  depth,
}: {
  api: ApiClient;
  slug: string;
  id: string;
  depth: number;
}) {
  const { open, close, back, setHash } = usePanel();
  const { rows, labels: behind } = useProfileWalk();
  const viewer = useViewer();
  const notify = useNotify();
  const [now] = useState(() => new Date());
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
    () => withLabels(listed, behind?.slug === slug ? behind.labels : []),
    [listed, behind, slug]
  );
  const locale = useFormatLocale();
  const everyone = useMemo(
    () => everyoneIn(cardsFrom(entries, now, locale)),
    [entries, now, locale]
  );

  const runner = useMemo(
    () =>
      createCommandRunner({
        store: createReplicaStore(blankSnapshot(new Date().toISOString())),
        api,
        newKey,
        onFailure: (failure) => notify(failureNotice(failure)),
      }),
    [api, notify]
  );
  const viewerId = viewer.guestId ?? null;
  const me = entries.find((e) => e.id === viewerId);
  const liker = useMemo(
    () => me && { id: me.id, name: me.name, avatarUrl: me.avatarUrl },
    [me]
  );
  const openComments = useCommentSource(api, runner, liker ?? null);
  const comments = useCallback(
    (guestId: string, name: string) =>
      openComments({ kind: "profile", id: guestId, slug, name }),
    [openComments, slug]
  );
  const activity = useCallback(
    (guestId: string) => createProfileActivityQuery({ api, slug, guestId }),
    [api, slug]
  );
  const meetingRequests = useMemo(() => meetingRequestCalls(api), [api]);
  const links = useMemo(() => profileLinks(slug), [slug]);

  return (
    <ProfilePanel
      guestId={id}
      matches={rows}
      everyone={everyone}
      viewerId={viewerId}
      status={status}
      links={links}
      activity={activity}
      onOpen={(guestId) =>
        open({ kind: "profile", slug, id: guestId }, { fromPanel: true })
      }
      onClose={close}
      onBack={depth > 1 ? back : undefined}
      meetingRequests={meetingRequests}
      comments={comments}
      setHash={setHash}
    />
  );
}

function ProfileFormHost({ api, depth }: { api: ApiClient; depth: number }) {
  const { close, back } = usePanel();
  const viewer = useViewer();
  const viewerId = viewer.guestId ?? null;
  const missing = viewer.guestId !== undefined && !viewerId;
  const actions = useMemo(() => profileFormCalls(api), [api]);
  const [loaded, setOwn] = useState<{
    guestId: string;
    result: { status: "error" } | { status: "ready"; profile: ProfileDraft };
  }>();
  const own =
    loaded?.guestId === viewerId
      ? loaded.result
      : { status: "loading" as const };
  const [awaitingLogin, setAwaitingLogin] = useState<boolean>();
  const leaving = useRef(false);
  const leave = (then: () => void) => {
    leaving.current = true;
    then();
  };
  useEffect(() => {
    if (!viewerId) return;
    let stale = false;
    api
      .GET("/api/v1/me/profile")
      .then(({ data }) => {
        if (!stale)
          setOwn({
            guestId: viewerId,
            result: data
              ? { status: "ready", profile: data }
              : { status: "error" },
          });
      })
      .catch(() => {
        if (!stale) setOwn({ guestId: viewerId, result: { status: "error" } });
      });
    return () => {
      stale = true;
    };
  }, [api, viewerId]);
  useEffect(() => {
    if (!missing) return;
    let stale = false;
    void api.GET("/api/v1/me/identity").then(({ data }) => {
      if (!stale) setAwaitingLogin(data?.awaitingLogin === true);
    });
    return () => {
      stale = true;
    };
  }, [api, missing]);

  const body = () => {
    if (missing && awaitingLogin !== undefined)
      return (
        <p className="text-fg-muted">
          {actingGuestRefusal(
            awaitingLogin ? "guest.protected" : "guest.unselected",
            "editProfile"
          )}
        </p>
      );
    if (!viewerId || own.status === "loading")
      return (
        <p role="status" className="text-fg-muted">
          {t`Loading…`}
        </p>
      );
    if (own.status === "error")
      return (
        <p className="text-fg-muted">
          {t`Profile not found, please log in again.`}
        </p>
      );
    return (
      <FormBody leaving={leaving}>
        {(cancel, track) => (
          <ProfileForm
            key={own.profile.id}
            profile={own.profile}
            links={{ settings: "/settings" }}
            actions={actions}
            onCancel={cancel}
            track={track}
            onDone={() => leave(depth > 1 ? back : close)}
          />
        )}
      </FormBody>
    );
  };

  return (
    <SidePanel
      label={t`Edit profile form`}
      title={t`Edit profile`}
      onClose={() => leave(close)}
      onBack={depth > 1 ? () => leave(back) : undefined}
      guardUnload
    >
      {body()}
    </SidePanel>
  );
}
