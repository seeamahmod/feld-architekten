import { AwardsTable } from "../components/AwardsTable";
import { SectionHead } from "../components/ui";
import { awards } from "../data/awards";

export const Recognition = () => (
  <section data-section="08" className="section-y bg-mist">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <SectionHead n="08" label="Recognition" title="Awards and press for our Swiss architecture" />
      <AwardsTable awards={awards.slice(0, 5)} />
    </div>
  </section>
);
