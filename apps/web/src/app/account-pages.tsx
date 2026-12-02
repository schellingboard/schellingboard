import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { safeRedirectPath } from "@schellingboard/domain/safe-redirect";
import { useRouter } from "@tanstack/react-router";
import {
  type ReactNode,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { actingGuestRefusal } from "../commands/acting-guest-message";
import { meetingAvailabilityCalls } from "../commands/meeting-availability";
import { notificationCalls } from "../commands/notifications";
import { settingsCalls } from "../commands/settings";
import { signInCalls } from "../commands/sign-in";
import { MyCommentsScreen } from "../features/comments/my-comments-screen";
import { NotificationsScreen } from "../features/notifications/notifications-screen";
import {
  Appearance,
  SettingsScreen,
} from "../features/settings/settings-screen";
import { AccountSecuritySection } from "../features/sign-in/account-security";
import { BootstrapScreen } from "../features/sign-in/bootstrap-screen";
import { LoginScreen } from "../features/sign-in/guest-login-form";
import { JoinScreen } from "../features/sign-in/join-screen";
import { ResetScreen } from "../features/sign-in/reset-password-form";
import { SiteLoginScreen } from "../features/sign-in/site-login-screen";
import { createAccountSecurityQuery } from "../queries/account-security";
import { createMyCommentsQuery } from "../queries/my-comments";
import { createNotificationsQuery } from "../queries/notifications";
import { createSettingsQuery } from "../queries/settings";
import { NoticeProvider } from "../ui/notices";
import { Footer } from "./footer";
import { hardNavigate } from "./hard-navigate";
import { useHealth } from "./health";
import { Layout } from "./layout";
import { PageNotice } from "./page-notice";
import type { AppServices } from "./services";
import { ShellFrame } from "./shell";
import { useNotificationRevision, useUnread } from "./unread-count";
import { useDirectoryShell } from "./use-directory-shell";
import { useParamUpdates } from "./use-param-updates";
import { useUrlSearchParams } from "./use-url-search-params";
import { useViewer } from "./viewer";

const REFUSALS = ["guest.unselected", "guest.protected"];

/** The signed-in guest's private settings. */
export function SettingsPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {(shell) => <Settings api={services.api} {...shell} />}
    </AccountFrame>
  );
}

/** The signed-in guest's notifications. */
export function NotificationsPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {({ now }) => <Notifications api={services.api} now={now} />}
    </AccountFrame>
  );
}

/** The signed-in guest's own comments. */
export function MyCommentsPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {({ now }) => <MyComments api={services.api} now={now} />}
    </AccountFrame>
  );
}

/** The shared site password, asked of a visitor who has no site cookie yet. */
export function SiteLoginPage({ services }: { services: AppServices }) {
  const { api } = services;
  const { params } = useUrlSearchParams();
  const health = useHealth(api);
  const calls = useMemo(() => signInCalls(api), [api]);
  const target = safeRedirectPath(params.get("redirect"), "/");
  return (
    <NoticeProvider>
      <Layout
        nav={null}
        footer={<Footer api={api} version={health?.version} />}
      >
        <SiteLoginScreen calls={calls} onEntered={() => hardNavigate(target)} />
      </Layout>
    </NoticeProvider>
  );
}

/** The emailed login link's landing page, or a plain sign-in. */
export function LoginPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {(shell) => <Login api={services.api} {...shell} />}
    </AccountFrame>
  );
}

export function BootstrapPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {(shell) => <Bootstrap api={services.api} {...shell} />}
    </AccountFrame>
  );
}

export function JoinPage({
  services,
  token,
}: {
  services: AppServices;
  token: string;
}) {
  return (
    <AccountFrame services={services}>
      {(shell) => <Join api={services.api} token={token} {...shell} />}
    </AccountFrame>
  );
}

/** The emailed link that sets a password. */
export function ResetPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {(shell) => <Reset api={services.api} {...shell} />}
    </AccountFrame>
  );
}

type Shell = {
  now: Date;
  entries: { id: string; name: string }[];
  loaded: boolean;
  failed: boolean;
};

