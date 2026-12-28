import { useId, useState } from "react";
import type { Question } from "../data/faq";
import { Fold, FoldIcon } from "./Fold";

/** Questions between thin lines; one can be open at a time. */
export function FaqList({ items, first = 0 }: { items: readonly Question[]; first?: number }) {
  const id = useId();
  const [open, setOpen] = useState(first);
  return (
    <ul className="border-t border-ink/16">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className="border-b border-ink/16">
            <h3>
              <button type="button" id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => setOpen(on ? -1 : i)} className={`flex w-full items-center justify-between gap-6 pt-6 text-left font-display text-[21px] leading-[1.25] font-medium tracking-[-0.02em] transition-[padding] duration-500 ease-out-soft lg:pt-7 lg:text-2xl ${on ? "pb-3 lg:pb-4" : "pb-6 lg:pb-7"}`}>
                {item.q}
                <FoldIcon open={on} />
              </button>
            </h3>
            <Fold open={on} id={`${id}-a${i}`} labelledBy={`${id}-q${i}`}>
              <p className="t-lead max-w-[640px] pb-7 text-stone">{item.a}</p>
            </Fold>
          </li>
        );
      })}
    </ul>
  );
}
