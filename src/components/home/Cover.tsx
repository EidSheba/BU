"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import LoadingScreen from "@/components/LoadingScreen";
import { useLanguage } from "@/hooks/useLanguage";
import Squares from "./Squares";
import styles from "./Cover.module.css";

export default function Cover({ drawing }: { drawing: string }) {
  const isAr = useLanguage() === "ar";
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // runs as the loading screen starts to open, while it still covers the page
  useEffect(() => {
    if (!open) return;
    const mm = gsap.matchMedia(ref);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ delay: 0.3, defaults: { duration: 0.8, ease: "power3.out" } })
        .from("[data-cover='square']", { opacity: 0, duration: 0.6, stagger: { amount: 1.2, from: "random" } }, 0)
        .from("[data-cover='logo']", { opacity: 0, y: 32 }, 0)
        .from("[data-cover='drawing'] path", { opacity: 0, y: 6, duration: 0.4, stagger: { amount: 0.8 } }, 0.2)
        .from("[data-cover='rise']", { opacity: 0, y: 32, stagger: 0.08 }, 0.5);
    });
    return () => mm.revert();
  }, [open]);

  return (
    <>
      <LoadingScreen ready onDone={() => setOpen(true)} />

      <section ref={ref} className={styles.cover} id="hero">
        <Squares cover />

        <div data-cover="logo">
          <Image
            src="/images/brand/logo.svg"
            alt="Business Umbrella"
            width={680}
            height={244}
            className={styles.logo}
            loading="eager"
          />
        </div>

        <div
          className={styles.drawing}
          data-cover="drawing"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: drawing }}
        />

        <div className={styles.titles} data-cover="rise">
          <h1 lang="ar" dir="rtl">مظلة الأعمال</h1>
          <p>
            {isAr
              ? "إدارة وتنظيم المعارض والمؤتمرات"
              : "Exhibitions & Conferences Management and Organisation"}
          </p>
        </div>

        <div className={styles.actions} data-cover="rise">
          <Link href="/projects" className={`${styles.btn} ${styles.primary}`}>
            {isAr ? "استكشف مشاريعنا" : "Explore Our Work"}
            <span aria-hidden="true">{isAr ? "←" : "→"}</span>
          </Link>
          <Link href="/contact" className={styles.btn}>
            {isAr ? "تواصل معنا" : "Get In Touch"}
          </Link>
        </div>

        <div data-cover="rise">
          <Image src="/images/brand/umbrella-top.svg" alt="" width={40} height={40} />
        </div>
      </section>
    </>
  );
}
