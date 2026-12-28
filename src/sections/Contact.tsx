import { Link } from "react-router-dom";
import { ButtonLink, Label } from "../components/ui";
import { contact } from "../data/nav";

export const Contact = () => (
  <section data-section="11" className="section-y">
    <div className="wrap">
      <Label n="11">Start a project</Label>
      <h2 data-split className="mt-8 font-display text-[clamp(40px,8.33vw,120px)] leading-none font-medium tracking-[-0.05em] lg:mt-14">
        Have a site in mind?
        <br />
        <span className="text-stone">Let’s walk it together.</span>
      </h2>
      <div className="mt-10 grid gap-6 border-t border-ink/16 pt-8 sm:grid-cols-2 lg:mt-14 desk:grid-cols-4">
        {contact.map((c) => (
          <p key={c.label} className="flex flex-col gap-2">
            <span className="t-mono text-stone">{c.label}</span>
            <Link to="/contact" className="t-row w-fit">
              <span className="link-line hover:bg-size-[100%_1px]">{c.value}</span>
            </Link>
          </p>
        ))}
        <div className="flex items-end desk:justify-end">
          <ButtonLink to="/site-visit" className="max-sm:w-full">
            Book a free site visit
          </ButtonLink>
        </div>
      </div>
    </div>
  </section>
);
