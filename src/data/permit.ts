export const checked = "Checked against the pages of canton Zürich in December 2026. Communes can ask for more. The building office of your commune has the last word.";
export const source = { label: "Canton Zürich: Baueingabe und Bewilligungsverfahren", href: "https://www.zh.ch/de/planen-bauen/baubewilligung/baueingabe-verfahren.html" };

export type Step = { name: string; german: string; time: string; text: string; who: string };

export const steps: Step[] = [
  { name: "Ask early", german: "Vorabklärung", time: "No fixed time", text: "Call the building office before the plans are final. Ask which procedure applies, which papers it wants and if a cantonal office has to agree.", who: "You or your architect" },
  { name: "Hand in the file", german: "Baueingabe", time: "Day 1", text: "Forms, plans, sections, facades, site plan. The canton says that applications have to go through its platform eBaugesucheZH from 1 April 2027. Many communes use it already.", who: "Your architect" },
  { name: "First check", german: "Vorprüfung", time: "Before the clock starts", text: "The commune checks if the file is complete. If something is missing, it asks for it. The time limits for the decision count from the end of this check.", who: "Commune" },
  { name: "Put up the poles", german: "Aussteckung, Baugespann", time: "Before the publication", text: "Poles and markings show the outline of the building at full size. They stay at least for the whole public display. The authority can ask for longer.", who: "A specialist company" },
  { name: "Public display", german: "Öffentliche Auflage", time: "20 days", text: "The project is published and the plans can be seen. Whoever wants the right to appeal must ask for the building decision in writing during this time.", who: "Everybody" },
  { name: "Decision", german: "Baurechtlicher Entscheid", time: "2 months, or 4 for new buildings", text: "As a rule two months from the first check, four for new buildings and larger conversions. The permit almost always comes with conditions.", who: "Commune, sometimes canton" },
  { name: "Time for appeals", german: "Rekursfrist", time: "30 days", text: "Whoever asked for the decision can appeal to the Baurekursgericht within 30 days of receiving it. Without an appeal the permit becomes final.", who: "You and your neighbours" },
  { name: "Release and start", german: "Baufreigabe", time: "Within 3 years", text: "Work begins when the conditions are met and the commune has released the site in writing. A permit lapses if building has not begun within three years.", who: "Commune, then the builder" },
];

export const procedures = [
  {
    id: "ordinary",
    name: "New house or large conversion",
    german: "Ordentliches Verfahren",
    time: "Up to 4 months after the first check, then 30 days for appeals",
    poles: "Yes",
    display: "20 days",
    text: "The full way. Also right for most extensions, new storeys and anything that changes the outline of the house. Smaller cases in this procedure should be decided in two months.",
  },
  {
    id: "notice",
    name: "Small change that affects no one else",
    german: "Anzeigeverfahren",
    time: "30 days",
    poles: "As a rule, no",
    display: "No",
    text: "For smaller projects that do not touch the interests of neighbours. The commune decides if your project qualifies. If neighbours could be affected, it goes back to the ordinary procedure.",
  },
  {
    id: "report",
    name: "Many solar panels, heat pumps, chargers",
    german: "Meldeverfahren",
    time: "30 days after the receipt",
    poles: "No",
    display: "No",
    text: "You report the work and wait for the confirmation of receipt. If you hear nothing else within 30 days, you can begin. Protected buildings and special zones can be an exception, so ask first.",
  },
];

export const papers = [
  "Application form of the commune, signed by owner and applicant",
  "Extract from the land register",
  "Site plan by the surveyor, with distances to the borders",
  "Plans, sections and facades, usually 1:100",
  "Section with the natural and the new line of the ground",
  "Plan for the poles",
  "Drainage plan",
  "Proofs for energy, noise and fire safety, as asked by the commune",
];
