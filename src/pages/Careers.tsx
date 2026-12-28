import { CallBand } from "../components/CallBand";
import { Frame } from "../components/Photo";
import { ConceptNote, Label } from "../components/ui";
import { benefits, jobs } from "../data/careers";

export const CareersPage = () => (
  <>
    <header className="wrap grid gap-x-6 gap-y-10 pt-32 pb-18 lg:grid-cols-12 lg:pt-38 lg:pb-30">
      <div className="flex flex-col justify-between gap-10 lg:col-span-7">
        <div className="lg:pt-7">
          <Label>Careers</Label>
          <h1 className="t-page mt-6">Draw it, then go and see it built</h1>
        </div>
        <p className="t-lead max-w-[520px] text-stone">Everybody at Feld draws and everybody goes to the site. If that sounds like too much mud, we are not the right office. If not, read on.</p>
      </div>
      <Frame name="drawing-woman" alt="Architect in a white shirt drawing on plans at a wooden table" ratio="4 / 5" sizes="(min-width: 1366px) 536px, (min-width: 1024px) 42vw, 100vw" priority frameClass="lg:col-span-5" />
    </header>

    <section className="section-y bg-mist">
      <div className="wrap">
        <h2 data-split className="t-h2">
          Four open roles
        </h2>
        <ul className="mt-12 lg:mt-16">
          {jobs.map((j) => (
            <li key={j.title} className="grid gap-x-6 gap-y-4 border-t border-ink/16 py-8 lg:grid-cols-12 lg:py-10">
              <div className="lg:col-span-5">
                <h3 className="t-h3">{j.title}</h3>
                <p className="t-mono mt-3 text-stone">
                  {j.load} · {j.start}
                </p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="t-lead">{j.text}</p>
                <ul className="mt-4 flex flex-col gap-1.5 text-stone">
                  {j.bring.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <ConceptNote className="mt-4">Concept content: this studio is invented and these roles do not exist.</ConceptNote>
      </div>
    </section>

    <section className="section-y">
      <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <h2 data-split className="t-h2-small lg:col-span-4">
          How we work here
        </h2>
        <dl className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {benefits.map(([title, text]) => (
            <div key={title} className="border-t border-ink/16 pt-6">
              <dt className="t-card">{title}</dt>
              <dd className="mt-3 max-w-[360px] text-stone">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <CallBand title="Send ten pages, not fifty. And one thing you built." to="/contact" action="Write to us" />
  </>
);
