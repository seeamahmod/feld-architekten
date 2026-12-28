import { PageHead } from "../components/PageHead";
import type { LegalPage as Page } from "../data/legal";

export const LegalPage = ({ page }: { page: Page }) => (
  <>
    <PageHead label="Legal" title={page.title} lead={page.intro} />
    <section aria-label={page.title} className="pb-18 lg:pb-30">
      <div className="wrap">
        {page.sections.map((s) => (
          <div key={s.title} className="grid gap-x-6 gap-y-3 border-t border-ink/16 py-8 lg:grid-cols-12">
            <h2 className="t-card lg:col-span-4">{s.title}</h2>
            <div className="max-w-[640px] text-stone lg:col-span-8">
              {s.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);
