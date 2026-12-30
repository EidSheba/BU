"use client";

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

export default function WhySection() {
  const c = t[useLanguage()];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{c.title}</h2>
      <ul className={styles.grid}>
        {c.points.map((point) => (
          <li key={point} className={styles.item}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
