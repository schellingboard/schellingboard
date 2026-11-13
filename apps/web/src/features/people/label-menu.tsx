import { t } from "@lingui/core/macro";

import { PeoplePicker } from "../../ui/people-picker";
import type { DirectoryCard } from "./directory-model";

export function LabelMenu({
  labels,
  selected,
  onChange,
}: {
  labels: DirectoryCard["labels"];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  if (labels.length === 0) return null;
  return (
    <div className="w-56 max-w-full">
      <PeoplePicker
        compact
        people={labels}
        selected={selected}
        onChange={onChange}
        ariaLabel={t`Filter by label`}
        placeholder={t`Label`}
      />
    </div>
  );
}
