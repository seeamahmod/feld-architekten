import { useState } from "react";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Button, ConceptNote } from "../components/ui";
import { facts, rules, texts } from "../data/press";

function CopyText({ title, words, text }: (typeof texts)[number]) {
  const [state, setState] = useState<"" | "done" | "failed">("");
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setState("done"),
      () => setState("failed"),
    );
  return (
    <li className="grid gap-x-6 gap-y-5 border-t border-ink/16 py-8 lg:grid-cols-12 lg:py-10">
      <div className="lg:col-span-4">
        <h3 className="t-card">{title}</h3>
        <p className="t-mono mt-2 text-stone">{words}</p>
      </div>
      <p className="t-lead max-w-[560px] lg:col-span-6">{text}</p>
      <div className="lg:col-span-2 lg:justify-self-end">
        <Button tone="line" arrow={false} onClick={copy} className="min-w-28 bg-white">
          <span role="status">{state === "done" ? "Copied" : state === "failed" ? "Please select" : "Copy"}</span>
        </Button>
      </div>
    </li>
  );
}

export const PressPage = () => (
  <>
    <PageHead label="Press kit" title="Facts, three texts and one logo" lead="Everything you need to write about us in ten minutes. There is no file to download here: the words can be copied, pictures come on request." />

    <section className="pb-18 lg:pb-30">
      <div className="wrap">
        <h2 className="t-mono mb-5 text-stone">Facts</h2>
        <dl className="grid gap-x-6 border-t border-ink/16 md:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[120px_1fr] items-baseline gap-4 border-b border-ink/16 py-4">
              <dt className="t-mono text-stone">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="section-y bg-mist">
      <div className="wrap">
        <h2 data-split className="t-h2">
          Words to copy
        </h2>
        <ul className="mt-12 lg:mt-16">
          {texts.map((t) => (
            <CopyText key={t.title} {...t} />
          ))}
        </ul>
      </div>
    </section>

    <section className="section-y">
      <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {["border border-ink/16", "bg-ink text-white"].map((look) => (
            <div key={look} aria-hidden="true" className={`grid aspect-[4/3] place-items-center rounded-feld ${look}`}>
              <p className="flex items-baseline gap-[0.36em] text-[34px] desk:text-[40px]">
                <span className="font-display font-medium tracking-[-0.04em]">Feld</span>
                <span className="font-mono text-[0.43em] tracking-[0.04em]">ARCHITEKTEN</span>
              </p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="t-h3">Name and logo</h2>
          <ul className="mt-6 flex flex-col gap-4 text-stone">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <ConceptNote className="mt-8">Concept content: this studio and its figures are invented.</ConceptNote>
        </div>
      </div>
    </section>
    <CallBand title="Need a picture or a quote? Laura answers." to="/contact" action="Write to us" />
  </>
);
