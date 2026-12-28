import { PartnerCard } from "../components/PartnerCard";
import { ButtonLink, Label } from "../components/ui";
import { partners } from "../data/team";

export const Partners = () => (
  <section data-section="07" className="section-y">
    <div className="wrap grid gap-x-6 gap-y-12 lg:grid-cols-3">
      <div className="flex flex-col items-start gap-6 lg:gap-7">
        <Label n="07">Partners</Label>
        <h2 data-split className="t-h2-small max-desk:text-balance">
          Two partners who still draw every project
        </h2>
        <p className="t-lead max-w-[424px] text-stone">Anna and Marco met at ETH Zürich in 2004. Every project at Feld has one of them as lead architect, from first visit to final handover.</p>
        <ButtonLink to="/team" tone="line">
          Meet the full team
        </ButtonLink>
      </div>
      <div data-stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:col-span-2">
        {partners.map((p) => (
          <PartnerCard key={p.name} partner={p} />
        ))}
      </div>
    </div>
  </section>
);
