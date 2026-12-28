import { useState, type FormEvent } from "react";
import { Calendar } from "../components/Calendar";
import { Choices, FormResult, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Button, ConceptNote } from "../components/ui";
import { taken, times } from "../lib/calendar";
import { useForm } from "../lib/useForm";
import { checkEmail, checkName, need } from "../lib/validate";

const empty = { kind: "", place: "", day: "", time: "", name: "", email: "" };
const kinds = ["A plot of land", "A house", "A flat"];

const bring = [
  ["Good shoes", "The best view is rarely at the road."],
  ["The parcel number", "Or the address. We look it up on the way."],
  ["A list of three wishes", "Three, not thirty. The rest can wait."],
];

export function SiteVisitPage() {
  const { form, values: v, field, passes, done, finish, reset } = useForm(empty);
  const [dayLabel, setDayLabel] = useState("");
  const day = field("day");
  const time = field("time");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const ok = passes({
      kind: need(v.kind, "Please tell us what we will look at."),
      place: need(v.place, "Where shall we meet? The town is enough."),
      day: need(v.day, "Please choose a day."),
      time: need(v.time, "Please choose a time."),
      name: checkName(v.name),
      email: checkEmail(v.email),
    });
    if (ok) finish();
  };

  return (
    <>
      <PageHead label="Site visit" title="One hour, on your ground" lead="Free and without obligation. Anna or Marco comes to you, walks the site and tells you what they think. No drawing, no offer in the post." />
      <section aria-label="Book a visit" className="pb-18 lg:pb-30">
        <div className="wrap grid gap-x-6 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {done ? (
              <FormResult
                title={`${dayLabel}, ${v.time}`}
                resetLabel="Choose another time"
                onReset={() => {
                  reset();
                  setDayLabel("");
                }}
              >
                <p>
                  Thank you, {v.name.trim().split(" ")[0]}. On a live site we would now confirm the visit in {v.place.trim()} by email, with the name and the phone number of the person who comes.
                </p>
              </FormResult>
            ) : (
              <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-10">
                <Choices label="What will we look at?" options={kinds} {...field("kind")} />
                <TextField label="Where?" placeholder="Town or village" autoComplete="address-level2" className="max-w-[440px]" {...field("place")} />
                <Calendar
                  value={v.day}
                  error={day.error}
                  onChange={(d) => {
                    day.onChange(d.key);
                    time.onChange("");
                    setDayLabel(d.label);
                  }}
                />
                {v.day ? (
                  <Choices label={`Time on ${dayLabel}`} options={times} disabled={(t) => taken(v.day, t)} note={(t) => (taken(v.day, t) ? "taken" : "one hour")} {...time} />
                ) : (
                  <p className="text-stone">Choose a day to see the free times.</p>
                )}
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField label="Name" placeholder="First and last name" autoComplete="name" {...field("name")} />
                  <TextField label="Email" type="email" placeholder="you@example.ch" autoComplete="email" {...field("email")} />
                </div>
                <Button type="submit" className="w-full sm:w-fit">
                  Book the visit
                </Button>
              </form>
            )}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-feld bg-mist p-6 lg:sticky lg:top-28 lg:p-8">
              <h2 className="t-card">What to bring</h2>
              <dl className="mt-5">
                {bring.map(([what, why]) => (
                  <div key={what} className="border-t border-ink/16 py-4">
                    <dt className="font-medium">{what}</dt>
                    <dd className="text-stone">{why}</dd>
                  </div>
                ))}
              </dl>
              <ConceptNote className="mt-2">Demo booking: the diary is invented and nobody will come.</ConceptNote>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
