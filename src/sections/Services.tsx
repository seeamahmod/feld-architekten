import { useId, useState } from "react";
import { Fold, FoldIcon } from "../components/Fold";
import { Photo } from "../components/Photo";
import { SectionHead, Tag, TextLink } from "../components/ui";
import { services } from "../data/services";

const shown = services.slice(0, 4);

export function Services() {
  const id = useId();
  const [open, setOpen] = useState(0);
  // The photo of the last opened row stays when everything is closed.
  const [photo, setPhoto] = useState(0);
  const toggle = (i: number) => {
    setOpen(open === i ? -1 : i);
    setPhoto(i);
  };

  return (
    <section data-section="04" className="section-y lg:pt-20">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <SectionHead n="04" label="What we do" title="Four ways we work with you" />
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div data-scale className="relative aspect-[4/3] overflow-hidden rounded-feld bg-ash lg:sticky lg:top-24 lg:col-span-4 lg:aspect-auto lg:h-[560px]">
            {shown.map((s, i) => (
              <div key={s.slug} aria-hidden={i !== photo} className={`absolute inset-0 transition-opacity duration-700 ${i === photo ? "" : "opacity-0"}`}>
                <Photo name={s.photo} alt={s.alt} sizes="(min-width: 1366px) 424px, (min-width: 1024px) 33vw, 100vw" />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-8 lg:col-span-8">
            <ul className="border-t border-ink/16">
              {shown.map((s, i) => {
                const on = open === i;
                return (
                  <li key={s.slug} className="border-b border-ink/16">
                    <h3>
                      <button type="button" id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => toggle(i)} className={`flex w-full items-center gap-4 pt-6 text-left transition-[padding] duration-500 ease-out-soft lg:gap-6 lg:pt-7 ${on ? "pb-4 lg:pb-5" : "pb-6 lg:pb-7"}`}>
                        <span className="t-mono">{s.n}</span>
                        <span className={`grow font-display leading-[1.1] font-medium tracking-[-0.03em] transition-[font-size,color] duration-500 ease-out-soft hover:text-ink ${on ? "text-[28px] lg:text-[40px]" : "text-2xl text-stone lg:text-[32px]"}`}>{s.name}</span>
                        <FoldIcon open={on} />
                      </button>
                    </h3>
                    <Fold open={on} id={`${id}-a${i}`} labelledBy={`${id}-q${i}`}>
                      <div className="flex flex-col gap-4 pb-7 pl-[31px] lg:pl-13">
                        <p className="t-lead max-w-[520px] text-stone">{s.short}</p>
                        <ul className="flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <Tag key={t}>{t}</Tag>
                          ))}
                        </ul>
                      </div>
                    </Fold>
                  </li>
                );
              })}
            </ul>
            <TextLink to="/services" className="self-end">
              All {services.length} services
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
