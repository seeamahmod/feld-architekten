export type Question = { q: string; a: string };

/** The first five stand on the home page. */
export const homeFaq: Question[] = [
  { q: "How much does an architect cost in Switzerland?", a: "Most of our fees follow the SIA 102 guideline and land between 12% and 16% of building costs. We give you a fixed fee for each phase before you commit." },
  { q: "Do you work on renovations of listed buildings?", a: "Yes. We ask the responsible conservation office before we draw. In canton Zürich that is the canton or the commune, depending on which inventory the building is in." },
  { q: "Can you help find and check a plot before we buy it?", a: "We check it, we do not sell it. A feasibility study takes two to three weeks and ends with a clear yes, no, or yes with conditions." },
  { q: "How long does it take to build a house in canton Zürich?", a: "With us, plan for about two to two and a half years from the first visit. Roughly half a year is drawing, a few months are the permit, and the build takes 12 to 18 months." },
  { q: "Do you work outside the canton of Zürich?", a: "Yes, in six cantons so far. We take a site if we can be there every week. That usually means within two hours by train." },
];

export const faqGroups: { title: string; items: Question[] }[] = [
  { title: "Before we start", items: homeFaq },
  {
    title: "Money",
    items: [
      { q: "Is the first visit really free?", a: "Yes. One hour on your plot or in your flat, within the area we can reach in a day. You get no drawing, but an honest opinion." },
      { q: "What happens if the costs rise during the build?", a: "You see it in the weekly note, before the work is done. We then show you what can be left out or made simpler. We do not decide it for you." },
      { q: "Do you earn anything from builders or suppliers?", a: "No. We take no commission. Discounts from suppliers go to you." },
      { q: "Can we stop after one phase?", a: "Yes. Each phase ends with a result you can keep and use. You pay for the finished phase and nothing after it." },
    ],
  },
  {
    title: "Working together",
    items: [
      { q: "Who will be our contact?", a: "One of the two partners leads, and one project architect works with you every day. Both names are in the contract and stay the same." },
      { q: "Do you make computer renderings?", a: "Late, and few. We work with card models because you can walk around them and because nobody mistakes them for a promise." },
      { q: "May we bring our own builder or joiner?", a: "Gladly. They give a bid like everybody else. If the price and the quality are right, they do the work." },
      { q: "Do you speak English on site?", a: "In the studio we speak German, English, Italian and some Romansh. On site it is mostly Swiss German. We translate." },
    ],
  },
];
