import { useEffect, useRef } from "react";
import type { Drawing } from "../data/drawings";
import { gsap, prefersReducedMotion } from "../lib/motion";

const FLAT = 300;
const WIDTH = 1320;
const HEIGHT = 420;
const STEP = WIDTH / 10;
/** The ground runs on past the drawing, for screens wider than it. */
const BEYOND = 700;

const mix = (from: number, to: number, p: number) => from + (to - from) * p;

/** Ground heights on the way from the flat field (p = 0) to the real slope (p = 1). */
const heights = (ground: number[], p: number) => ground.map((y) => mix(FLAT, y, p));

/** How fast the ground falls at one of the eleven points. */
const fall = (ys: number[], i: number) => (ys[Math.min(10, i + 1)] - ys[Math.max(0, i - 1)]) / 2;

/** A soft line through the heights, level again far outside. */
function line(ys: number[]) {
  const start = `M${-BEYOND} ${ys[0].toFixed(1)}C${-BEYOND / 2} ${ys[0].toFixed(1)} ${-STEP / 3} ${(ys[0] - fall(ys, 0) / 3).toFixed(1)} 0 ${ys[0].toFixed(1)}`;
  const end = `C${WIDTH + STEP / 3} ${(ys[10] + fall(ys, 10) / 3).toFixed(1)} ${WIDTH + BEYOND / 2} ${ys[10].toFixed(1)} ${WIDTH + BEYOND} ${ys[10].toFixed(1)}`;
  const middle = ys.slice(1).reduce((path, y, i) => {
    const x = i * STEP;
    return `${path}C${x + STEP / 3} ${(ys[i] + fall(ys, i) / 3).toFixed(1)} ${x + (STEP * 2) / 3} ${(y - fall(ys, i + 1) / 3).toFixed(1)} ${x + STEP} ${y.toFixed(1)}`;
  }, start);
  return middle + end;
}

/** Height of that same line anywhere between the points. */
function groundAt(x: number, ys: number[]) {
  const i = Math.min(9, Math.floor(x / STEP));
  const t = x / STEP - i;
  const s = 1 - t;
  return ys[i] * s ** 3 + 3 * (ys[i] + fall(ys, i) / 3) * s * s * t + 3 * (ys[i + 1] - fall(ys, i + 1) / 3) * s * t * t + ys[i + 1] * t ** 3;
}

/** A cut through hill and house. The hill rises out of a flat field, then the house sits down on it. */
export function SectionDrawing({ drawing: d, title }: { drawing: Drawing; title: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const soil = useRef<SVGPathElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const trees = useRef<SVGGElement>(null);
  const house = useRef<SVGGElement>(null);
  const marks = useRef<SVGGElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const state = { p: 0 };
    const draw = () => {
      const ys = heights(d.ground, state.p);
      const path = line(ys);
      edge.current?.setAttribute("d", path);
      soil.current?.setAttribute("d", `${path}V${HEIGHT}H${-BEYOND}Z`);
      Array.from(trees.current?.children ?? []).forEach((tree, i) => tree.setAttribute("transform", `translate(${d.trees![i][0]} ${groundAt(d.trees![i][0], ys)})`));
    };
    const ctx = gsap.context(() => {
      draw();
      gsap
        .timeline({ scrollTrigger: { trigger: svg.current, start: "top 72%", once: true } })
        .to(state, { p: 1, duration: 1.6, ease: "power2.inOut", onUpdate: draw })
        .from(house.current, { y: -90, opacity: 0, duration: 1.1, ease: "power3.out" }, 1)
        .from(marks.current!.children, { x: 16, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, 1.7);
    });
    return () => {
      ctx.revert();
      state.p = 1;
      draw();
    };
  }, [d]);

  const ys = heights(d.ground, 1);
  return (
    <svg ref={svg} role="img" aria-label={title} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="drawing relative left-1/2 block h-[320px] w-[1006px] max-w-none -translate-x-1/2 overflow-visible md:h-[420px] md:w-[1320px]" fill="none" stroke="currentColor">
      {d.water && <path d={`M${d.water.from} ${d.water.y}H${WIDTH + BEYOND}V${HEIGHT}H${d.water.from}Z`} className="fill-ink/6" stroke="none" />}
      <path ref={soil} d={`${line(ys)}V${HEIGHT}H${-BEYOND}Z`} className="fill-ash" stroke="none" />
      <path ref={edge} d={line(ys)} strokeWidth={1.5} />
      {d.water && <path d={`M${d.water.from} ${d.water.y}H${WIDTH + BEYOND}M${d.water.from + 60} ${d.water.y + 10}h120M${d.water.from + 150} ${d.water.y + 20}h90`} strokeWidth={0.75} />}
      <g ref={trees} strokeWidth={0.75}>
        {d.trees?.map(([x, r]) => (
          <g key={x} transform={`translate(${x} ${groundAt(x, ys)})`}>
            <path d={`M0 0V${-r * 2.4}`} />
            <circle cy={-r * 2.1} r={r} />
          </g>
        ))}
      </g>
      <g ref={house}>
        {d.blocks.map(([x, y, w, h, floors = 1]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={w} height={h} fill="#fff" strokeWidth={4} />
            {Array.from({ length: floors - 1 }, (_, i) => (
              <path key={i} d={`M${x} ${y + (h / floors) * (i + 1)}h${w}`} strokeWidth={2.5} />
            ))}
          </g>
        ))}
        {d.marked && <rect x={d.marked[0]} y={d.marked[1]} width={d.marked[2]} height={d.marked[3]} className="fill-ink" />}
        {d.thin?.map((t) => <path key={t.join()} d={`M${t[0]} ${t[1]}L${t[2]} ${t[3]}`} strokeWidth={1} />)}
        {d.heavy?.map((path) => <path key={path} d={path} strokeWidth={5} strokeLinejoin="round" />)}
      </g>
      <g ref={marks} strokeWidth={0.75}>
        {d.levels.map(([y, text]) => (
          <g key={text}>
            <path d={`M${d.levelX - 12} ${y}h26M${d.levelX - 5} ${y - 7}h10l-5 7z`} />
            <text x={d.levelX + 18} y={y - 4} stroke="none">
              {text}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
