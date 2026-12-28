export type NavItem = { label: string; to: string };

export const mainNav: NavItem[] = [
  { label: "Projects", to: "/projects" },
  { label: "Studio", to: "/studio" },
  { label: "Process", to: "/process" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

export const moreNav: NavItem[] = [
  { label: "Services", to: "/services" },
  { label: "Team", to: "/team" },
  { label: "Permit guide", to: "/permit-guide" },
  { label: "FAQ", to: "/faq" },
  { label: "Careers", to: "/careers" },
  { label: "Site visit", to: "/site-visit" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "Process", to: "/process" },
      { label: "Partners", to: "/team" },
      { label: "Careers", to: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Journal", to: "/journal" },
      { label: "Permit guide", to: "/permit-guide" },
      { label: "Press kit", to: "/press" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Instagram", to: "/contact#follow" },
      { label: "LinkedIn", to: "/contact#follow" },
      { label: "Newsletter", to: "/contact#newsletter" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Impressum", to: "/impressum" },
  { label: "Datenschutz", to: "/datenschutz" },
];

/** Invented details from the design. They lead to the contact page, never to a real mailbox or phone. */
export const contact = [
  { label: "Email", value: "hallo@feld-architekten.ch" },
  { label: "Phone", value: "+41 44 218 36 40" },
  { label: "Studio", value: "Hohlstrasse 112, 8004 Zürich" },
];
