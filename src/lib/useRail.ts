import { useCallback, useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

/** Scroll position at which each item stands on the left edge of the list. */
function offsets(el: HTMLElement) {
  const edge = parseFloat(getComputedStyle(el).paddingLeft);
  return Array.from(el.children, (child) => (child as HTMLElement).offsetLeft - edge);
}

/** Which items of a sideways list are fully in view, and whether an end is reached. Follows swipes and arrow keys too. */
export function useRail(rail: RefObject<HTMLElement | null>) {
  const [state, setState] = useState({ first: 0, last: 0, start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const read = () => {
      const x = el.scrollLeft;
      const inner = el.clientWidth - 2 * parseFloat(getComputedStyle(el).paddingLeft);
      const lefts = offsets(el);
      const first = lefts.reduce((best, left, i) => (Math.abs(left - x) < Math.abs(lefts[best] - x) ? i : best), 0);
      let last = first;
      while (last + 1 < lefts.length && lefts[last + 1] + (el.children[last + 1] as HTMLElement).offsetWidth <= lefts[first] + inner + 4) last++;
      const end = x >= el.scrollWidth - el.clientWidth - 8;
      const next = { first, last: end ? lefts.length - 1 : last, start: x < 8, end };
      setState((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    read();
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, [rail]);

  const move = useCallback(
    (step: 1 | -1) => {
      const el = rail.current!;
      const lefts = offsets(el);
      const target = step > 0 ? lefts.find((left) => left > el.scrollLeft + 8) : lefts.filter((left) => left < el.scrollLeft - 8).at(-1);
      if (target !== undefined) el.scrollTo({ left: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [rail],
  );
  return { ...state, move };
}

export type Rail = ReturnType<typeof useRail>;
