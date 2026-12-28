import { Link } from "react-router-dom";
import { AwardsTable } from "../components/AwardsTable";
import { CallBand } from "../components/CallBand";
import { Frame } from "../components/Photo";
import { ConceptNote, Label, SectionHead, TextLink } from "../components/ui";
import { awards } from "../data/awards";
import { cantons, projects } from "../data/projects";

const beliefs = [
  ["Light", "We draw the sun before we draw the walls. Where it stands in January decides where the table goes. A room with light from two sides needs no decoration."],
  ["Slope", "Flat ground is rare in this country. We do not move a hill to fit a plan. We turn the plan until the hill agrees, and we save the money for the roof."],
  ["People", "We ask how you live on a bad day. Where do wet coats go, who gets up first, who cannot sleep. A house that works on a bad day is good on all the others."],
];

export const StudioPage = () => (
  <>
    <header className="pt-32 pb-12 lg:pt-45 lg:pb-20">
      <div className="wrap">
        <Label>Studio</Label>
        <h1 className="t-page mt-6 max-w-[17ch]">A field, and one square of a grid</h1>
        <div className="mt-10 grid gap-x-6 gap-y-6 lg:mt-16 lg:grid-cols-12">
          <p className="t-statement lg:col-span-8">Feld means both. We like the open ground and we like the order drawn on it. Most of our work happens between the two.</p>
          <p className="self-end text-stone lg:col-span-4">24 people work in one long room in Zürich Kreis 4, with the model shop at the entrance and the kitchen at the end. We are as large as we want to be.</p>
        </div>
      </div>
    </header>

    <section aria-label="The studio in Kreis 4" className="wrap">
      <figure>
        <Frame name="studio-table" alt="Three architects talking around a table of white and wooden models" ratio="16 / 9" sizes="(min-width: 1366px) 1320px, 100vw" priority />
        <figcaption className="t-mono mt-3 text-stone">Thursday, four o’clock: all models on one table</figcaption>
      </figure>
    </section>

    <section className="section-y">
      <div className="wrap">
        <h2 className="t-mono mb-5 text-stone">What we believe</h2>
        {beliefs.map(([title, text], i) => (
          <div key={title} data-reveal className="grid gap-x-6 gap-y-3 border-t border-ink/16 py-8 lg:grid-cols-12 lg:py-12">
            {/* The stairs of the headline on the home page, now as a list */}
            <h3 className={`t-h2 lg:col-span-6 ${["", "lg:pl-12", "lg:pl-24"][i]}`}>{title}</h3>
            <p className="t-lead text-stone lg:col-span-5 lg:col-start-8">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="section-y bg-mist">
      <div className="wrap grid gap-x-6 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Frame name="concrete-model" alt="Concrete model of a house on drawings, with a compass and an open notebook" sizes="(min-width: 1024px) 42vw, 100vw" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 data-split className="t-h2-small">
            Six cantons, two hours by train
          </h2>
          <p className="t-lead mt-6 max-w-[520px] text-stone">We only build where we can stand on the site every week. That has kept our map small.</p>
          <dl className="mt-8 border-t border-ink/16">
            {cantons.map((c) => (
              <div key={c} className="grid gap-x-6 gap-y-1 border-b border-ink/16 py-4 sm:grid-cols-[1fr_2fr]">
                <dt className="font-medium">{c}</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {projects
                    .filter((p) => p.canton === c)
                    .map((p) => (
                      <Link key={p.slug} to={`/projects/${p.slug}`} className="link-line py-1 text-stone hover:text-ink">
                        {p.name}
                      </Link>
                    ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <section id="awards" className="section-y">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <SectionHead label="Recognition" title="Eleven awards in seven years" link={<TextLink to="/press">Press kit</TextLink>} />
        <AwardsTable awards={awards} />
        <ConceptNote>Concept content: the awards, buildings and figures on this page are invented.</ConceptNote>
      </div>
    </section>

    <CallBand title="Twenty-two more people work here. Most of them can explain a drain." to="/team" action="Meet the team" />
  </>
);
