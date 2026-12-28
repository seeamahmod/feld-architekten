import { Link, useParams } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { Frame } from "../components/Photo";
import { ProjectCard } from "../components/ProjectCard";
import { Label, Tag } from "../components/ui";
import { projectBySlug } from "../data/projects";
import { serviceBySlug, services } from "../data/services";
import { NotFound } from "./NotFound";

export function ServicePage() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const others = [1, 2, 3].map((step) => services[(services.indexOf(s) + step) % services.length]);

  return (
    <>
      <header className="wrap grid gap-x-6 gap-y-10 pt-32 pb-18 lg:grid-cols-12 lg:pt-38 lg:pb-30">
        <Frame name={s.photo} alt={s.alt} ratio="4 / 5" sizes="(min-width: 1366px) 424px, (min-width: 1024px) 33vw, 100vw" priority frameClass="max-lg:order-2 max-lg:!aspect-[4/3] lg:col-span-4" />
        <div className="flex flex-col justify-between gap-10 lg:col-span-8">
          <div className="lg:pt-7">
            <Label>
              {s.n} · {s.name}
            </Label>
            <h1 className="t-h2 mt-6 max-w-[14ch] lg:text-[72px]">{s.title}</h1>
          </div>
          <div className="flex flex-col gap-6">
            <p className="t-lead max-w-[560px] text-stone">{s.intro}</p>
            <ul className="flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section className="section-y bg-mist">
        <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <h2 data-split className="t-h2-small lg:col-span-4">
            How we go about it
          </h2>
          <ol className="grid gap-x-6 sm:grid-cols-2 lg:col-span-8">
            {s.steps.map(([title, text], i) => (
              <li key={title} className="border-t border-ink/16 pt-6 pb-10">
                <p className="t-mono text-stone">0{i + 1}</p>
                <h3 className="t-card mt-4">{title}</h3>
                <p className="mt-2 max-w-[360px] text-stone">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="t-h3">Good for you if</h2>
            <ul className="mt-6 border-t border-ink/16">
              {s.fits.map((f) => (
                <li key={f} className="t-lead border-b border-ink/16 py-4">
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[520px] text-stone">{s.not}</p>
          </div>
          <dl className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <div className="border-t border-ink/16 pt-6">
              <dt className="t-mono text-stone">Time</dt>
              <dd className="t-h3 mt-3">{s.time}</dd>
            </div>
            <div className="border-t border-ink/16 pt-6">
              <dt className="t-mono text-stone">Fee</dt>
              <dd className="t-h3 mt-3">{s.fee}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pb-18 lg:pb-30">
        <div className="wrap">
          <h2 className="t-h3">Seen in these projects</h2>
          {/* Each card grows with the proportion of its photo, so all photos in the row are equally high. */}
          <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 md:items-end lg:flex lg:items-start">
            {s.projects.map(projectBySlug).map((p) => (
              <div key={p!.slug} className={p!.shape === "wide" ? "min-w-0 lg:max-w-[872px] lg:basis-0 lg:grow-[872]" : "min-w-0 lg:max-w-[424px] lg:basis-0 lg:grow-[424]"}>
                <ProjectCard project={p!} sizes="(min-width: 1366px) 872px, (min-width: 768px) 60vw, 100vw" />
              </div>
            ))}
          </div>
          <nav aria-label="Other services" className="mt-16 flex flex-col border-t border-ink/16 lg:mt-24">
            {others.map((o) => (
              <Link key={o.slug} to={`/services/${o.slug}`} className="t-row flex min-h-14 items-center gap-6 border-b border-ink/16 py-3 text-stone transition-colors duration-300 hover:text-ink">
                <span className="t-mono text-ink">{o.n}</span>
                {o.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <CallBand title="One hour on site tells us more than ten emails." to="/site-visit" action="Book a site visit" />
    </>
  );
}
