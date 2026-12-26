import { plural, t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import type { accountDeletionPreviewSchema } from "@schellingboard/contracts/guest";
import { useEffect, useId, useRef, useState } from "react";

import { reasonFor } from "../../commands/failure-message";
import { problemCode } from "../../commands/problem";
import type { SignInCalls } from "../../commands/sign-in";
import { Button } from "../../ui/button";
import { ConfirmByTyping } from "../admin/confirm-by-typing";
import { SECTION } from "./section";

type Preview = (typeof accountDeletionPreviewSchema)["_output"];
type Item = Preview["sessions"][number];
type Loaded = { preview: Preview } | { code: string };

export function DeleteAccount({
  name,
  authProtected,
  calls,
  onDeleted,
}: {
  name: string;
  authProtected: boolean;
  calls: SignInCalls;
  onDeleted: () => void;
}) {
  const [open, setOpen] = useState(false);
  const reason = useId();

  return (
    <section className={SECTION} aria-labelledby="delete-heading">
      <h3 id="delete-heading" className="text-lg font-semibold">
        <Trans>Delete my account</Trans>
      </h3>
      <p className="text-sm text-fg-subtle">
        <Trans>
          Deletes your profile, comments, votes, RSVPs and 1-on-1s at every
          event. There is no undo.
        </Trans>
      </p>
      {open ? (
        <Confirmation
          name={name}
          calls={calls}
          onDeleted={onDeleted}
          onCancel={() => setOpen(false)}
        />
      ) : (
        <div className="flex flex-col items-start gap-1">
          <Button
            variant="danger"
            disabled={!authProtected}
            aria-describedby={authProtected ? undefined : reason}
            onClick={() => setOpen(true)}
          >
            <Trans>Delete my account</Trans>
          </Button>
          {!authProtected && (
            <p id={reason} className="text-sm text-fg-muted">
              <Trans>
                Protect your name above first, so that only you can delete your
                account.
              </Trans>
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function Confirmation({
  name,
  calls,
  onDeleted,
  onCancel,
}: {
  name: string;
  calls: SignInCalls;
  onDeleted: () => void;
  onCancel: () => void;
}) {
  const [loaded, setLoaded] = useState<Loaded>();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    root.current?.querySelector<HTMLElement>("input, [role=alert]")?.focus();
  }, [loaded]);
  useEffect(() => {
    let stale = false;
    calls
      .accountDeletion()
      .then(({ data, error, response }) => {
        if (stale) return;
        setLoaded(
          data
            ? { preview: data }
            : { code: problemCode(error, response.status) }
        );
      })
      .catch(() => {
        if (!stale) setLoaded({ code: "unreachable" });
      });
    return () => {
      stale = true;
    };
  }, [calls]);

  return (
    <div ref={root}>
      {!loaded ? (
        <p role="status" className="text-sm text-fg-muted">
          <Trans>Loading…</Trans>
        </p>
      ) : "code" in loaded ? (
        <div className="flex flex-col items-start gap-2">
          <p role="alert" tabIndex={-1} className="text-sm text-danger-fg">
            {loaded.code === "siteAdmin.last"
              ? t`You are the last site admin. Make someone else a site admin first, then delete your account.`
              : (reasonFor(loaded.code) ??
                t`Could not list what this deletes. Reload the page to try again.`)}
          </p>
          <Button variant="quiet" onClick={onCancel}>
            <Trans>Cancel</Trans>
          </Button>
        </div>
      ) : (
        <ConfirmByTyping
          label={t`Type your name to confirm`}
          expected={name}
          warning={t`This deletes your account and everything listed here. There is no undo.`}
          details={<Details preview={loaded.preview} />}
          call={calls.deleteAccount}
          onDeleted={onDeleted}
          onCancel={onCancel}
        />
      )}
    </div>
  );
}

function Details({ preview }: { preview: Preview }) {
  const goes = [...preview.sessions, ...preview.proposals];
  const kept = [...preview.leftSessions, ...preview.leftProposals];
  return (
    <div className="space-y-2 text-sm">
      {goes.length > 0 && (
        <Items label={t`Deleted, because you host them alone:`} items={goes} />
      )}
      {kept.length > 0 && (
        <Items
          label={t`You leave as a host; the other hosts keep them:`}
          items={kept}
        />
      )}
      <p>
        {plural(preview.comments, { one: "# comment", other: "# comments" })},{" "}
        {plural(preview.meetings, { one: "# 1-on-1", other: "# 1-on-1s" })}
      </p>
    </div>
  );
}

function Items({ label, items }: { label: string; items: Item[] }) {
  const id = useId();
  return (
    <>
      <p id={id}>{label}</p>
      <ul aria-labelledby={id} className="list-disc pl-5">
        {items.map((i, n) => (
          <li key={n}>{`${i.title} (${i.eventName})`}</li>
        ))}
      </ul>
    </>
  );
}