function AccountFrame({
  services,
  children,
}: {
  services: AppServices;
  children: (shell: Shell) => ReactNode;
}) {
  const { api } = services;
  return <Frame api={api}>{children}</Frame>;
}

function Frame({
  api,
  children,
}: {
  api: AppServices["api"];
  children: (shell: Shell) => ReactNode;
}) {
  const { now, frame, entries, status } = useDirectoryShell(api);
  return (
    <ShellFrame api={api} {...frame}>
      {children({
        now,
        entries,
        loaded: status === "ready",
        failed: status === "error",
      })}
    </ShellFrame>
  );
}

function Settings({
  api,
  entries,
  loaded,
  failed,
}: { api: AppServices["api"] } & Pick<Shell, "entries" | "loaded" | "failed">) {
  const [query] = useState(() => createSettingsQuery({ api }));
  useEffect(() => {
    void query.load();
  }, [query]);
  const state = useSyncExternalStore(query.subscribe, query.get);
  const calls = useMemo(() => settingsCalls(api), [api]);
  const availability = useMemo(() => meetingAvailabilityCalls(api), [api]);

  if (state.status === "error" && REFUSALS.includes(state.code))
    return (
      <div className="flex flex-col gap-8">
        <PageNotice>
          {actingGuestRefusal(state.code, "changeSettings")}
        </PageNotice>
        <Appearance />
      </div>
    );
  return (
    <SettingsScreen
      state={state}
      calls={calls}
      availability={availability}
      links={{ profile: "/guests/edit" }}
      security={
        <Security api={api} entries={entries} loaded={loaded} failed={failed} />
      }
    />
  );
}

function Notifications({ api, now }: { api: AppServices["api"]; now: Date }) {
  const { history } = useRouter();
  const [, setUnread] = useUnread();
  const { params, onParams } = useParamUpdates();
  const [query] = useState(() =>
    createNotificationsQuery({ calls: notificationCalls(api) })
  );
  const revision = useNotificationRevision();
  useEffect(() => {
    void query.load();
  }, [query, revision]);
  const state = useSyncExternalStore(query.subscribe, query.get);

  if (state.status === "error" && REFUSALS.includes(state.code))
    return (
      <PageNotice>
        {actingGuestRefusal(state.code, "seeNotifications")}
      </PageNotice>
    );
  return (
    <NotificationsScreen
      query={query}
      now={now}
      params={params}
      onParams={onParams}
      onOpen={(url) => history.push(url)}
      onUnreadChange={setUnread}
    />
  );
}

function MyComments({ api, now }: { api: AppServices["api"]; now: Date }) {
  const [query] = useState(() => createMyCommentsQuery({ api }));
  const { params, onParams } = useParamUpdates();
  const { history } = useRouter();
  useEffect(() => {
    void query.load();
  }, [query]);
  const state = useSyncExternalStore(query.subscribe, query.get);

  if (state.status === "error" && REFUSALS.includes(state.code))
    return (
      <PageNotice>{actingGuestRefusal(state.code, "seeComments")}</PageNotice>
    );
  return (
    <MyCommentsScreen
      query={query}
      now={now}
      params={params}
      onParams={onParams}
      onOpen={(url) => history.push(url)}
    />
  );
}

function DirectoryWait({ failed }: { failed: boolean }) {
  return failed ? (
    <p role="alert" className="text-danger-fg">
      <Trans>Could not load the names. Reload the page to try again.</Trans>
    </p>
  ) : (
    <p role="status">
      <Trans>Loading…</Trans>
    </p>
  );
}

