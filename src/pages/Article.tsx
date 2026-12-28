import { Link, useParams } from "react-router-dom";
import { ArticleCard } from "../components/ArticleCard";
import { Frame } from "../components/Photo";
import { ConceptNote, Label, TextLink } from "../components/ui";
import { articleBySlug, articles } from "../data/journal";
import { NotFound } from "./NotFound";

const idOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ArticlePage() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const more = [1, 2, 3].map((step) => articles[(articles.indexOf(a) + step) % articles.length]);

  return (
    <>
      <article>
        <header className="wrap grid gap-x-6 gap-y-10 pt-32 lg:grid-cols-12 lg:pt-38">
          <div className={`lg:pt-7 ${a.wide ? "lg:col-span-10" : "flex flex-col justify-between gap-8 lg:col-span-8"}`}>
            <div>
              <Label>
                {a.kind} · <time dateTime={a.iso}>{a.date}</time>
              </Label>
              <h1 className="t-h2 mt-6 max-w-[18ch] text-balance lg:text-[72px]">{a.title}</h1>
            </div>
            <div className={a.wide ? "mt-8" : ""}>
              <p className="t-lead max-w-[560px] text-stone">{a.summary}</p>
              <p className="mt-4 font-medium">{a.author}</p>
            </div>
          </div>
          <Frame name={a.photo} alt={a.alt} ratio={a.wide ? "16 / 9" : "4 / 5"} sizes={a.wide ? "(min-width: 1366px) 1320px, 100vw" : "(min-width: 1366px) 424px, (min-width: 1024px) 33vw, 100vw"} priority frameClass={a.wide ? "lg:col-span-12" : "lg:col-span-4"} />
        </header>

        <div className="wrap grid gap-x-6 gap-y-10 py-14 lg:grid-cols-12 lg:py-24">
          <nav aria-label="In this article" className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="t-mono text-stone">In this article</p>
            <ol className="mt-3">
              {a.sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${idOf(s.title)}`} className="link-line inline-flex min-h-10 items-center text-stone hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-[680px] flex-col gap-12 lg:col-span-8">
            {a.sections.map((s) => (
              <section key={s.title} id={idOf(s.title)} className="scroll-mt-28">
                <h2 className="t-h3">{s.title}</h2>
                {s.text.map((t) => (
                  <p key={t} className="mt-4 text-lg leading-[1.6] text-stone">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ol className="mt-6 border-t border-ink/16">
                    {s.list.map((item, i) => (
                      <li key={item} className="flex gap-6 border-b border-ink/16 py-3.5 font-medium">
                        <span className="t-mono pt-1 text-stone">{i + 1}</span>
                        {item}
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}
            <TextLink to={a.next.to}>{a.next.label}</TextLink>
            <ConceptNote>Concept content: the studio, its projects and the numbers from its own work are invented. General rules were checked in December 2026 and are not advice.</ConceptNote>
          </div>
        </div>
      </article>

      <section className="border-t border-ink/16 py-14 lg:py-20">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 className="t-h3">Read on</h2>
            <Link to="/journal" className="link-line py-2 font-medium">
              All articles
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((m, i) => (
              <li key={m.slug} className={i === 2 ? "md:max-lg:hidden" : ""}>
                <ArticleCard article={m} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
