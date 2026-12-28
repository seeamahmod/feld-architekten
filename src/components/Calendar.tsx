import { useEffect, useState } from "react";
import { monthOf, type Day } from "../lib/calendar";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const arrow = "grid size-11 place-items-center rounded-feld transition-colors duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:cursor-default disabled:opacity-30";
const MONTHS = 4;

type Props = { value: string; onChange: (day: Day) => void; error?: string };

/** One month at a time. The built page does not know the date, so the days appear once the page runs. */
export function Calendar({ value, onChange, error }: Props) {
  const [offset, setOffset] = useState<number | null>(null);
  useEffect(() => {
    // Late in a month there may be no free day left: open the next one.
    setOffset(monthOf(0).days.some((d) => d.open) ? 0 : 1);
  }, []);
  const month = offset === null ? null : monthOf(offset);

  return (
    <fieldset aria-invalid={Boolean(error)} aria-describedby="day-note" className="min-w-0">
      <legend className="mb-3 font-medium">Day</legend>
      <div className={`max-w-[440px] rounded-feld border p-3 sm:p-5 ${error ? "border-ink ring-1 ring-ink" : "border-ink/24"}`}>
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="t-card pl-2">
            {month?.name ?? "\u00a0"}
          </p>
          <div className="flex gap-1">
            <button type="button" aria-label="Previous month" disabled={!offset} onClick={() => setOffset((offset ?? 0) - 1)} className={arrow}>
              <ArrowLeftIcon size={16} />
            </button>
            <button type="button" aria-label="Next month" disabled={offset === null || offset >= MONTHS} onClick={() => setOffset((offset ?? 0) + 1)} className={arrow}>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
        <div className="mt-3 grid min-h-[320px] auto-rows-min grid-cols-7 gap-1">
          {weekdays.map((d) => (
            <span key={d} aria-hidden="true" className="t-mono grid h-8 place-items-center text-stone">
              {d}
            </span>
          ))}
          {month && (
            <>
              {month.blanks > 0 && <span style={{ gridColumn: `span ${month.blanks}` }} />}
              {month.days.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  aria-label={d.label}
                  aria-pressed={value === d.key}
                  disabled={!d.open}
                  onClick={() => onChange(d)}
                  className={`h-11 min-w-0 rounded-feld font-medium transition-colors duration-200 disabled:cursor-default disabled:text-stone/45 ${value === d.key ? "bg-ink text-white" : "enabled:bg-mist enabled:hover:bg-ash"}`}
                >
                  {d.date}
                </button>
              ))}
            </>
          )}
        </div>
      </div>
      <p id="day-note" className="mt-3 text-sm font-medium empty:hidden">
        {error}
      </p>
    </fieldset>
  );
}
