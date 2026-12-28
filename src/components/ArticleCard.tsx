import { Link } from "react-router-dom";
import type { Article } from "../data/journal";
import { FauxLink } from "./ui";

export const ArticleCard = ({ article: a }: { article: Article }) => (
  <Link to={`/journal/${a.slug}`} className="flex h-full min-h-[270px] flex-col justify-between gap-5 rounded-feld bg-mist p-6 transition-colors duration-300 hover:bg-ash desk:min-h-[222px] desk:gap-0 desk:p-7">
    <span className="t-mono flex justify-between gap-4">
      {a.kind}
      <span className="text-stone">{a.date}</span>
    </span>
    <span className="flex flex-col gap-3">
      <span role="heading" aria-level={3} className="font-display text-[22px] leading-[1.25] font-medium tracking-[-0.02em] md:text-2xl md:leading-[30px]">
        {a.title}
      </span>
      <span className="text-stone">{a.summary}</span>
    </span>
    <FauxLink>Read article</FauxLink>
  </Link>
);
