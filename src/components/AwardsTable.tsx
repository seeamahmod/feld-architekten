import { Link } from "react-router-dom";
import type { Award } from "../data/awards";
import { projectBySlug } from "../data/projects";
import { ArrowUpRightIcon } from "./icons";

const columns = "lg:grid lg:grid-cols-[200fr_424fr_424fr_200fr] lg:gap-6";

/** Four columns on wide screens, a stacked list below. Each row leads to its project. */
export const AwardsTable = ({ awards }: { awards: Award[] }) => (
  <div className="border-t border-ink/16">
    <p aria-hidden="true" className={`t-mono hidden border-b border-ink/16 py-4 text-stone ${columns}`}>
      <span>Year</span>
      <span>Award</span>
      <span>Project</span>
      <span>Place</span>
    </p>
    <ul data-stagger>
      {awards.map((a) => {
        const p = projectBySlug(a.slug)!;
        return (
          <li key={a.title}>
            <Link to={`/projects/${p.slug}`} className={`group relative flex flex-col gap-2 border-b border-ink/16 py-5 pr-10 lg:items-center lg:py-6 lg:pr-0 ${columns}`}>
              <span className="t-mono">{a.year}</span>
              <span className="t-row">{a.title}</span>
              <span className="leading-[1.4]">{p.name}</span>
              <span className="flex items-center justify-between leading-[1.4] text-stone">
                {p.place}
                <ArrowUpRightIcon className="text-ink transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-lg:absolute max-lg:top-5 max-lg:right-0" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);
