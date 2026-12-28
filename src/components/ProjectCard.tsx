import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { Photo } from "./Photo";

const ratios = { wide: "872 / 560", tall: "424 / 560" };

/** Photo with number, name and place. The width comes from outside, the height from the shape. */
export const ProjectCard = ({ project: p, sizes }: { project: Project; sizes: string }) => (
  <Link to={`/projects/${p.slug}`} className="group flex flex-col gap-4">
    <span data-scale className="relative block overflow-hidden rounded-feld bg-ash" style={{ aspectRatio: ratios[p.shape] }}>
      <Photo name={p.photo} alt={p.alt} sizes={sizes} />
    </span>
    <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <span className="flex items-center gap-3 md:gap-4">
        <span className="t-mono">{p.n}</span>
        <span className="t-card whitespace-nowrap max-lg:text-xl">
          <span className="link-line group-hover:bg-size-[100%_1px]">{p.name}</span>
        </span>
      </span>
      <span className="t-mono text-stone">{p.meta}</span>
    </span>
  </Link>
);
