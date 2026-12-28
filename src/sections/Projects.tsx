import { useRef } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectRail } from "../components/ProjectRail";
import { RailControls } from "../components/RailControls";
import { SectionHead, TextLink } from "../components/ui";
import { featured, railProjects } from "../data/projects";
import { useRail } from "../lib/useRail";

export function Projects() {
  const list = useRef<HTMLUListElement>(null);
  const rail = useRail(list);
  return (
    <section data-section="03" className="section-y">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <SectionHead
          n="03"
          label="Selected projects"
          title="Selected projects, 2019 to 2025"
          width="max-w-[600px]"
          low
          aside={<RailControls rail={rail} count={railProjects.length} what="projects" />}
          link={<TextLink to="/projects">All 46 projects</TextLink>}
        />
        <ProjectRail rail={list} projects={railProjects} />
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <ProjectCard project={featured} sizes="(min-width: 1366px) 424px, (min-width: 768px) 50vw, 100vw" />
          </div>
          <article data-reveal className="flex flex-col justify-between gap-12 rounded-feld bg-mist p-6 md:p-8 lg:col-span-8 lg:p-12">
            <div>
              <p className="t-mono">Featured · Wohnhof Kanzlei</p>
              <h3 className="t-h3 mt-6">{featured.lead}</h3>
            </div>
            <dl className="grid gap-6 lg:grid-cols-3">
              {[featured.facts[0], featured.facts[1], featured.facts[3]].map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <dt className="t-mono text-stone">{label}</dt>
                  <dd className="leading-[1.4] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <TextLink to={`/projects/${featured.slug}`}>Read the case study</TextLink>
          </article>
        </div>
      </div>
    </section>
  );
}
