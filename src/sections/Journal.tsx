import { useRef } from "react";
import { ArticleCard } from "../components/ArticleCard";
import { RailControls } from "../components/RailControls";
import { SectionHead, TextLink } from "../components/ui";
import { articles } from "../data/journal";
import { useRail } from "../lib/useRail";

export function Journal() {
  const list = useRef<HTMLUListElement>(null);
  const rail = useRail(list);
  return (
    <section data-section="09" className="section-y">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <SectionHead
          n="09"
          label="Journal"
          title="Notes on building in Switzerland"
          aside={<RailControls rail={rail} count={articles.length} what="articles" />}
          link={<TextLink to="/journal">All articles</TextLink>}
        />
        <ul ref={list} tabIndex={0} aria-label="Articles, scroll sideways" className="rail -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10 desk:mx-0 desk:scroll-px-0 desk:px-0">
          {articles.map((a) => (
            <li key={a.slug} className="w-[84%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] desk:w-[calc((100%-48px)/3)]">
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
