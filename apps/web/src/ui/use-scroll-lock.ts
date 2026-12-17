import { useEffect } from "react";

let locks = 0;
let before = { overflow: "", gutter: "" };

/** Keeps the page behind a modal from scrolling; nested locks release in any order. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    if (locks++ === 0) {
      before = {
        overflow: root.style.overflow,
        gutter: root.style.scrollbarGutter,
      };
      if (window.innerWidth > root.clientWidth)
        root.style.scrollbarGutter = "stable";
    }
    root.style.overflow = "hidden";
    return () => {
      if (--locks > 0) return;
      root.style.overflow = before.overflow;
      root.style.scrollbarGutter = before.gutter;
    };
  }, [locked]);
}
