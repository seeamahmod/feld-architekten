import { Timeline } from "../components/Timeline";
import { SectionHead } from "../components/ui";

export const Process = () => (
  <section data-section="05" className="section-y bg-mist">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <SectionHead n="05" label="How we work" title="From first site visit to handover in five phases" width="max-w-[760px]" />
      <Timeline />
    </div>
  </section>
);
