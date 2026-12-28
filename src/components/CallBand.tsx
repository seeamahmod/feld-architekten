import { ButtonLink } from "./ui";

/** Quiet last line of an inner page. */
export const CallBand = ({ title, to, action }: { title: string; to: string; action: string }) => (
  <section className="border-t border-ink/16 py-14 lg:py-20">
    <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
      <h2 className="t-h3 max-w-[640px] text-balance">{title}</h2>
      <ButtonLink to={to} className="shrink-0">
        {action}
      </ButtonLink>
    </div>
  </section>
);
