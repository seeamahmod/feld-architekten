import { useEffect, useRef, useState, type FormEvent } from "react";
import { Choices, FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Button } from "../components/ui";
import { useForm } from "../lib/useForm";
import { checkEmail, checkName, need, type Errors } from "../lib/validate";

const empty = { kind: "", place: "", site: "", ground: "", size: "", budget: "", begin: "", name: "", email: "", note: "" };
type Values = typeof empty;

const kinds = ["A new house", "Homes for many", "A school or public building", "A renovation", "I do not know yet"];
const sites = ["Yes, it is ours", "We are about to buy", "Still looking"];
const grounds = ["Flat", "A gentle slope", "Steep", "By the water", "In the city"];
const sizes = ["Up to 100 m²", "100 to 250 m²", "250 to 1,000 m²", "More than 1,000 m²", "Not sure yet"];
const budgets = ["Up to CHF 800,000", "CHF 0.8 to 1.5 million", "CHF 1.5 to 3 million", "More than CHF 3 million", "Not sure yet"];
const begins = ["As soon as possible", "Within a year", "In one to two years", "Just thinking"];

const steps: { name: string; check: (v: Values) => Errors<Values> }[] = [
  { name: "What", check: (v) => ({ kind: need(v.kind, "Please choose one. You can change it later.") }) },
  { name: "Where", check: (v) => ({ place: need(v.place, "The town or village is enough."), site: need(v.site, "Please choose one.") }) },
  { name: "How much", check: (v) => ({ size: need(v.size, "Please choose a size, or “Not sure yet”."), budget: need(v.budget, "Please choose a range, or “Not sure yet”."), begin: need(v.begin, "Please choose a start.") }) },
  { name: "Who", check: (v) => ({ name: checkName(v.name), email: checkEmail(v.email) }) },
];

export function StartPage() {
  const { form, values: v, field, passes, done, finish, reset } = useForm(empty);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const last = step === steps.length - 1;

  // After a step the reader continues at its heading.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!passes(steps[step].check(v))) return;
    if (last) finish();
    else go(step + 1);
  };
  const again = () => {
    reset();
    setStep(0);
  };

  const summary = [
    ["Project", v.kind],
    ["Place", [v.place.trim(), v.ground].filter(Boolean).join(", ")],
    ["Site", v.site],
    ["Size", v.size],
    ["Budget", v.budget],
    ["Start", v.begin],
  ];

  return (
    <>
      <PageHead label="Start a project" title="Four short questions" lead="It takes about two minutes. You can go back at any time." />
      <section aria-label="Project brief" className="pb-18 lg:pb-30">
        <div className="wrap">
          {done ? (
            <div className="grid gap-x-6 gap-y-10 border-t border-ink/16 pt-10 lg:grid-cols-12 lg:pt-14">
              <div className="lg:col-span-7">
                <FormResult title={`Thank you, ${v.name.trim().split(" ")[0]}.`} resetLabel="Start again" onReset={again}>
                  <p>On a live site Anna or Marco would read this today and call you within two working days to find a time for the first walk.</p>
                </FormResult>
              </div>
              <dl className="h-fit rounded-feld bg-mist p-6 lg:col-span-5 lg:p-8">
                {summary.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-b border-ink/16 py-3 last:border-0">
                    <dt className="t-mono text-stone">{label}</dt>
                    <dd className="min-w-0 font-medium break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <>
              <ol className="grid grid-cols-4 gap-2 md:gap-6">
                {steps.map((s, i) => (
                  <li key={s.name} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-3">
                    <span aria-hidden="true" className="relative h-1 bg-ash">
                      <span className={`absolute inset-0 origin-left bg-ink transition-transform duration-700 ease-out-soft ${i <= step ? "" : "scale-x-0"}`} />
                    </span>
                    <span className={`t-mono ${i === step ? "" : "text-stone"}`}>
                      <span className="max-sm:sr-only">0{i + 1} </span>
                      {s.name}
                    </span>
                  </li>
                ))}
              </ol>
              <form ref={form} noValidate onSubmit={submit} className="mt-10 grid gap-x-6 gap-y-8 lg:mt-16 lg:grid-cols-12">
                <h2 ref={heading} tabIndex={-1} className="t-h3 outline-none lg:col-span-4">
                  {["What do you want to build?", "Where is it?", "How large, how much, when?", "Who are you?"][step]}
                </h2>
                <div className="flex flex-col gap-9 lg:col-span-8 lg:min-h-[420px]">
                  {step === 0 && <Choices label="Kind of project" options={kinds} {...field("kind")} />}
                  {step === 1 && (
                    <>
                      <TextField label="Town or village" placeholder="e.g. Meilen" autoComplete="address-level2" className="max-w-[440px]" {...field("place")} />
                      <Choices label="Do you have a site or a building?" options={sites} {...field("site")} />
                      <Choices label="The ground is (optional)" options={grounds} {...field("ground")} />
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <Choices label="Size" options={sizes} {...field("size")} />
                      <Choices label="Building costs, without land" options={budgets} {...field("budget")} />
                      <SelectField label="When would you like to begin?" placeholder="Please choose" options={begins} className="max-w-[440px]" {...field("begin")} />
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <div className="grid gap-6 sm:grid-cols-2">
                        <TextField label="Name" placeholder="First and last name" autoComplete="name" {...field("name")} />
                        <TextField label="Email" type="email" placeholder="you@example.ch" autoComplete="email" {...field("email")} />
                      </div>
                      <TextArea label="Anything we should know? (optional)" placeholder="A tree that must stay, a neighbour who worries" {...field("note")} />
                    </>
                  )}
                  <div className="flex flex-wrap gap-3">
                    {step > 0 && (
                      <Button tone="line" arrow={false} onClick={() => go(step - 1)}>
                        Back
                      </Button>
                    )}
                    <Button type="submit">{last ? "Finish the brief" : "Next"}</Button>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
