import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Frame } from "../components/Photo";
import { FauxLink } from "../components/ui";
import { articles } from "../data/journal";

const [latest, ...older] = articles;

export const JournalPage = () => (
  <>
    <PageHead label="Journal" title="Notes from the site and the table" lead="We write when we have learned something. That happens about four times a year." />
    <section aria-label="Latest article" className="wrap">
      <Link to={`/journal/${latest.slug}`} className="grid gap-x-6 gap-y-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Frame name={latest.photo} alt={latest.alt} sizes="(min-width: 1366px) 872px, 100vw" priority />
        </div>
        <div className="flex flex-col justify-between gap-8 rounded-feld bg-mist p-6 lg:col-span-4 lg:p-8">
          <p className="t-mono flex justify-between gap-4">
            {latest.kind} <span className="text-stone">{latest.date}</span>
          </p>
          <div>
            <h2 className="t-h3">{latest.title}</h2>
            <p className="mt-4 text-stone">{latest.summary}</p>
          </div>
          <FauxLink>Read article</FauxLink>
        </div>
      </Link>
    </section>
    <section aria-label="More articles" className="section-y">
      <ul className="wrap">
        {older.map((a) => (
          <li key={a.slug} className="border-t border-ink/16 last:border-b">
            <Link to={`/journal/${a.slug}`} className="group grid grid-cols-[1fr_96px] items-center gap-x-6 gap-y-3 py-6 md:grid-cols-[1fr_140px] lg:grid-cols-12 lg:py-7">
              <span className="t-mono col-span-full flex gap-6 lg:col-span-3">
                <span className="w-[72px] text-stone">{a.date}</span>
                {a.kind}
              </span>
              <span className="lg:col-span-7">
                <span role="heading" aria-level={2} className="t-card">
                  <span className="link-line group-hover:bg-size-[100%_1px]">{a.title}</span>
                </span>
                <span className="mt-2 block max-w-[600px] text-stone">{a.summary}</span>
              </span>
              <span className="lg:col-span-2">
                <Frame name={a.photo} alt="" ratio="1 / 1" sizes="200px" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
    <CallBand title="Four letters a year, on building in Switzerland." to="/contact#newsletter" action="Newsletter" />
  </>
);
