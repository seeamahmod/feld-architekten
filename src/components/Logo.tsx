import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" aria-label="Feld Architekten, home" className={`flex items-baseline gap-2.5 ${className}`}>
    <span className="font-display text-[28px] leading-[1.2] font-medium tracking-[-0.04em]">Feld</span>
    <span className="t-mono">Architekten</span>
  </Link>
);
