import { Fragment } from "react";
import { Link } from "react-router-dom";
import { footerNav, legalNav } from "../data/nav";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer data-section="12" className="bg-ash pt-16 pb-10 lg:pt-20 lg:pb-[38px]">
    <div className="wrap">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-[424fr_275fr_275fr_275fr]">
        <div className="col-span-full flex flex-col items-start gap-4 lg:col-span-1">
          <Logo />
          <p className="max-w-[424px] text-stone">Architecture and interiors for lake, city and mountain. SIA member office since 2011.</p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="t-mono text-stone">{group.title}</h2>
            <ul className="mt-2 lg:mt-3.5 lg:flex lg:flex-col lg:gap-3.5">
              {group.links.map((l) => (
                <li key={l.label} className="flex">
                  <Link to={l.to} className="link-line flex min-h-11 items-center lg:min-h-6">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="t-mono mt-16 flex flex-col gap-3 border-t border-ink/16 pt-6 text-stone lg:mt-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <p>© 2026 Feld Architekten AG, Zürich</p>
        <p>
          {legalNav.map((l, i) => (
            <Fragment key={l.to}>
              {i > 0 && " · "}
              <Link to={l.to} className="link-line py-3 hover:text-ink lg:py-1">
                {l.label}
              </Link>
            </Fragment>
          ))}
        </p>
        <p className="lg:text-right">47.3769° N, 8.5417° E</p>
      </div>
      <p className="t-mono mt-6 text-stone normal-case">Concept website, not a real architecture practice. Designed and developed by ZynexLab.</p>
    </div>
  </footer>
);
