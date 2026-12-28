import type { Rail } from "../lib/useRail";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

const two = (n: number) => String(n).padStart(2, "0");
const arrow = "grid size-11 place-items-center rounded-feld transition-colors duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:cursor-default disabled:opacity-30";

/** Position and arrows of a sideways list, small enough to stand beside a section label. */
export function RailControls({ rail, count, what }: { rail: Rail; count: number; what: string }) {
  const { first, last, start, end, move } = rail;
  return (
    <div className="-my-3 flex shrink-0 items-center gap-1 max-lg:-mr-3">
      <p aria-live="polite" className="t-mono mr-1 whitespace-nowrap text-stone lg:mr-2">
        <span className="sr-only">{what} </span>
        {two(first + 1)}
        {last > first && `–${two(last + 1)}`}
        <span className="max-[389px]:hidden"> / {two(count)}</span>
      </p>
      <button type="button" aria-label={`Previous ${what}`} disabled={start} onClick={() => move(-1)} className={arrow}>
        <ArrowLeftIcon size={16} />
      </button>
      <button type="button" aria-label={`Next ${what}`} disabled={end} onClick={() => move(1)} className={arrow}>
        <ArrowRightIcon size={16} />
      </button>
    </div>
  );
}
