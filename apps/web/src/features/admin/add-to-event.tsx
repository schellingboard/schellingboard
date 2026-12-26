import { t } from "@lingui/core/macro";
import { useRef, useState } from "react";

import type { MutationResult } from "../../commands/mutation";
import { problemCode } from "../../commands/problem";
import { ConfirmDialog } from "../../ui/confirm-dialog";

const missingHosts = (result: MutationResult<unknown> | undefined) => {
  if (!result || result.ok || result.kind !== "fields") return null;
  if (problemCode(result.problem, 400) !== "host.notMember") return null;
  const errors = (result.problem as { errors?: { message: string }[] }).errors;
  return errors?.map((e) => e.message) ?? null;
};

/**
 * Organizers may pick any guest as a host; the server refuses one who is not
 * in the event until the organizer agrees to add them.
 */
export function useAddToEvent() {
  const flag = useRef(false);
  const [names, setNames] = useState<string[] | null>(null);
  return {
    addToEvent: () => flag.current,
    /** Run a submit; asks the organizer when it names hosts outside the event. */
    attempt: async <R,>(
      submit: () => Promise<MutationResult<R> | undefined>,
      confirmed = false
    ) => {
      flag.current = confirmed;
      const result = await submit();
      flag.current = false;
      setNames(missingHosts(result));
      return result;
    },
    dialog: (onConfirm: () => void) => (
      <ConfirmDialog
        open={names !== null}
        title={t`Add to this event?`}
        message={t`Add ${(names ?? []).join(", ")} to this event? Hosts must be members of the event.`}
        confirmLabel={t`Add`}
        cancelLabel={t`Cancel`}
        onConfirm={() => {
          setNames(null);
          onConfirm();
        }}
        onCancel={() => setNames(null)}
      />
    ),
  };
}
