"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./LoadingScreen.module.css";
import { useLanguage } from "@/hooks/useLanguage";

export default function LoadingScreen({ ready, onDone }: { ready: boolean; onDone?: () => void }) {
  const lang = useLanguage();
  const isAr = lang === "ar";
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [percent, setPercent] = useState(0);
  const leavingRef = useRef(false);

  const startLeaving = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    onDone?.();
    setTimeout(() => setGone(true), 1100);
  };

  // Triggered when video is ready
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(startLeaving, 1200);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Fallback: force exit after bar animation completes (~4.2s)
  useEffect(() => {
    const t = setTimeout(startLeaving, 4200);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const BAR_DELAY = 1100;
    const BAR_DURATION = 2800;
    let raf: number;

    const timeout = setTimeout(() => {
      const start = performance.now();
      const tick = () => {
        const t = Math.min((performance.now() - start) / BAR_DURATION, 1);
        const value = t < 0.65 ? (t / 0.65) * 0.8 : 0.8 + ((t - 0.65) / 0.35) * 0.2;
        setPercent(Math.round(value * 100));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, BAR_DELAY);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (gone) return null;

  return (
    <div data-loader>
      {/* without JavaScript the panels would never open */}
      <noscript><style>{"[data-loader]{display:none}"}</style></noscript>
      <div className={`${styles.panelTop}${leaving ? ` ${styles.panelTopLeaving}` : ""}`} />
      <div className={`${styles.panelBottom}${leaving ? ` ${styles.panelBottomLeaving}` : ""}`} />

      <div className={`${styles.content}${leaving ? ` ${styles.contentLeaving}` : ""}`}>

        <div className={styles.logo}>
          <Image
            src="/images/bu_logo_4.png"
            alt="Business Umbrella"
            fill
            className={styles.logoImg}
            priority
          />
        </div>

        <div className={styles.words}>
          <div className={styles.splitRow}>
            <span className={styles.business}>{isAr ? "مظلة" : "Business"}</span>
            <span className={styles.divider} />
            <span className={styles.umbrella}>{isAr ? "الأعمال" : "Umbrella"}</span>
          </div>
          <span className={styles.tagline}>{isAr ? "تحت مظلة واحدة" : "Under One Umbrella"}</span>
        </div>

        <div className={styles.barOuter}>
          <div className={styles.barWrap}>
            <div className={styles.bar} />
          </div>
          <span className={styles.percent}>{percent}%</span>
        </div>

      </div>
    </div>
  );
}
