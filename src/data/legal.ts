export type LegalPage = { path: string; title: string; intro: string; sections: { title: string; text: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/impressum",
    title: "Impressum",
    intro: "Who is behind this website, and who is not.",
    sections: [
      { title: "A concept, not a company", text: ["Feld Architekten AG does not exist. This website is a design concept. It is not a real architecture practice, it is not entered in the commercial register and it is not a member of any professional body. Nobody can commission a building here."] },
      { title: "Design and development", text: ["Designed and developed by ZynexLab."] },
      { title: "Why a real studio needs this page", text: ["Swiss law on unfair competition asks businesses that offer goods or services online to state clearly who they are, where they are and an email address. A real studio would show its registered name, its postal address and its email here."] },
      { title: "Names, addresses and numbers", text: ["The people, buildings, clients, awards, prices, the postal address, the phone number and the email address are invented. Places such as Küsnacht, Rüschlikon and Weggis are real, the houses in them are not. If an invented name is the same as a real one, that is by accident."] },
      { title: "Information on building law", text: ["The permit guide and the journal describe rules in canton Zürich in general words. They were checked in December 2026. They are not legal advice and can be out of date when you read them."] },
      { title: "Pictures", text: ["The photographs come from the design file of this concept and from Lummi. They show no real Feld buildings."] },
    ],
  },
  {
    path: "/datenschutz",
    title: "Datenschutz",
    intro: "What this website knows about you. It is a short page, because it is very little.",
    sections: [
      { title: "No forms are sent", text: ["The forms on this website check what you type and then show an answer on the page. Nothing is sent, nothing is stored. When you close the page, it is gone."] },
      { title: "No cookies, no tracking", text: ["This website sets no cookies, uses no analytics and loads nothing from other companies. Fonts and pictures come from the same address as the page itself."] },
      { title: "What the hosting provider sees", text: ["As with every website, the server receives technical data when you open a page: your IP address, the time, the address of the page and the type of browser. The hosting provider needs this to deliver the page and to protect the service. It can be processed outside Switzerland."] },
      { title: "Links to other websites", text: ["The permit guide links to the website of canton Zürich. Once you are there, its own privacy rules apply."] },
      { title: "Your rights", text: ["Since 1 September 2023 the revised Swiss data protection act applies. It gives you the right to ask which personal data somebody holds about you, and to have it corrected or deleted. As a rule the answer has to come within 30 days. As this website stores none of your data, our answer would be short."] },
      { title: "Responsible", text: ["ZynexLab designed and developed this concept website and is responsible for its content."] },
    ],
  },
];
