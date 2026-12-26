import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import type { AdminEventCalls } from "../../commands/admin-events";
import { useFormMutation } from "../../commands/use-form-mutation";
import type { AdminEvent } from "../../queries/admin-events";
import { Button } from "../../ui/button";
import { ConfirmDialog } from "../../ui/confirm-dialog";

type Kind = "link" | "kiosk";

type WithTokens = AdminEvent & { linkToken: string; kioskToken: string };

function LinkBox({
  eventId,
  kind,
  title,
  hint,
  rotateWarning,
  token,
  calls,
  onRotated,
}: {
  eventId: string;
  kind: Kind;
  title: string;
  hint: string;
  rotateWarning: string;
  token: string;
  calls: AdminEventCalls;
  onRotated: (event: WithTokens) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [copied, setCopied] = useState(false);
  const mutation = useFormMutation({
    call: (key) => calls.rotateLink(eventId, kind, key),
    explainRefusals: true,
  });
  const url = `${window.location.origin}/e/${token}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const rotate = async () => {
    setConfirming(false);
    setCopied(false);
    const result = await mutation.submit();
    if (result?.ok && result.data) onRotated(result.data);
  };

  return (
    <div className="space-y-2">
      <h3 className="font-medium text-fg">{title}</h3>
      <p className="text-sm text-fg-subtle">{hint}</p>
      <div className="flex gap-1">
        <input
          readOnly
          aria-label={title}
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 rounded-md border border-line bg-surface-raised px-2 py-1 text-sm"
        />
        <Button
          variant="quiet"
          className="border border-line"
          aria-label={t`Copy ${title}`}
          onClick={() => void copy()}
        >
          <Trans>Copy</Trans>
        </Button>
        <Button
          variant="quiet"
          className="border border-line"
          aria-label={t`Replace ${title}`}
          disabled={mutation.pending}
          onClick={() => setConfirming(true)}
        >
          <Trans>Replace</Trans>
        </Button>
      </div>
      <p role="status" className="text-sm text-fg-muted">
        {copied ? t`Link copied` : ""}
      </p>
      {mutation.error && (
        <p role="alert" className="text-sm text-danger-fg">
          {mutation.error}
        </p>
      )}
      <ConfirmDialog
        open={confirming}
        title={t`Replace ${title}?`}
        message={rotateWarning}
        confirmLabel={t`Replace link`}
        cancelLabel={t`Cancel`}
        destructive
        onConfirm={() => void rotate()}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}

export function EventLinks({
  eventId,
  readAccess,
  calls,
  onSaved,
  onChanged,
}: {
  eventId: string;
  readAccess: string;
  calls: AdminEventCalls;
  onSaved: (event: AdminEvent) => void;
  /** A replaced link bumps the event's version: the page must load it again. */
  onChanged: () => void;
}) {
  const [tokens, setTokens] = useState<Record<Kind, string> | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    void calls
      .links(eventId)
      .then(({ data }) => {
        if (!live) return;
        if (data) setTokens({ link: data.linkToken, kiosk: data.kioskToken });
        else setFailed(true);
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [calls, eventId]);
  if (failed)
    return (
      <p role="alert" className="text-sm text-danger-fg">
        <Trans>Could not load the links.</Trans>
      </p>
    );
  if (!tokens) return null;

  return (
    <section aria-label={t`Links`} className="space-y-4">
      <h2 className="text-lg font-semibold text-fg">
        <Trans>Links</Trans>
      </h2>
      {readAccess === "link" && (
        <LinkBox
          eventId={eventId}
          kind="link"
          title={t`Event link`}
          hint={t`Share it with the people who should see this event. Opening it once is enough on that device.`}
          rotateWarning={t`Everyone who has the old event link loses access. Share the new link with the people who should keep it.`}
          token={tokens.link}
          calls={calls}
          onRotated={(event) => {
            setTokens({ ...tokens, link: event.linkToken });
            onSaved(event);
            onChanged();
          }}
        />
      )}
      <LinkBox
        eventId={eventId}
        kind="kiosk"
        title={t`Kiosk link`}
        hint={t`For a screen at the venue: it shows the schedule only, no people.`}
        rotateWarning={t`Screens that use the old kiosk link stop working. Open the new link on them.`}
        token={tokens.kiosk}
        calls={calls}
        onRotated={(event) => {
          setTokens({ ...tokens, kiosk: event.kioskToken });
          onSaved(event);
          onChanged();
        }}
      />
    </section>
  );
}
