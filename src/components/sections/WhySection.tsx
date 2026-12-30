"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./WhySection.module.css";
import { useLanguage } from "@/hooks/useLanguage";

const t = {
  ar: {
    title: "لماذا مظلة الأعمال",
    points: [
      "فريق متخصص",
      "خبرة في الفعاليات الكبرى",
      "تنفيذ احترافي",
      "حلول متكاملة",
      "نتائج تصنع الفرق",
      "مصنع تنفيذ متكامل",
    ],
  },
  en: {
    title: "WHY BUSINESS UMBRELLA",
    points: [
      "Specialized Team",
      "Large-Scale Event Expertise",
      "Professional Execution",
      "End-to-End Solutions",
      "Results That Matter",
      "In-House Production",
    ],
  },
};

// one 24x24 line icon per point, same order: team, star, check, cycle, trend, factory
const icons = [
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 6v1",
  "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12l3 3 5-6",
  "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5",
  "m3 17 6-6 4 4 8-8M15 7h6v6",
  "M3 21V10l6 4v-4l6 4V4h6v17ZM7 18h2M13 18h2",
];

export default function WhySection() {
  const c = t[useLanguage()];
  const ref = useRef<HTMLUListElement>(null);

  // Cards are hidden only once JS runs, so they stay visible without it
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.reveal = "hidden";
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.reveal = "shown";
      obs.disconnect();
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{c.title}</h2>
      <ul ref={ref} className={styles.grid}>
        {c.points.map((point, i) => (
          <li key={point} className={styles.item} style={{ "--delay": `${i * 0.1}s` } as CSSProperties}>
            <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
              <path d={icons[i]} />
            </svg>
            <span className={styles.label}>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
