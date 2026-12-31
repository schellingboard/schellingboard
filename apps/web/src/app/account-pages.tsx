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
import { useTokenCheck } from "../features/sign-in/use-token-check";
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
      {() => <Settings api={services.api} />}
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
      {() => <Login api={services.api} />}
    </AccountFrame>
  );
}

export function BootstrapPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {() => <Bootstrap api={services.api} />}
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
      {() => <Join api={services.api} token={token} />}
    </AccountFrame>
  );
}

/** The emailed link that sets a password. */
export function ResetPage({ services }: { services: AppServices }) {
  return (
    <AccountFrame services={services}>
      {() => <Reset api={services.api} />}
    </AccountFrame>
  );
}

type Shell = { now: Date };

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
  const { now, frame } = useDirectoryShell(api);
  return (
    <ShellFrame api={api} {...frame}>
      {children({ now })}
    </ShellFrame>
  );
}

function Settings({ api }: { api: AppServices["api"] }) {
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
      security={<Security api={api} />}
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

function useProxyName(api: AppServices["api"]): string | undefined {
  const viewer = useViewer();
  const guestId = viewer.fixed ? viewer.guestId : null;
  const [loaded, setLoaded] = useState<{ guestId: string; name: string }>();
  useEffect(() => {
    if (!guestId) return;
    let stale = false;
    api
      .GET("/api/v1/me/profile")
      .then(({ data }) => {
        if (!stale && data) setLoaded({ guestId, name: data.name });
      })
      .catch(() => undefined);
    return () => {
      stale = true;
    };
  }, [api, guestId]);
  return loaded && loaded.guestId === guestId ? loaded.name : undefined;
}

function Login({ api }: { api: AppServices["api"] }) {
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const viewer = useViewer();
  const proxyName = useProxyName(api);
  if (viewer.guestId === undefined)
    return (
      <p role="status">
        <Trans>Loading…</Trans>
      </p>
    );
  if (viewer.fixed && !viewer.adminNeedsSignIn)
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 sm:px-0">
        <h1 className="text-2xl font-bold">
          <Trans>Log in</Trans>
        </h1>
        <p role="status" className="text-fg-muted">
          {proxyName ? (
            <Trans>
              The proxy signs you in as {proxyName}. There is nothing to log in
              to here.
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
  // Such a person may have neither an email nor a username to type, and behind
  // a proxy they can log in as nobody else.
  const own = viewer.adminNeedsSignIn ? viewer.guestId : null;
  const guestId = viewer.fixed ? own : (params.get("guest") ?? own);
  return (
    <LoginScreen
      calls={calls}
      notice={
        viewer.adminNeedsSignIn
          ? t`Sign in with your password to use admin.`
          : undefined
      }
      guest={guestId ? { id: guestId } : undefined}
      code={params.get("code") ?? undefined}
      onSignedIn={() =>
        hardNavigate(safeRedirectPath(params.get("redirect"), "/"))
      }
    />
  );
}

function Checking({ children }: { children: ReactNode }) {
  return <p role="status">{children}</p>;
}

function CheckFailed() {
  return (
    <p role="alert" className="text-danger-fg">
      <Trans>Could not check this link. Reload the page to try again.</Trans>
    </p>
  );
}

function Bootstrap({ api }: { api: AppServices["api"] }) {
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const viewer = useViewer();
  const proxyName = useProxyName(api);
  const token = params.get("token") ?? undefined;
  const check = useMemo(
    () => (token ? () => calls.checkBootstrap({ token }) : null),
    [calls, token]
  );
  const checked = useTokenCheck(check);
  if (checked.status === "loading" || viewer.guestId === undefined)
    return (
      <Checking>
        <Trans>Loading…</Trans>
      </Checking>
    );
  if (checked.status === "error") return <CheckFailed />;
  return (
    <BootstrapScreen
      calls={calls}
      token={checked.status === "ready" ? token : undefined}
      guests={checked.status === "ready" ? checked.value.guests : []}
      proxyPerson={
        viewer.fixed
          ? {
              name: proxyName,
              givesAdminRights: viewer.fixed.givesAdminRights,
            }
          : undefined
      }
      onBootstrapped={() => hardNavigate("/admin/events")}
    />
  );
}

function Join({ api, token }: { api: AppServices["api"]; token: string }) {
  const calls = useMemo(() => signInCalls(api), [api]);
  return (
    <JoinScreen
      calls={calls}
      token={token}
      onJoined={(slug) => hardNavigate(`/${encodeURIComponent(slug)}`)}
    />
  );
}

function Reset({ api }: { api: AppServices["api"] }) {
  const { refresh } = useViewer();
  const { params } = useUrlSearchParams();
  const calls = useMemo(() => signInCalls(api), [api]);
  const guestId = params.get("guest");
  const token = params.get("token");
  const check = useMemo(
    () =>
      guestId && token ? () => calls.checkReset({ guestId, token }) : null,
    [calls, guestId, token]
  );
  const checked = useTokenCheck(check);
  if (checked.status === "loading")
    return (
      <Checking>
        <Trans>Loading…</Trans>
      </Checking>
    );
  if (checked.status === "error") return <CheckFailed />;
  return (
    <ResetScreen
      calls={calls}
      guest={
        checked.status === "ready"
          ? { id: guestId ?? "", name: checked.value.name }
          : null
      }
      token={token ?? undefined}
      signInHref={`/auth/login?guest=${encodeURIComponent(guestId ?? "")}`}
      onPasswordSet={() => void refresh()}
    />
  );
}

function Security({ api }: { api: AppServices["api"] }) {
  const viewer = useViewer();
  const [query] = useState(() => createAccountSecurityQuery({ api }));
  useEffect(() => {
    void query.load();
  }, [query, viewer.guestId]);
  const state = useSyncExternalStore(query.subscribe, query.get);
  const calls = useMemo(() => signInCalls(api), [api]);
  if (viewer.fixed && !viewer.fixed.siteAdmin) return null;
  return (
    <AccountSecuritySection
      state={state}
      calls={calls}
      guest={{ id: viewer.guestId ?? "" }}
      reload={() => void query.load()}
    />
  );
}
