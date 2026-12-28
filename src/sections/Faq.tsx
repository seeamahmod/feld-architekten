import { FaqList } from "../components/FaqList";
import { Label } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Faq = () => (
  <section data-section="10" className="section-y bg-mist">
    <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
      <div className="flex flex-col gap-6 lg:col-span-4 lg:gap-7">
        <Label n="10">FAQ</Label>
        <h2 data-split className="t-h2-small max-desk:text-balance">
          Questions clients ask us first
        </h2>
      </div>
      <div className="lg:col-span-8">
        <FaqList items={homeFaq} />
      </div>
    </div>
  </section>
);
