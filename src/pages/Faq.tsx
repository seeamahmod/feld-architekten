import { CallBand } from "../components/CallBand";
import { FaqList } from "../components/FaqList";
import { PageHead } from "../components/PageHead";
import { ConceptNote } from "../components/ui";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <>
    <PageHead label="FAQ" title="Asked at almost every first visit" lead="Short answers. The long ones we give on the plot." />
    <section aria-label="Questions" className="pb-18 lg:pb-30">
      <div className="wrap flex flex-col gap-16 lg:gap-24">
        {faqGroups.map((g, i) => (
          <div key={g.title} className="grid gap-x-6 gap-y-6 lg:grid-cols-12">
            <h2 className="t-h3 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">{g.title}</h2>
            <div className="lg:col-span-8">
              <FaqList items={g.items} first={i ? -1 : 0} />
            </div>
          </div>
        ))}
        <ConceptNote>Concept content: fees, times and promises on this page belong to an invented studio and are not an offer.</ConceptNote>
      </div>
    </section>
    <CallBand title="Your question is not here?" to="/contact" action="Ask us" />
  </>
);
