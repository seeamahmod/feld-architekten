import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { PhaseDrawing } from "../components/PhaseDrawing";
import { ConceptNote, TextLink } from "../components/ui";
import { phases, type Phase } from "../data/process";

/** Weeks in the middle of each range, to draw the whole time in one line. */
const span: [label: string, weeks: number][] = [
  ["Site study", 3],
  ["Concept", 6],
  ["Permit drawings", 10],
  ["Permit decision", 20],
  ["Detail and tender", 10],
  ["Build", 65],
];
const OTHERS = ["Permit decision"];
const before = (i: number) => span.slice(0, i).reduce((sum, [, weeks]) => sum + weeks, 0);
const total = before(span.length);

const PhaseRow = ({ phase: p }: { phase: Phase }) => (
  <li id={`phase-${p.n}`} className="grid scroll-mt-6 gap-x-6 gap-y-8 border-t border-ink/16 py-10 md:grid-cols-12 lg:py-16">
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
        <ol className="mt-12 border-t border-ink/16 lg:mt-16">
          {span.map(([label, weeks], i) => (
            <li key={label} className="grid items-center gap-x-6 gap-y-2 border-b border-ink/16 py-4 md:grid-cols-[200px_1fr]">
              <p className="flex items-baseline justify-between gap-4 font-medium">
                {label} <span className="t-mono text-stone">{weeks} wk</span>
              </p>
              <span aria-hidden="true" className="block h-3">
                <span style={{ marginLeft: `${(before(i) / total) * 100}%`, width: `${(weeks / total) * 100}%` }} className={`block h-full ${OTHERS.includes(label) ? "border border-ink" : "bg-ink"}`} />
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-stone">Black: our work. White: the time the authority and the neighbours take.</p>
        <div className="mt-12 flex flex-col items-start gap-8">
          <TextLink to="/permit-guide">How the permit works</TextLink>
          <ConceptNote>Concept content: average weeks of an invented studio. Your site will have its own times.</ConceptNote>
        </div>
      </div>
    </section>
    <CallBand title="Phase one starts with a walk." to="/site-visit" action="Book a site visit" />
  </>
);
