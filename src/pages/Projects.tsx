import { useState } from "react";
import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { ArrowRightIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Frame } from "../components/Photo";
import { Button, ConceptNote } from "../components/ui";
import { cantons, materials, projects, types, type Project } from "../data/projects";

const filters = [
  { key: "type", label: "Type", options: types },
  { key: "canton", label: "Canton", options: cantons },
  { key: "material", label: "Main material", options: materials },
] as const;

const none = { type: "", canton: "", material: "" };

const chip = "min-h-11 rounded-feld border px-4 text-[15px] leading-tight font-medium transition-colors duration-300";

const Row = ({ project: p }: { project: Project }) => (
  <li className="border-t border-ink/16">
    <Link to={`/projects/${p.slug}`} className="group grid items-end gap-x-6 gap-y-6 py-8 md:grid-cols-12 lg:py-10">
      <div className={p.shape === "wide" ? "md:col-span-6" : "md:col-span-6 lg:col-span-4"}>
        <Frame name={p.photo} alt={p.alt} ratio={p.shape === "wide" ? "3 / 2" : "4 / 5"} sizes={p.shape === "wide" ? "(min-width: 768px) 648px, 100vw" : "(min-width: 1024px) 424px, (min-width: 768px) 50vw, 100vw"} />
      </div>
      <div className="flex flex-col gap-5 md:col-span-6 lg:col-start-7 lg:gap-8">
        <p className="t-mono flex justify-between gap-4">
          {p.n}
          <span className="text-stone">{p.meta}</span>
        </p>
        <h2 className="t-h3">{p.name}</h2>
        <p className="max-w-[460px] text-stone">{p.lead}</p>
        <p className="t-mono flex items-center justify-between gap-4">
          {p.material}
          <ArrowRightIcon size={20} className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
        </p>
      </div>
    </Link>
  </li>
);

export function ProjectsPage() {
  const [chosen, setChosen] = useState(none);
  const shown = projects.filter((p) => filters.every(({ key }) => !chosen[key] || p[key] === chosen[key]));
  const active = Object.values(chosen).some(Boolean);

  return (
    <>
      <PageHead label="Projects" title="Ten of 46 projects" lead="We have finished 46 buildings and interiors since 2011. This is a selection from 2019 to 2025. If you want to see one of the others, ask us and we take you there." />
      <section aria-label="Filter projects" className="pb-12 lg:pb-16">
        <div className="wrap flex flex-col gap-6">
          {filters.map(({ key, label, options }) => (
            <div key={key} role="group" aria-label={label} className="grid gap-x-6 gap-y-3 lg:grid-cols-12 lg:items-center">
              <p className="t-mono text-stone lg:col-span-4">{label}</p>
              <div className="flex flex-wrap gap-2 lg:col-span-8">
                {["", ...options].map((o) => {
                  const on = chosen[key] === o;
                  return (
                    <button key={o} type="button" aria-pressed={on} onClick={() => setChosen({ ...chosen, [key]: o })} className={`${chip} ${on ? "border-ink bg-ink text-white" : "border-ink/24 hover:border-ink"}`}>
                      {o || "All"}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="Projects" className="pb-18 lg:pb-30">
        <div className="wrap">
          <div className="flex min-h-13 flex-wrap items-center justify-between gap-4 pb-4">
            <p role="status" className="t-mono">
              {shown.length} {shown.length === 1 ? "project" : "projects"}
            </p>
            {active && (
              <Button tone="line" arrow={false} onClick={() => setChosen(none)}>
                Clear filters
              </Button>
            )}
          </div>
          {shown.length ? (
            <ul>
              {shown.map((p) => (
                <Row key={p.slug} project={p} />
              ))}
            </ul>
          ) : (
            <div className="border-t border-ink/16 py-16">
              <p className="t-h3 max-w-[560px]">Nothing in this selection. One of the other 36 may fit.</p>
              <p className="mt-4 text-stone">Take one filter away, or ask us directly.</p>
            </div>
          )}
          <ConceptNote className="mt-10">Concept content: the buildings, clients and figures on this page are invented.</ConceptNote>
        </div>
      </section>
      <CallBand title="Have a site that nobody wants to build on?" to="/start" action="Start a project" />
    </>
  );
}
