import { t } from "@lingui/core/macro";
import { useSyncExternalStore } from "react";

const KEY = "sb-schedule-density";
const CHANGED = "sb-schedule-density-changed";
const SMALL = "small";
const MEDIUM = "medium";
const LARGE = "large";
const SIZES = { small: 44, medium: 88, large: 132 };
type Preference = "auto" | keyof typeof SIZES;

function read(): Preference {
  try {
    const value = localStorage.getItem(KEY);
    return value === "small" || value === "medium" || value === "large"
      ? value
      : "auto";
  } catch {
    return "auto";
  }
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(CHANGED, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(CHANGED, update);
  };
}

export const useScheduleDensity = () => useSyncExternalStore(subscribe, read);

export function scheduleSlotHeight(
  preference: Preference,
  maxSlots: number,
  availableHeight: number
): number {
  if (preference !== "auto") return SIZES[preference];
  if (maxSlots <= 0) return SIZES.small;
  return Math.max(
    SIZES.small,
    Math.min(SIZES.large, Math.floor(availableHeight / maxSlots))
  );
}

export function ScheduleDensitySelect() {
  const preference = useScheduleDensity();
  return (
    <select
      aria-label={t`Schedule slot height`}
      value={preference}
      onChange={(event) => {
        try {
          localStorage.setItem(KEY, event.target.value);
        } catch {
          return;
        }
        window.dispatchEvent(new Event(CHANGED));
      }}
      className="w-fit rounded-md border border-line bg-surface-raised py-1 pl-2 pr-7 text-base text-fg sm:text-sm"
    >
      <option value="auto">{t`Automatic`}</option>
      <option value={SMALL}>{t`Small`}</option>
      <option value={MEDIUM}>{t`Medium`}</option>
      <option value={LARGE}>{t`Large`}</option>
    </select>
  );
}
