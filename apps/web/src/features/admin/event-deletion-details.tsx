import { plural, t } from "@lingui/core/macro";
import { useEffect, useState } from "react";

import type { CommandResponse } from "../../commands/runner";
import { CheckboxField } from "../../ui/form";

type Preview = {
  days: number;
  sessions: number;
  proposals: number;
  members: number;
  membersDeleted: number;
  locationsDeleted: number;
};

export function DeletionDetails({
  load,
  keepLocations,
  onKeepLocations,
}: {
  load: () => Promise<CommandResponse<Preview>>;
  keepLocations: boolean;
  onKeepLocations: (keep: boolean) => void;
}) {
  const [preview, setPreview] = useState<Preview>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let stale = false;
    load()
      .then(({ data }) => {
        if (stale) return;
        if (data) setPreview(data);
        else setFailed(true);
      })
      .catch(() => {
        if (!stale) setFailed(true);
      });
    return () => {
      stale = true;
    };
    // The counts are read once, when the confirmation opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-2 text-sm">
      {failed && <p role="alert">{t`Could not count what this deletes.`}</p>}
      {preview && (
        <ul className="list-disc pl-5">
          <li>
            {plural(preview.days, { one: "# day", other: "# days" })},{" "}
            {plural(preview.sessions, {
              one: "# session",
              other: "# sessions",
            })}
            ,{" "}
            {plural(preview.proposals, {
              one: "# proposal",
              other: "# proposals",
            })}
          </li>
          <li>
            {t`${preview.membersDeleted} of ${preview.members} members are deleted with their data; the others are in another event or are site admins.`}
          </li>
        </ul>
      )}
      <CheckboxField
        label={t`Keep locations`}
        hint={
          preview
            ? plural(preview.locationsDeleted, {
                one: "Cleared, # location that no other event uses is deleted too.",
                other:
                  "Cleared, # locations that no other event uses are deleted too.",
              })
            : undefined
        }
        checked={keepLocations}
        onChange={onKeepLocations}
      />
    </div>
  );
}
