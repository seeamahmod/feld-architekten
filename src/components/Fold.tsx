import type { ReactNode } from "react";
import { MinusIcon, PlusIcon } from "./icons";

/** Opens to the height of its content. */
export const Fold = ({ open, id, labelledBy, children }: { open: boolean; id: string; labelledBy: string; children: ReactNode }) => (
  <div id={id} role="region" aria-labelledby={labelledBy} inert={!open} className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out-soft ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
    <div className="overflow-hidden">{children}</div>
  </div>
);

export const FoldIcon = ({ open }: { open: boolean }) => (open ? <MinusIcon size={20} className="shrink-0" /> : <PlusIcon size={20} className="shrink-0" />);
