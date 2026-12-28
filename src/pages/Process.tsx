import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { PhaseDrawing } from "../components/PhaseDrawing";
import { ConceptNote, TextLink } from "../components/ui";
import { phases, type Phase } from "../data/process";

/** Weeks in the middle of each range, to draw the whole time in one line. */
const span: [label: string, weeks: number, dark: boolean][] = [
  ["Site study", 3, true],
  ["Concept", 6, false],
  ["Permit drawings", 10, true],
  ["Authority and neighbours", 20, false],
  ["Detail and tender", 10, true],
  ["Build", 65, false],
];

const PhaseRow = ({ phase: p }: { phase: Phase }) => (
  <li id={`phase-${p.n}`} className="grid scroll-mt-24 gap-x-6 gap-y-8 border-t border-ink/16 py-10 md:grid-cols-12 lg:py-16">
    <figure className="md:col-span-5 lg:col-span-4">
      <div data-draw className="aspect-square rounded-feld bg-mist p-6">
        <PhaseDrawing n={p.n} title={`Drawing of phase ${p.n}: ${p.drawing}`} />
      </div>
      <figcaption className="mt-3 text-sm text-stone">{p.drawing}</figcaption>
    </figure>
    <div className="md:col-span-7 lg:col-span-8">
      <p className="t-mono">
        {p.n} · {p.time}
      </p>
      <h2 className="t-h2 mt-4">{p.name}</h2>
      <p className="t-lead mt-6 max-w-[640px] text-stone">{p.long}</p>
      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:mt-12">
        <div>
          <h3 className="t-mono text-stone">You get</h3>
          <ul className="mt-3 flex flex-col gap-1.5">
            {p.get.map((g) => (
              <li key={g} className="font-medium">
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="t-mono text-stone">You do</h3>
          <p className="mt-3 max-w-[340px]">{p.you}</p>
        </div>
      </div>
      <p className="t-mono mt-8 text-stone normal-case">{p.sia} in the SIA phases.</p>
    </div>
  </li>
);

export const ProcessPage = () => (
  <>
    <PageHead label="How we work" title="Five phases, one drawing that gets sharper" lead="Every phase ends with something you can hold and keep. You decide after each one if we go on." />
    <section aria-label="The five phases" className="pb-6">
      <ol className="wrap">
        {phases.map((p) => (
          <PhaseRow key={p.n} phase={p} />
        ))}
      </ol>
    </section>
    <section className="section-y bg-mist">
      <div className="wrap">
        <h2 data-split className="t-h2 max-w-[760px]">
          The same time, drawn to scale
        </h2>
        <p className="t-lead mt-6 max-w-[560px] text-stone">A house of ours takes about two to two and a half years. More than half of it is building. The permit depends on people we cannot hurry.</p>
        <ol className="mt-12 flex flex-col gap-4 lg:mt-16 lg:flex-row lg:gap-0">
          {span.map(([label, weeks, dark]) => (
            <li key={label} style={{ flexGrow: weeks }} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 lg:min-w-0 lg:basis-0 lg:grid-cols-1 lg:content-start">
              <span aria-hidden="true" style={{ width: `${Math.max(3, (weeks / 65) * 100)}%` }} className={`col-span-full h-10 lg:h-16 lg:!w-full ${dark ? "bg-ink" : "bg-stone"}`} />
              <span className="text-sm leading-[1.35] font-medium lg:pr-2 lg:[overflow-wrap:normal]">{label}</span>
              <span className="t-mono text-stone lg:whitespace-nowrap">{weeks} wk</span>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col items-start gap-8">
          <TextLink to="/permit-guide">How the permit works</TextLink>
          <ConceptNote>Concept content: average weeks of an invented studio. Your site will have its own times.</ConceptNote>
        </div>
      </div>
    </section>
    <CallBand title="Phase one starts with a walk." to="/site-visit" action="Book a site visit" />
  </>
);
