import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Smooth scroll: Lenis driven by the GSAP ticker so ScrollTrigger and  */
/* the scroll position never drift apart.                              */
/* ------------------------------------------------------------------ */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Scroll effects by data attribute, named after the Figma layer hints  */
/*                                                                     */
/*  data-scale            photo settles to its size (scale-on-scroll)   */
/*  data-drift="60"       element trails behind the page (parallax)     */
/*  data-split            heading lines step in from the left           */
/*  data-split="scrub"    words darken with the scroll                  */
/*  data-reveal           fade and rise on enter                        */
/*  data-stagger          children follow one after another             */
/*  data-count            number counts up from 0                       */
/*  data-draw             drawing appears as if the pen moved across    */
/* ------------------------------------------------------------------ */

const all = (root: HTMLElement, name: string) => root.querySelectorAll<HTMLElement>(`[data-${name}]`);
const enter = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });

function setupPhotos(root: HTMLElement) {
  all(root, "scale").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    // Growing from the photo's own focus point keeps heads and houses inside the frame.
    gsap.fromTo(
      img,
      { scale: 1.06, transformOrigin: getComputedStyle(img).objectPosition },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } },
    );
  });
  all(root, "drift").forEach((el) => {
    gsap.to(el, { y: Number(el.dataset.drift), ease: "none", scrollTrigger: { trigger: el, start: "top 15%", end: "bottom top", scrub: true } });
  });
}

function setupSplits(root: HTMLElement) {
  all(root, "split").forEach((el) => {
    const scrub = el.dataset.split === "scrub";
    SplitText.create(el, {
      type: scrub ? "words" : "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return scrub
          ? gsap.fromTo(self.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 60%", scrub: true } })
          : gsap.from(self.lines, { x: (i) => -40 * (i + 1), opacity: 0, duration: 1.1, stagger: 0.14, scrollTrigger: enter(el) });
      },
    });
  });
}

function setupReveals(root: HTMLElement) {
  all(root, "reveal").forEach((el) => {
    gsap.from(el, { y: 28, opacity: 0, scrollTrigger: enter(el, "top 90%") });
  });
  all(root, "stagger").forEach((el) => {
    gsap.from(el.children, { y: 28, opacity: 0, stagger: 0.09, scrollTrigger: enter(el) });
  });
}

function setupDrawings(root: HTMLElement) {
  all(root, "draw").forEach((el) => {
    gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power2.inOut", scrollTrigger: enter(el, "top 80%") });
  });
}

function setupCounts(root: HTMLElement) {
  all(root, "count").forEach((el) => {
    const state = { v: 0 };
    gsap.to(state, {
      v: Number(el.textContent),
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: enter(el, "top 92%"),
      onUpdate: () => {
        el.textContent = String(Math.round(state.v));
      },
    });
  });
}

/** Wires every data-attribute effect inside `root`. Re-runs when `key` changes (route). */
export function useScrollFx(rootRef: React.RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => (el.style.visibility = "visible"));
      return;
    }
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    // Split text needs the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        setupPhotos(root);
        setupSplits(root);
        setupReveals(root);
        setupDrawings(root);
        setupCounts(root);
      }, root);
      ScrollTrigger.refresh();
    });

    // Late-loading images change layout: refresh once they land.
    let t = 0;
    const onLoad = () => {
      clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const imgs = Array.from(root.querySelectorAll("img"));
    imgs.forEach((img) => !img.complete && img.addEventListener("load", onLoad, { once: true }));

    return () => {
      cancelled = true;
      clearTimeout(t);
      ctx?.revert();
    };
  }, [rootRef, key]);
}
