import { type RefObject, useEffect } from "react";

// Width without the scrollbar, for rows pinned to the visible area. Not `cqw`:
// Chromium drops the scrollbar of a scroller that is a size container.
export function useScrollerWidth(
  scrollerRef: RefObject<HTMLElement | null>,
  view: string
) {
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || typeof ResizeObserver === "undefined") return;
    const measure = () =>
      scroller.style.setProperty(
        "--scroller-width",
        `${scroller.clientWidth}px`
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [scrollerRef, view]);
}
