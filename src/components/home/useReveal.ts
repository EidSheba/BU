"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Home page animation, driven by attributes in the markup:
 *   data-reveal="<type>"  plays once when the element scrolls in
 *   data-step="2"         waits two stagger steps first
 *   data-scrub="<type>"   follows the scroll both ways
 *   data-loop             gets data-running while on screen (CSS loops pause without it)
 * Nothing is hidden until this runs, so the page is complete without JavaScript.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  const lang = useLanguage();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", phone: "(max-width: 640px)" },
      (context) => {
        const { motion, phone } = context.conditions as { motion: boolean; phone: boolean };
        if (!motion) return;

        const rise = phone ? 20 : 32;
        // from the context, not the html dir: that updates after this effect
        const rtl = lang === "ar";
        const from: Record<string, gsap.TweenVars> = {
          rise: { opacity: 0, y: rise },
          fade: { opacity: 0 },
          pop: { opacity: 0, scale: 0.6 },
          scale: { opacity: 0, scale: 0.8 },
          turn: { opacity: 0, scale: 0.8, rotation: -14 },
          settle: { scale: 1.08 },
          title: { yPercent: 110 },
          drop: { yPercent: -100 },
          "grow-x": { scaleX: 0 },
          "grow-y": { scaleY: 0 },
          wipe: { clipPath: rtl ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
          // for artwork that keeps its direction in Arabic
          "wipe-ltr": { clipPath: "inset(0% 100% 0% 0%)" },
          unmask: { clipPath: "inset(100% 0% 0% 0%)" },
          draw: { clipPath: "inset(0% 0% 100% 0%)" },
          lines: { clipPath: "inset(0% 0% 100% 0%)" },
        };
        const rest: gsap.TweenVars = {
          opacity: 1, y: 0, yPercent: 0, scale: 1, scaleX: 1, scaleY: 1, rotation: 0,
          clipPath: "inset(0% 0% 0% 0%)",
        };

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          // entrances play once, also across a breakpoint change
          if (el.dataset.done) return;
          const type = el.dataset.reveal!;
          const start = from[type];
          gsap.fromTo(el, start, {
            ...Object.fromEntries(Object.keys(start).map((k) => [k, rest[k]])),
            duration: phone ? 0.6 : 0.8,
            delay: Number(el.dataset.step ?? 0) * (phone ? 0.06 : 0.08),
            // text appears a few lines at a time
            ease: type === "lines" ? "steps(4)" : "power3.out",
            scrollTrigger: { trigger: el, start: "clamp(top 92%)", once: true },
            onComplete: () => {
              el.dataset.done = "1";
              gsap.set(el, { clearProps: "transform,opacity,clipPath" });
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
          const type = el.dataset.scrub!;
          if (type === "parallax" && phone) return;
          const root = el.closest("[data-scrub-root]") ?? el.parentElement;
          const [a, b]: gsap.TweenVars[] = {
            spin: [{ rotation: -25 }, { rotation: 25 }],
            parallax: [{ yPercent: -4 }, { yPercent: 4 }],
            in: [{ opacity: 0 }, { opacity: 1 }],
          }[type]!;
          const range = type === "in" ? ["top 40%", "top 10%"] : ["top bottom", "bottom top"];
          gsap.fromTo(el, a, {
            ...b,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: range[0],
              end: range[1],
              scrub: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-loop]").forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            onToggle: (self) => el.toggleAttribute("data-running", self.isActive),
          });
        });
      },
    );

    return () => mm.revert();
  }, [ref, lang]);

  // text changes height with the language, which moves every trigger
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [lang]);
}
