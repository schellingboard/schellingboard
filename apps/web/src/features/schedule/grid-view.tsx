import type { Location } from "@schellingboard/domain/location";
import { getNumSlots } from "@schellingboard/domain/slots";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  scheduleSlotHeight,
  useScheduleDensity,
} from "../../app/schedule-density";
import { SlotHeightContext, useSchedule } from "./context";
import { DayFoldBar } from "./day-fold-bar";
import { DayGrid } from "./day-grid";
import { gridDayFold, type ScheduleEntry } from "./model";
import { SCROLLER_ID } from "./now-line";

export function GridView({
  entries,
  locations,
  timezone,
  toolbar,
  filterBar,
  footer,
  stepper,
  scrollerRef,
  defaultFolded,
  unfolded,
  onToggleFold,
  filtering,
  statusHeight,
  matching,
}: {
  entries: ScheduleEntry[];
  /** The rooms drawn, after `?loc=`. */
  locations: Location[];
  timezone: string;
  toolbar: ReactNode;
  filterBar: ReactNode;
  footer: ReactNode;
  /** Floats over the frame, so it is not part of the scrolling content. */
  stepper?: ReactNode;
  scrollerRef: RefObject<HTMLDivElement | null>;
  defaultFolded: ReadonlySet<string>;
  unfolded: ReadonlySet<string>;
  onToggleFold: (dayId: string) => void;
  filtering: boolean;
  /** Height of the pinned search status line the room headers sit below. */
  statusHeight: number;
  matching: number;
}) {
  const { data, slotIncrement } = useSchedule();
  const density = useScheduleDensity();
  const [availableHeight, setAvailableHeight] = useState(0);
  const roomHeaderHeight = useRef(0);
  const maxSlots = Math.max(
    0,
    ...data.days.map((day) => getNumSlots(day.start, day.end, slotIncrement))
  );
  const slotHeight = scheduleSlotHeight(density, maxSlots, availableHeight);
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const day = scroller.querySelector<HTMLElement>("[data-schedule-day]");
    const axis = day?.querySelector<HTMLElement>("[data-slot-axis]");
    const measure = () => {
      if (day && axis) roomHeaderHeight.current = axis.offsetTop;
      const toolbarHeight = Array.from(scroller.children)
        .slice(0, 2)
        .reduce(
          (total, child) => total + child.getBoundingClientRect().height,
          0
        );
      setAvailableHeight(
        Math.max(
          0,
          scroller.clientHeight - roomHeaderHeight.current - toolbarHeight - 48
        )
      );
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    if (day) observer.observe(day);
    return () => observer.disconnect();
  }, [scrollerRef, entries]);
  // Days without a match, opened anyway while searching or filtering.
  const [openedEmpty, setOpenedEmpty] = useState<ReadonlySet<string>>(
    () => new Set()
  );
  const toggleEmpty = (dayId: string) =>
    setOpenedEmpty((prev) => {
      const next = new Set(prev);
      if (next.has(dayId)) next.delete(dayId);
      else next.add(dayId);
      return next;
    });

  return (
    <SlotHeightContext value={slotHeight}>
      <div
        data-testid={SCROLLER_ID}
        ref={scrollerRef}
        // `grid` with a single minmax(max-content, 1fr) column rather than
        // block flow, so the toolbar, fold bars and footer stretch to the
        // widest day's grid when it overflows yet still fill the viewport when
        // it is narrower. `cursor` inherits, so links and buttons are reset to
        // theirs rather than showing the grab hand.
        className="grid w-full flex-1 cursor-grab content-start overflow-auto pr-[var(--side-panel-inset,0px)] [&_a]:cursor-pointer [&_button]:cursor-pointer"
        style={{ gridTemplateColumns: "minmax(max-content, 1fr)" }}
      >
        {toolbar}
        {filterBar}
        {entries.map(({ day, sessions, meetings }, dayIndex) => {
          const { foldable, folded } = gridDayFold({
            dayId: day.id,
            filtering,
            empty: filtering && sessions.length + meetings.length === 0,
            defaultFolded,
            unfolded,
            openedEmpty,
          });
          return (
            <div key={day.id} className="contents">
              {foldable && (
                <DayFoldBar
                  day={day}
                  timezone={timezone}
                  folded={folded}
                  onToggle={() =>
                    filtering ? toggleEmpty(day.id) : onToggleFold(day.id)
                  }
                  noMatches={filtering}
                />
              )}
              {!folded && (
                <DayGrid
                  day={day}
                  locations={locations}
                  stickyTop={statusHeight}
                  first={dayIndex === 0}
                />
              )}
            </div>
          );
        })}
        {footer}
        {/* Room to scroll the last row and the footer out from under the stepper. */}
        {matching > 0 && <div aria-hidden className="h-16" />}
      </div>
      {matching > 0 && stepper}
    </SlotHeightContext>
  );
}
