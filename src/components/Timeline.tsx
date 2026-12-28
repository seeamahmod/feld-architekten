import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { phases } from "../data/process";
import { prefersReducedMotion, ScrollTrigger } from "../lib/motion";

/** Five phases on one line. A dot walks along it with the scroll and leaves the line filled behind it. */
export function Timeline() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current!;
    if (prefersReducedMotion()) return;
    const set = (p: number) => el.style.setProperty("--p", p.toFixed(3));
    const sideways = () => el.scrollWidth > el.clientWidth + 8;
    const onScroll = () => sideways() && set((el.scrollLeft / (el.scrollWidth - el.clientWidth)) * phases.length);
    el.addEventListener("scroll", onScroll, { passive: true });
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      end: "top 22%",
      onUpdate: (self) => !sideways() && set(self.progress * phases.length),
    });
    return () => {
      el.removeEventListener("scroll", onScroll);
      trigger.kill();
    };
  }, []);

  return (
    <ol ref={list} tabIndex={0} aria-label="The five phases" className="rail -mx-5 flex snap-x scroll-px-5 gap-6 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10 desk:mx-0 desk:px-0">
      {phases.map((p, i) => (
        <li key={p.n} style={{ "--i": i, "--first": i ? 0 : 1 } as CSSProperties} className="w-[250px] shrink-0 snap-start desk:w-auto desk:shrink desk:grow desk:basis-0">
          <Link to={`/process#phase-${p.n}`} className="group flex flex-col">
            <span aria-hidden="true" className="flex h-3 items-center">
              <span className="relative size-3 shrink-0 rounded-full border border-ink">
                <span className="phase-dot absolute -inset-px rounded-full bg-ink" />
              </span>
              <span className="relative h-px grow bg-ink/24">
                <span className="phase-fill absolute inset-0 bg-ink" />
                <span className="phase-walker absolute -top-[3px] size-[7px] rounded-full bg-ink" />
              </span>
            </span>
            <span className="t-mono mt-5">
              {p.n} · {p.time}
            </span>
            <span role="heading" aria-level={3} className="t-card mt-5">
              <span className="link-line group-hover:bg-size-[100%_1px]">{p.name}</span>
            </span>
            <span className="mt-5 text-stone">{p.text}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
