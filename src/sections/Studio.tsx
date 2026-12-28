import { Label } from "../components/ui";

const counts = [
  ["46", "built projects since 2011"],
  ["24", "architects and designers"],
  ["6", "Swiss cantons we build in"],
  ["11", "national design awards"],
];

export const Studio = () => (
  <section data-section="02" className="section-y bg-mist">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <div className="grid gap-6 lg:grid-cols-12">
        <Label n="02" className="lg:col-span-4">
          The studio
        </Label>
        <h2 data-split="scrub" className="t-statement lg:col-span-8">
          Feld is 24 architects and interior designers in Zürich Kreis 4. Since 2011 we have built homes, schools and housing across six cantons, always starting with the light, the slope and the people who will live there.
        </h2>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {counts.map(([n, text]) => (
          <div key={text} className="flex flex-col-reverse justify-end gap-3 border-t border-ink/16 pt-6">
            <dt className="leading-[22px] text-stone">{text}</dt>
            <dd data-count className="font-display text-[56px] leading-none font-medium tracking-[-0.04em] lg:text-[72px]">
              {n}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
