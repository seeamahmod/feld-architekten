import { useState } from "react";
import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { ArrowRightIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Frame, Photo } from "../components/Photo";
import { services } from "../data/services";

export function ServicesPage() {
  const [active, setActive] = useState(0);
  return (
    <>
      <PageHead label="What we do" title="Eight ways to work with us" lead="The first four are our daily work. The other four are smaller. Many clients begin with one of those and stay." />
      <section aria-label="Services" className="pb-18 lg:pb-30">
        <div className="wrap grid gap-x-6 lg:grid-cols-12">
          <div aria-hidden="true" className="sticky top-24 hidden aspect-[424/560] self-start overflow-hidden rounded-feld bg-ash lg:col-span-4 lg:block">
            {services.map((s, i) => (
              <div key={s.slug} className={`absolute inset-0 transition-opacity duration-500 ${i === active ? "" : "opacity-0"}`}>
                <Photo name={s.photo} alt="" sizes="(min-width: 1366px) 424px, 33vw" />
              </div>
            ))}
          </div>
          <ul className="border-t border-ink/16 lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-ink/16" onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <Link to={`/services/${s.slug}`} className="group flex flex-col gap-5 py-7 lg:py-8">
                  <span className="contents lg:hidden">
                    <Frame name={s.photo} alt={s.alt} ratio="3 / 2" sizes="100vw" />
                  </span>
                  <span className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-3 lg:gap-x-6">
                    <span className="t-mono">{s.n}</span>
                    <span role="heading" aria-level={2} className="t-h3">
                      {s.name}
                    </span>
                    <ArrowRightIcon size={20} className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
                    <span className="col-span-2 col-start-2 max-w-[560px] text-stone">{s.short}</span>
                    <span className="t-mono col-span-2 col-start-2 text-stone">{s.time}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallBand title="Not sure which one you need? Tell us about the place first." to="/start" action="Start a project" />
    </>
  );
}
