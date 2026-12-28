import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon } from "../components/icons";
import { Frame } from "../components/Photo";
import { SectionDrawing } from "../components/SectionDrawing";
import { ConceptNote, Label } from "../components/ui";
import { awards } from "../data/awards";
import { drawings } from "../data/drawings";
import { projectBySlug, projects, type Project } from "../data/projects";
import { NotFound } from "./NotFound";

const Facts = ({ project: p }: { project: Project }) => (
  <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/16 pt-6 lg:grid-cols-4">
    {p.facts.map(([label, value]) => (
      <div key={label} className="flex flex-col gap-1.5">
        <dt className="t-mono text-stone">{label}</dt>
        <dd className="leading-[1.4] font-medium">{value}</dd>
      </div>
    ))}
  </dl>
);

/** A wide photo gets the full container; a tall one stands beside the title. */
const Opening = ({ project: p }: { project: Project }) =>
  p.shape === "wide" ? (
    <div className="wrap flex flex-col gap-10 pt-32 lg:gap-16 lg:pt-45">
      <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Label>{p.meta}</Label>
          <h1 className="t-page mt-6">{p.name}</h1>
        </div>
        <p className="t-lead text-stone lg:col-span-4">{p.lead}</p>
      </div>
      <Frame name={p.photo} alt={p.alt} ratio="3 / 2" sizes="(min-width: 1366px) 1320px, 100vw" priority />
      <Facts project={p} />
    </div>
  ) : (
    <div className="wrap grid gap-x-6 gap-y-10 pt-32 lg:grid-cols-12 lg:pt-38">
      <div className="flex flex-col justify-between gap-10 lg:col-span-7">
        <div className="lg:pt-7">
          <Label>{p.meta}</Label>
          <h1 className="t-page mt-6">{p.name}</h1>
          <p className="t-statement mt-8 max-w-[640px] lg:mt-12">{p.lead}</p>
        </div>
        <Facts project={p} />
      </div>
      <Frame name={p.photo} alt={p.alt} ratio="4 / 5" sizes="(min-width: 1366px) 536px, (min-width: 1024px) 42vw, 100vw" priority frameClass="lg:col-span-5" />
    </div>
  );

export function ProjectPage() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  if (!p) return <NotFound />;

  const won = awards.filter((a) => a.slug === p.slug);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const story = [
    ["The brief", p.brief],
    ["The site", p.site],
    ["The idea", p.idea],
  ];

  return (
    <article>
      <Opening project={p} />

      <section className="mt-18 bg-mist pt-14 lg:mt-30 lg:pt-20">
        <div className="wrap grid gap-x-6 gap-y-4 lg:grid-cols-12">
          <Label className="lg:col-span-4 lg:pt-3">Section</Label>
          <h2 className="t-h3 lg:col-span-8">{p.slope}</h2>
        </div>
        <div className="mt-6 overflow-hidden lg:mt-0">
          <SectionDrawing key={p.slug} drawing={drawings[p.slug]} title={`Section drawing of ${p.name} on its ground: ${p.slope}`} />
        </div>
      </section>

      <section className="section-y">
        <div className="wrap flex flex-col">
          <h2 className="t-mono mb-5 text-stone">About the project</h2>
          {story.map(([title, text]) => (
            <div key={title} data-reveal className="grid gap-x-6 gap-y-3 border-t border-ink/16 py-8 lg:grid-cols-12 lg:py-10">
              <h3 className="t-card lg:col-span-4">{title}</h3>
              <p className="t-lead max-w-[640px] text-stone lg:col-span-8">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-18 lg:pb-30">
        <div className="wrap grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <figure className={p.detail.photo === "skylight-hall" ? "lg:col-span-7" : "lg:col-span-5"}>
            <Frame name={p.detail.photo} alt={p.detail.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
            <figcaption className="mt-4 text-stone">{p.detail.caption}</figcaption>
          </figure>
          <div className={p.detail.photo === "skylight-hall" ? "lg:col-span-5" : "lg:col-span-6 lg:col-start-7"}>
            <h2 className="t-h3">What it is made of</h2>
            <dl className="mt-8 border-t border-ink/16">
              {p.build.map(([material, use]) => (
                <div key={material} className="flex flex-col gap-1 border-b border-ink/16 py-5">
                  <dt className="t-row">{material}</dt>
                  <dd className="text-stone">{use}</dd>
                </div>
              ))}
            </dl>
            {won.length > 0 && (
              <div className="mt-10">
                <h3 className="t-mono text-stone">Recognition</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {won.map((a) => (
                    <li key={a.title} className="flex gap-4">
                      <span className="t-mono pt-1">{a.year}</span>
                      <span className="font-medium">{a.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ConceptNote className="mt-10">Concept content: this building, its client, figures and awards are invented.</ConceptNote>
          </div>
        </div>
      </section>

      <Link to={`/projects/${next.slug}`} className="group block border-t border-ink/16 py-14 transition-colors duration-300 hover:bg-mist lg:py-20">
        <span className="wrap flex items-end justify-between gap-6">
          <span className="flex flex-col gap-4">
            <span className="t-mono text-stone">Next project</span>
            <span className="t-h2">{next.name}</span>
          </span>
          <ArrowRightIcon size={32} className="mb-2 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-2" />
        </span>
      </Link>
    </article>
  );
}