function Login({
  api,
  entries,
  loaded,
  failed,
}: { api: AppServices["api"] } & Pick<Shell, "entries" | "loaded" | "failed">) {
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const viewer = useViewer();
  if (viewer.guestId === undefined)
    return (
      <p role="status">
        <Trans>Loading…</Trans>
      </p>
    );
  if (viewer.fixed && !viewer.adminNeedsSignIn) {
    const me = entries.find((e) => e.id === viewer.guestId);
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 sm:px-0">
        <h1 className="text-2xl font-bold">
          <Trans>Log in</Trans>
        </h1>
        <p role="status" className="text-fg-muted">
          {me ? (
            <Trans>
              The proxy signs you in as {me.name}. There is nothing to log in to
              here.
            </Trans>
          ) : (
            <Trans>
              The proxy signs you in. There is nothing to log in to here.
            </Trans>
          )}
        </p>
        <a href="/" className="self-start text-sm underline">
          <Trans>Go to the start page</Trans>
        </a>
      </div>
    );
  }
  // Such a person may have neither an email nor a username to type, and behind
  // a proxy they can log in as nobody else.
  const own = viewer.adminNeedsSignIn ? viewer.guestId : null;
  const guestId = viewer.fixed ? own : (params.get("guest") ?? own);
  const named = entries.find((e) => e.id === guestId);
  if (guestId && !named && !loaded) return <DirectoryWait failed={failed} />;
  return (
    <LoginScreen
      calls={calls}
      notice={
        viewer.adminNeedsSignIn
          ? t`Sign in with your password to use admin.`
          : undefined
      }
      guest={guestId ? (named ?? null) : undefined}
      code={params.get("code") ?? undefined}
      onSignedIn={() =>
        hardNavigate(safeRedirectPath(params.get("redirect"), "/"))
      }
    />
  );
}

function Bootstrap({
  api,
  entries,
  loaded,
  failed,
}: { api: AppServices["api"] } & Pick<Shell, "entries" | "loaded" | "failed">) {
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const viewer = useViewer();
  if (!loaded || viewer.guestId === undefined)
    return <DirectoryWait failed={failed} />;
  return (
    <BootstrapScreen
      calls={calls}
      token={params.get("token") ?? undefined}
      guests={entries}
      proxyPerson={
        viewer.fixed
          ? {
              name: entries.find((e) => e.id === viewer.guestId)?.name,
              givesAdminRights: viewer.fixed.givesAdminRights,
            }
          : undefined
      }
      onBootstrapped={() => hardNavigate("/admin/events")}
    />
  );
}

function Join({
  api,
  token,
  entries,
}: { api: AppServices["api"]; token: string } & Pick<Shell, "entries">) {
  const calls = useMemo(() => signInCalls(api), [api]);
  return (
    <JoinScreen
      calls={calls}
      token={token}
      guests={entries}
      onJoined={(slug) => hardNavigate(`/${encodeURIComponent(slug)}`)}
    />
  );
}

function Reset({
  api,
  entries,
  loaded,
  failed,
}: { api: AppServices["api"] } & Pick<Shell, "entries" | "loaded" | "failed">) {
  const { refresh } = useViewer();
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const guestId = params.get("guest");
  const named = entries.find((e) => e.id === guestId);
  if (guestId && !named && !loaded) return <DirectoryWait failed={failed} />;
  return (
    <ResetScreen
      calls={calls}
      guest={named ?? null}
      token={params.get("token") ?? undefined}
      signInHref={`/auth/login?guest=${encodeURIComponent(guestId ?? "")}`}
      onPasswordSet={() => void refresh()}
    />
  );
}

function Security({
  api,
  entries,
  loaded,
  failed,
}: { api: AppServices["api"] } & Pick<Shell, "entries" | "loaded" | "failed">) {
  const viewer = useViewer();
  const [query] = useState(() => createAccountSecurityQuery({ api }));
  useEffect(() => {
    void query.load();
  }, [query, viewer.guestId]);
  const state = useSyncExternalStore(query.subscribe, query.get);
  const calls = useMemo(() => signInCalls(api), [api]);
  const guest = entries.find((e) => e.id === viewer.guestId);
  if (viewer.fixed && !viewer.fixed.siteAdmin) return null;
  if (viewer.guestId && !guest && !loaded)
    return <DirectoryWait failed={failed} />;
  return (
    <AccountSecuritySection
      state={state}
      calls={calls}
      guest={guest ?? { id: viewer.guestId ?? "", name: "" }}
      reload={() => void query.load()}
    />
  );
}
