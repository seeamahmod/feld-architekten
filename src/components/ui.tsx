import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "./icons";

const button = "group inline-flex min-h-13 items-center justify-center gap-3 rounded-feld px-6 py-4 leading-[1.2] font-medium transition-colors duration-300";
const tones = {
  dark: "bg-ink text-white hover:bg-stone",
  line: "border border-ink/24 text-ink hover:border-ink hover:bg-ink hover:text-white",
};
const Arrow = () => <ArrowRightIcon size={16} className="shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />;

type Look = { tone?: keyof typeof tones; arrow?: boolean; className?: string; children: ReactNode };

export const ButtonLink = ({ to, tone = "dark", arrow = true, className = "", children, onClick }: Look & { to: string; onClick?: () => void }) => (
  <Link to={to} onClick={onClick} className={`${button} ${tones[tone]} ${className}`}>
    {children}
    {arrow && <Arrow />}
  </Link>
);

export const Button = ({ type = "button", tone = "dark", arrow = true, className = "", children, onClick }: Look & { type?: "button" | "submit"; onClick?: () => void }) => (
  <button type={type} onClick={onClick} className={`${button} ${tones[tone]} ${className}`}>
    {children}
    {arrow && <Arrow />}
  </button>
);

const underlined = "group inline-flex w-fit items-center gap-2 border-b border-ink pb-1.5 leading-[1.4] font-medium whitespace-nowrap";

export const TextLink = ({ to, className = "", children }: { to: string; className?: string; children: ReactNode }) => (
  <Link to={to} className={`${underlined} ${className}`}>
    {children}
    <Arrow />
  </Link>
);

/** The same look for a card that is one link: the words are drawn, the card carries the address. */
export const FauxLink = ({ children }: { children: ReactNode }) => (
  <span className={underlined}>
    {children}
    <Arrow />
  </span>
);

/** "(03) SELECTED PROJECTS" */
export const Label = ({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) => (
  <p className={`t-mono flex gap-3 ${className}`}>
    {n && <span>({n})</span>}
    <span className={n ? "text-stone" : ""}>{children}</span>
  </p>
);

export const Tag = ({ children }: { children: ReactNode }) => <li className="rounded-feld bg-mist px-3 py-1.5 text-sm leading-[1.4] font-medium">{children}</li>;

type HeadProps = {
  n?: string;
  label: string;
  title: string;
  /** Width of the heading, which sets its line breaks */
  width?: string;
  /** Beside the label, for example the arrows of a rail */
  aside?: ReactNode;
  /** At the right end, on the last line of the heading */
  link?: ReactNode;
  low?: boolean;
};

/** Label in the first four columns, heading in the other eight. */
export const SectionHead = ({ n, label, title, width = "max-w-[640px]", aside, link, low }: HeadProps) => (
  <div className={`grid gap-x-6 gap-y-6 lg:grid-cols-12 ${low ? "lg:items-end" : ""}`}>
    <div className={`flex items-center justify-between gap-3 lg:col-span-4 lg:gap-6 lg:pt-3 ${low ? "" : "lg:self-start"}`}>
      <Label n={n}>{label}</Label>
      {aside}
    </div>
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:col-span-8">
      <h2 data-split className={`t-h2 max-desk:text-balance ${width}`}>
        {title}
      </h2>
      {link}
    </div>
  </div>
);

export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-mono max-w-[640px] border-l border-ink/24 pl-4 text-stone normal-case ${className}`}>{children}</p>
);
