import type { RefObject } from "react";
import type { Project } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

/** Wide and narrow photos in turn: any two neighbours fill the container exactly, as in the first row of the design. */
export const ProjectRail = ({ rail, projects }: { rail: RefObject<HTMLUListElement | null>; projects: Project[] }) => (
  <ul ref={rail} tabIndex={0} aria-label="Projects, scroll sideways" className="rail -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10 desk:mx-0 desk:scroll-px-0 desk:px-0">
    {projects.map((p) => (
      <li key={p.slug} className={`shrink-0 snap-start ${p.shape === "wide" ? "w-[88%] md:w-[calc((100%-24px)*0.67284)]" : "w-[56%] md:w-[calc((100%-24px)*0.32716)]"}`}>
        <ProjectCard project={p} sizes={p.shape === "wide" ? "(min-width: 1366px) 872px, 88vw" : "(min-width: 1366px) 424px, 56vw"} />
      </li>
    ))}
  </ul>
);
