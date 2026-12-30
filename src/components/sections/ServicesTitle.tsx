"use client";

import { useEffect, useRef } from "react";
import styles from "./ServicesTitle.module.css";
import { useLanguage } from "@/hooks/useLanguage";

export default function ServicesTitle({ as: Heading = "h1" }: { as?: "h1" | "h2" }) {
  const titleRef = useRef<HTMLSpanElement>(null);
  const lang = useLanguage();

  useEffect(() => {
    let obs: IntersectionObserver | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const el = titleRef.current;
      if (cancelled || !el?.parentElement) return;
      const tween = gsap.fromTo(
        el,
        { y: "110%" },
        { y: "0%", duration: 1.1, ease: "power4.out", delay: 0.15, paused: true },
      );
      obs = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        tween.play();
        obs?.disconnect();
      });
      // the wrapper, not the span: the span starts clipped out of it
      obs.observe(el.parentElement);
    })();
    return () => {
      cancelled = true;
      obs?.disconnect();
    };
  }, [lang]);

  return (
    <section className={styles.section}>
      <div className={styles.titleWrap}>
        <Heading className={styles.title}>
          <span ref={titleRef} className={styles.titleInner}>
            {lang === "ar" ? (
              "خدماتنا"
            ) : (
              <>
                OUR <span className={styles.titleAccent}>SERVICES</span>
              </>
            )}
          </span>
        </Heading>
        <span className={styles.bar} />
      </div>
    </section>
  );
}
