"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./shared.module.css";

export const accent = (color: string) => ({ "--accent": color }) as CSSProperties;

const mask = (name: string): CSSProperties => ({
  maskImage: `url(/images/brand/${name}.svg)`,
  WebkitMaskImage: `url(/images/brand/${name}.svg)`,
});

// bounding box of each slanted panel inside the shared frame artwork, in %
const PANELS = [
  { left: 0, width: 38.5 },
  { left: 25.3, width: 46.8 },
  { left: 60.3, width: 39.7 },
];

interface DividerProps {
  color: string;
  photos: [string, string, string];
  title?: { en: string; ar: string };
  id?: string;
}

export function SectionDivider({ color, photos, title, id }: DividerProps) {
  return (
    <div id={id} className={styles.divider} style={accent(color)} dir="ltr">
      {title && (
        <h2 className={styles.dividerTitle}>
          <span className={styles.clip}>
            <span data-reveal="title" lang="ar" dir="rtl">{title.ar}</span>
          </span>
          <span className={styles.shortRule} data-reveal="grow-x" data-step="2" aria-hidden="true" />
          <span className={styles.clip}>
            <span data-reveal="title" data-step="3" lang="en">{title.en}</span>
          </span>
        </h2>
      )}

      <div className={styles.frame} aria-hidden="true">
        {photos.map((src, i) => (
          <div key={src} className={styles.layer} data-reveal="rise" data-step={i * 2}>
            <div className={styles.layer} style={mask(`frame-panel-${i + 1}`)}>
              <div
                className={styles.photo}
                style={{ left: `${PANELS[i].left}%`, width: `${PANELS[i].width}%` }}
              >
                <div className={styles.photoInner} data-scrub="parallax">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 1400px) 75vw, 1000px"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className={styles.accent} style={mask("frame-swoosh")} data-reveal="fade" data-step="4" />
        <div className={styles.accent} style={mask("frame-line")} data-reveal="wipe-ltr" data-step="6" />
        <div className={styles.accent} style={mask("frame-triangle")} data-reveal="fade" data-step="10" />
      </div>
    </div>
  );
}

interface HeaderProps {
  en: string;
  ar: string;
  color: string;
  /** Gold and yellow are too light for text: keep the words dark. */
  darkText?: boolean;
  logo?: ReactNode;
}

export function SectionHeader({ en, ar, color, darkText, logo }: HeaderProps) {
  return (
    <div
      className={darkText ? `${styles.header} ${styles.darkText}` : styles.header}
      style={accent(color)}
      dir="ltr"
    >
      <span lang="en" data-reveal="fade">{en}</span>
      <span className={styles.rule} data-reveal="grow-x" />
      {logo && (
        <>
          {logo}
          <span className={styles.rule} data-reveal="grow-x" />
        </>
      )}
      <span lang="ar" dir="rtl" data-reveal="fade">{ar}</span>
    </div>
  );
}

export function UmbrellaFrame({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <span className={styles.umbrella}>
      <span className={styles.umbrellaMask}>
        <Image src={src} alt={alt} fill sizes={sizes} />
      </span>
    </span>
  );
}
