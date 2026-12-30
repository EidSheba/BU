"use client";

import Image from "next/image";
import Link from "next/link";
import grid from "./ServicesListSection.module.css";
import styles from "./ProjectsBento.module.css";
import { PROJECTS_DATA } from "@/data/projects";
import { useLanguage } from "@/hooks/useLanguage";

// the first 8 are in WorkSliderSection
const PROJECTS = PROJECTS_DATA.slice(8);

// ids borrow the services grid's 2x2 rules; with the wide last tile,
// 14 tiles fill 3 columns with no gaps (recheck if the count changes)
const BIG: Record<number, string> = { 0: "01", 7: "06" };

export default function ProjectsBento() {
  const lang = useLanguage();

  return (
    <section className={grid.section}>
      <div className={`${grid.grid} ${styles.grid}`}>
        {PROJECTS.map((proj, i) => {
          const wide = i === PROJECTS.length - 1;
          const title = lang === "ar" ? proj.title_ar : proj.title;
          return (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              data-id={BIG[i]}
              className={wide ? `${grid.card} ${styles.wide}` : grid.card}
            >
              <Image
                src={proj.heroImg}
                alt={title}
                fill
                className={grid.cardImg}
                sizes={BIG[i] || wide
                  ? "(max-width: 768px) 100vw, 66vw"
                  : "(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"}
              />
              <div className={grid.cardOverlay} />
              <div className={grid.cardAccent} />
              <div className={grid.cardContent}>
                <h3 className={grid.cardTitle}>{title}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
