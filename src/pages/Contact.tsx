import type { FormEvent } from "react";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { InstagramIcon, LinkedinIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Button, ConceptNote, TextLink } from "../components/ui";
import { contact } from "../data/nav";
import { useForm } from "../lib/useForm";
import { checkEmail, checkName, need } from "../lib/validate";

const topics = ["A new project", "A running project", "Press", "Work at Feld", "Something else"];

const people = [
  ["New projects", "Anna Brunner and Marco Vitali"],
  ["Press and pictures", "Laura Bischof"],
  ["Jobs", "Nina Hürlimann"],
  ["Invoices", "Petra Wyss"],
];

function MessageForm() {
  const { form, values: v, field, passes, done, finish, reset } = useForm({ name: "", email: "", topic: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (passes({ name: checkName(v.name), email: checkEmail(v.email), topic: need(v.topic, "Please choose a topic."), message: need(v.message, "One sentence is enough.") })) finish();
  };
  if (done)
    return (
      <FormResult title={`Thank you, ${v.name.trim().split(" ")[0]}.`} resetLabel="Write another message" onReset={reset}>
        <p>On a live site your message would now be with the right person, and you would hear from us within two working days.</p>
      </FormResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Name" placeholder="First and last name" autoComplete="name" {...field("name")} />
        <TextField label="Email" type="email" placeholder="you@example.ch" autoComplete="email" {...field("email")} />
      </div>
      <SelectField label="Topic" placeholder="Please choose" options={topics} {...field("topic")} />
      <TextArea label="Message" placeholder="What is it about?" {...field("message")} />
      <Button type="submit" className="w-full sm:w-fit">
        Send message
      </Button>
    </form>
  );
}

function Newsletter() {
  const { form, values: v, field, passes, done, finish, reset } = useForm({ email: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (passes({ email: checkEmail(v.email) })) finish();
  };
  if (done)
    return (
      <FormResult title="Four letters a year" resetLabel="Use another address" onReset={reset}>
        <p className="break-words">On a live site we would now ask {v.email.trim()} to confirm the subscription.</p>
      </FormResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col items-start gap-4 sm:flex-row">
      <TextField label="Email for the newsletter" type="email" placeholder="you@example.ch" autoComplete="email" className="w-full" {...field("email")} />
      <Button type="submit" className="max-sm:w-full sm:mt-8">
        Subscribe
      </Button>
    </form>
  );
}

export const ContactPage = () => (
  <>
    <PageHead label="Contact" title="Come by, or let us come to you" lead="The studio is open from Monday to Friday, eight to six. On Thursday afternoon you will find us all around the model table." />

    <section aria-label="Write to us" className="pb-18 lg:pb-30">
      <div className="wrap grid gap-x-6 gap-y-14 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-4">
          <dl className="flex flex-col gap-6">
            {contact.map((c) => (
              <div key={c.label} className="border-t border-ink/16 pt-5">
                <dt className="t-mono text-stone">{c.label}</dt>
                <dd className="t-row mt-2">{c.value}</dd>
              </div>
            ))}
          </dl>
          <ConceptNote>Concept content: address, phone and email are invented. Please use the form to try the page.</ConceptNote>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="t-h3 mb-8">Write to us</h2>
          <MessageForm />
        </div>
      </div>
    </section>

    <section className="section-y bg-mist">
      <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <h2 data-split className="t-h2-small lg:col-span-4">
          Who answers what
        </h2>
        <div className="lg:col-span-8">
          <dl className="border-t border-ink/16">
            {people.map(([topic, name]) => (
              <div key={topic} className="grid gap-x-6 gap-y-1 border-b border-ink/16 py-4 sm:grid-cols-2">
                <dt className="text-stone">{topic}</dt>
                <dd className="font-medium">{name}</dd>
              </div>
            ))}
          </dl>
          <TextLink to="/site-visit" className="mt-8">
            Book a free site visit
          </TextLink>
        </div>
      </div>
    </section>

    <section className="section-y">
      <div className="wrap grid gap-x-6 gap-y-16 lg:grid-cols-2">
        <div id="follow" className="scroll-mt-28">
          <h2 className="t-h3">Follow the work</h2>
          <p className="mt-4 max-w-[460px] text-stone">A real studio would link its channels here. This one is a concept, so there are no accounts to follow. What we would show:</p>
          <ul className="mt-8 max-w-[560px] border-t border-ink/16">
            <li className="flex items-start gap-4 border-b border-ink/16 py-5">
              <InstagramIcon size={22} className="mt-0.5 shrink-0" />
              <p>
                <span className="font-medium">Instagram</span>
                <span className="block text-stone">Models, one picture every Thursday</span>
              </p>
            </li>
            <li className="flex items-start gap-4 border-b border-ink/16 py-5">
              <LinkedinIcon size={22} className="mt-0.5 shrink-0" />
              <p>
                <span className="font-medium">LinkedIn</span>
                <span className="block text-stone">Finished buildings, competitions and open roles</span>
              </p>
            </li>
          </ul>
        </div>
        <div id="newsletter" className="scroll-mt-28">
          <h2 className="t-h3">Newsletter</h2>
          <p className="mt-4 mb-8 max-w-[460px] text-stone">Four letters a year. One building, one detail, one mistake we made.</p>
          <Newsletter />
        </div>
      </div>
    </section>
  </>
);
