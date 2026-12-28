import { ButtonLink, Label, TextLink } from "../components/ui";

export const NotFound = () => (
  <section className="wrap flex min-h-[80svh] flex-col justify-end gap-8 pt-40 pb-20 lg:pb-30">
    <Label>404</Label>
    <h1 className="t-page max-w-[16ch] text-balance">An empty plot. Nothing was built here.</h1>
    <p className="t-lead max-w-[520px] text-stone">The page has moved or never existed. The projects are easier to find.</p>
    <div className="flex flex-wrap items-center gap-8">
      <ButtonLink to="/projects">See the projects</ButtonLink>
      <TextLink to="/">Back to the start</TextLink>
    </div>
  </section>
);
