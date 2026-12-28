import type { CSSProperties } from "react";
import { Photo } from "../components/Photo";
import { ButtonLink } from "../components/ui";
import { projectBySlug } from "../data/projects";

/** The four columns the photo needs start in its middle and step outwards; the others grow in order. */
const aside: Record<number, string> = { 8: "168px", 9: "56px", 10: "-56px", 11: "-168px" };

const GridLines = () => (
  <div aria-hidden="true" className="wrap pointer-events-none absolute inset-0">
    <div className="grid h-full grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12">
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className={`hero-line border-x border-ink/6 ${i > 3 ? "max-md:hidden" : ""} ${i > 7 ? "max-lg:hidden" : ""}`}
          data-aside={aside[i] ? "" : undefined}
          style={{ "--i": i, "--from": aside[i] } as CSSProperties}
        />
      ))}
    </div>
  </div>
);

export function Hero() {
  const house = projectBySlug("haus-am-hang")!;
  return (
    <section data-section="01" className="relative overflow-hidden pt-28 pb-16 lg:pt-38 lg:pb-20">
      <GridLines />
      <div className="wrap relative grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="t-mono">
            <span className="mr-[2ch]">(01)</span>Architecture and interiors · Zürich · since 2011
          </p>
          <div className="@container mt-8 lg:mt-14">
            <h1 className="hero-title font-display leading-[1.0435] font-medium tracking-[-0.04em] whitespace-nowrap">
              <span className="block">Quiet architecture </span>
              <span className="hero-row-2 block pl-(--step)">for lake, city </span>
              <span className="hero-row-3 block pl-[calc(var(--step)*2)]">and mountain.</span>
            </h1>
          </div>
          <div className="hero-after mt-9 grid gap-x-6 gap-y-8 md:grid-cols-2 md:items-end lg:mt-14">
            <p className="t-lead text-stone max-md:max-w-[440px]">Houses, schools and housing across Switzerland, designed around light, slope and the people who live there.</p>
            <div className="flex flex-wrap gap-3 lg:flex-nowrap">
              <ButtonLink to="/projects" className="max-sm:grow whitespace-nowrap lg:max-desk:px-4">
                View projects
              </ButtonLink>
              <ButtonLink to="/site-visit" tone="line" className="max-sm:grow whitespace-nowrap bg-white lg:max-desk:px-4">
                Book a site visit
              </ButtonLink>
            </div>
          </div>
        </div>
        <figure data-drift="48" className="lg:col-span-4">
          <div className="hero-photo relative aspect-square overflow-hidden rounded-feld bg-ash sm:aspect-[4/3] lg:aspect-[424/600]">
            <Photo name={house.photo} alt={house.alt} sizes="(min-width: 1366px) 424px, (min-width: 1024px) 33vw, 100vw" priority />
          </div>
          <figcaption className="t-mono mt-3 flex justify-between gap-4">
            Haus am Hang <span className="text-stone">Rüschlikon, 2024</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
