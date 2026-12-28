import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Frame } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { partners, team } from "../data/team";

export const TeamPage = () => (
  <>
    <PageHead label="Partners and team" title="Two partners, 22 colleagues" lead="One of the partners leads your project. One project architect works with you every day. Both names stay the same until the handover." />

    <section className="pb-18 lg:pb-30">
      <div className="wrap flex flex-col gap-16 lg:gap-24">
        <h2 className="t-mono -mb-11 text-stone lg:-mb-19">Partners</h2>
        {partners.map((p, i) => (
          <article key={p.name} id={p.name.split(" ")[0].toLowerCase()} className="grid items-end gap-x-6 gap-y-8 md:grid-cols-12">
            <div className={`md:col-span-6 lg:col-span-5 ${i % 2 ? "md:order-2 lg:col-start-8" : ""}`}>
              <Frame name={p.photo} alt={p.alt} ratio="4 / 5" sizes="(min-width: 1366px) 536px, (min-width: 768px) 50vw, 100vw" priority={i === 0} />
            </div>
            <div className={`flex flex-col gap-5 md:col-span-6 ${i % 2 ? "lg:col-start-1" : "lg:col-start-7"}`}>
              <p className="t-mono text-stone">{p.role}</p>
              <h3 className="t-h2">{p.name}</h3>
              <p className="t-statement mt-2">{p.quote}</p>
              {p.bio.map((text) => (
                <p key={text} className="max-w-[520px] text-stone">
                  {text}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="section-y bg-mist">
      <div className="wrap">
        <h2 data-split className="t-h2 max-w-[640px]">
          Everybody by name
        </h2>
        <div className="mt-12 lg:mt-16">
          {team.map((g) => (
            <div key={g.group} className="grid gap-x-6 gap-y-6 border-t border-ink/16 py-8 lg:grid-cols-12 lg:py-10">
              <h3 className="t-card lg:col-span-4">{g.group}</h3>
              <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {g.people.map(([name, role]) => (
                  <li key={name}>
                    <p className="font-medium">{name}</p>
                    <p className="text-stone">{role}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ConceptNote className="mt-6">Concept content: the people on this page are invented. The portraits show nobody who works in a real office of this name.</ConceptNote>
      </div>
    </section>

    <CallBand title="Four places at the long table are free." to="/careers" action="See open roles" />
  </>
);
