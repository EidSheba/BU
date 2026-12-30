"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectData } from "@/data/projects";
import styles from "./ProjectDetail.module.css";
import { useLanguage } from "@/hooks/useLanguage";

const SLIDE_MS = 3600;
const STALL_MS = 5000; // how often a playing video is checked; one with no progress between checks is stuck

const ui = {
  en: {
    back: "← All Projects",
    prev: "Previous",
    next: "Next",
  },
  ar: {
    back: "← كل المشاريع",
    prev: "السابق",
    next: "التالي",
  },
};

export default function ProjectDetail({ project }: { project: ProjectData }) {
  const bodyRef     = useRef<HTMLDivElement>(null);
  const videos      = project.videos ?? [];
  // videos first (if any), then the photos
  const slides      = [...videos, project.heroImg, ...project.gallery];
  const videoRefs   = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive]   = useState(0);
  const [paused, setPaused]   = useState(false);
  // videos that failed or were blocked from playing; they advance on the timer, like photos
  const [stuck, setStuck]     = useState<number[]>([]);
  const waitsForVideo = active < videos.length && !stuck.includes(active);
  const lang = useLanguage();
  const c = ui[lang];

  const title    = lang === "ar" ? project.title_ar    : project.title;
  const overview = lang === "ar" ? project.overview_ar : project.overview;

  useEffect(() => {
    // a video slide advances itself when it ends
    if (waitsForVideo || paused || slides.length <= 1) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [active, paused, slides.length, waitsForVideo]);

  // a stalled download fires no error, so watch the playback position
  useEffect(() => {
    if (!waitsForVideo) return;
    let last = -1;
    const id = setInterval(() => {
      const v = videoRefs.current[active];
      // paused means the browser is holding it (off screen, background tab), not a stall
      if (!v || v.paused) return;
      if (v.currentTime === last) setStuck((s) => [...s, active]);
      last = v.currentTime;
    }, STALL_MS);
    return () => clearInterval(id);
  }, [active, waitsForVideo]);

  // Videos advance when the current one ends; only the active one plays.
  useEffect(() => {
    let current = true; // false once the slide changes, which also rejects play()
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {
          if (current) setStuck((s) => [...s, i]);
        });
      } else {
        v.pause();
      }
    });
    return () => { current = false; };
  }, [active]);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (bodyRef.current) {
        const reveals = bodyRef.current.querySelectorAll<HTMLElement>("[data-reveal]");
        gsap.set(reveals, { opacity: 0, y: 30 });
        reveals.forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" }),
          });
        });
      }
    };
    init();
  }, [lang]);

  return (
    <>
      {/* ── Body ── */}
      <div ref={bodyRef} className={styles.body}>

        {/* Overview */}
        <section className={styles.overviewSection}>
          <div className={styles.overviewLeft}>
            <Link data-reveal href="/projects" className={styles.backLink}>{c.back}</Link>
            <h1 data-reveal className={styles.title}>{title}</h1>
            <p data-reveal className={styles.overviewText}>{overview}</p>
          </div>
          <div data-reveal className={styles.overviewRight}>
            <div
              className={styles.overviewImgWrap}
              // mouse only: a tap fires enter with no matching leave
              onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
              onPointerLeave={() => setPaused(false)}
            >
              {slides.map((img, i) => (
                <div key={i} className={`${styles.overviewSlide} ${i === active ? styles.overviewSlideActive : ""}`}>
                  {i < videos.length ? (
                    <video
                      ref={(el) => { videoRefs.current[i] = el; }}
                      src={img}
                      className={styles.overviewImg}
                      style={{ width: "100%", height: "100%" }}
                      autoPlay={i === 0}
                      muted
                      playsInline
                      preload="auto"
                      loop={paused || slides.length === 1} // hover holds videos too
                      onEnded={() => setActive((a) => (a + 1) % slides.length)}
                      onPlaying={() => setStuck((s) => s.filter((x) => x !== i))}
                      onError={() => setStuck((s) => [...s, i])}
                    />
                  ) : (
                    <Image
                      src={img}
                      alt={`${title} ${i + 1}`}
                      fill
                      className={styles.overviewImg}
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                  )}
                </div>
              ))}
              {slides.length > 1 && (
                <div className={styles.overviewArrows} dir="ltr">
                  <button
                    type="button"
                    className={styles.overviewArrow}
                    aria-label={c.prev}
                    onClick={() => setActive((i) => (i - 1 + slides.length) % slides.length)}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={styles.overviewArrow}
                    aria-label={c.next}
                    onClick={() => setActive((i) => (i + 1) % slides.length)}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
              {slides.length > 1 && (
                <div className={styles.overviewDots}>
                  {slides.map((_, i) => (
                    <span key={i} className={`${styles.overviewDot} ${i === active ? styles.overviewDotActive : ""}`} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
