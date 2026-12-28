import { useState } from "react";
import { CallBand } from "../components/CallBand";
import { ArrowUpRightIcon, CheckIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { ConceptNote, TextLink } from "../components/ui";
import { checked, papers, procedures, source, steps } from "../data/permit";

function Procedures() {
  const [id, setId] = useState(procedures[0].id);
  const now = procedures.find((p) => p.id === id)!;
  return (
    <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
      <div role="group" aria-label="What do you want to do?" className="flex flex-col gap-2 lg:col-span-5">
        {procedures.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === id}
            onClick={() => setId(p.id)}
            className={`t-row min-h-16 rounded-feld border px-5 py-4 text-left transition-colors duration-300 ${p.id === id ? "border-ink bg-ink text-white" : "border-ink/24 bg-white hover:border-ink"}`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex flex-col gap-6 rounded-feld bg-white p-6 lg:col-span-7 lg:p-10">
        <p className="t-mono text-stone">{now.german}</p>
        <p className="t-h3 lg:min-h-[93px]">{now.time}</p>
        <p className="max-w-[560px] text-stone lg:min-h-[96px]">{now.text}</p>
        <dl className="grid grid-cols-2 gap-6 border-t border-ink/16 pt-6">
          <div>
            <dt className="t-mono text-stone">Poles on the plot</dt>
            <dd className="mt-1.5 font-medium">{now.poles}</dd>
          </div>
          <div>
            <dt className="t-mono text-stone">Public display</dt>
            <dd className="mt-1.5 font-medium">{now.display}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Papers() {
  const [ready, setReady] = useState<string[]>([]);
  const toggle = (paper: string) => setReady(ready.includes(paper) ? ready.filter((r) => r !== paper) : [...ready, paper]);
  return (
    <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 data-split className="t-h2-small">
          Papers for a new house
        </h2>
        <p role="status" className="t-mono mt-6 text-stone">
          {ready.length} of {papers.length} ready
        </p>
        <p className="mt-3 max-w-[340px] text-stone">Tick what you have. The list stays on this page only and is empty when you come back.</p>
      </div>
      <ul className="border-t border-ink/16 lg:col-span-8">
        {papers.map((p) => (
          <li key={p} className="border-b border-ink/16">
            <label className="t-lead group flex min-h-14 cursor-pointer items-center gap-4 py-3.5 has-checked:text-stone has-focus-visible:outline-2 has-focus-visible:outline-ink">
              <input type="checkbox" checked={ready.includes(p)} onChange={() => toggle(p)} className="peer sr-only" />
              <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-feld border border-ink text-transparent transition-colors duration-300 peer-checked:bg-ink peer-checked:text-white">
                <CheckIcon size={14} />
              </span>
              {p}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const PermitGuidePage = () => (
  <>
    <PageHead label="Permit guide" title="The building permit in canton Zürich" lead="Eight steps from the first phone call to the first digger. With time limits, and with the German words you will meet on the forms.">
      <ConceptNote className="mt-8">{checked}</ConceptNote>
    </PageHead>

    <section className="section-y bg-mist">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <h2 data-split className="t-h2 max-w-[640px]">
          Which way is yours?
        </h2>
        <Procedures />
      </div>
    </section>

    <section className="section-y">
      <div className="wrap">
        <h2 data-split className="t-h2 max-w-[640px]">
          Step by step
        </h2>
        <ol className="mt-12 lg:mt-16">
          {steps.map((s, i) => (
            <li key={s.name} data-reveal className="grid gap-x-6 gap-y-3 border-t border-ink/16 py-7 last:border-b lg:grid-cols-12 lg:py-9">
              <p className="t-mono lg:col-span-1 lg:pt-2">{String(i + 1).padStart(2, "0")}</p>
              <div className="lg:col-span-4">
                <h3 className="t-card">{s.name}</h3>
                <p lang="de" className="mt-1 text-stone">
                  {s.german}
                </p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-stone">{s.text}</p>
                <p className="mt-3 text-sm text-stone">Who: {s.who}</p>
              </div>
              <p className="font-medium lg:col-span-3 lg:text-right">{s.time}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:justify-between">
          <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-ink pb-1.5 font-medium">
            {source.label}
            <ArrowUpRightIcon className="shrink-0" />
          </a>
          <TextLink to="/journal/building-permit-canton-zurich">Where time gets lost</TextLink>
        </div>
      </div>
    </section>

    <section className="section-y bg-mist">
      <div className="wrap">
        <Papers />
      </div>
    </section>
    <CallBand title="We can read the rules of your plot before you buy it." to="/services/plot-and-feasibility" action="Plot study" />
  </>
);
