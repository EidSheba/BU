"use client";

import React, { useEffect, useRef } from "react";
import styles from "./AboutIntroSection.module.css";
import { useLanguage } from "@/hooks/useLanguage";

const TEXT_EN =
  "At Business Umbrella, we bring together creativity, planning, and execution to deliver integrated experiences across conferences, exhibitions, and events. From the initial concept to the finest detail, we collaborate with our partners to transform ideas into impactful experiences and memorable moments.";

const TEXT_AR =
  "في مظلة الأعمال، نجمع الإبداع والتخطيط والتنفيذ لتقديم تجارب متكاملة في المؤتمرات والمعارض والفعاليات من أول تصور حتى آخر تفصيل، نعمل مع شركائنا لتحويل الأفكار إلى حضور مؤثر وتجارب تستحق التذكر.";

export default function AboutIntroSection() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const lang = useLanguage();

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect(); } },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.titleWrap}>
        <span className={styles.title}>
          <span className={styles.titleLeft}>{lang === "ar" ? "مظلة" : "BUSINESS"}</span>
          {" "}
          <span className={styles.titleRight}>{lang === "ar" ? "الأعمال" : "UMBRELLA"}</span>
        </span>
      </div>

      <div ref={bodyRef} className={styles.body}>
        <span className={styles.bar} />
        <p className={styles.text}>{lang === "ar" ? TEXT_AR : TEXT_EN}</p>
      </div>
    </section>
  );
}
