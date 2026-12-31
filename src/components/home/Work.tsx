"use client";

import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/sections/ContactSection";
import { LOGOS } from "@/components/sections/ClientsSection";
import { getProjectBySlug } from "@/data/projects";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionDivider, SectionHeader, UmbrellaFrame, accent } from "./shared";
import Squares from "./Squares";
import styles from "./Work.module.css";

// profile order, with the pixel size of each page's logo in images/brand/projects
const PROJECT_PAGES: [slug: string, logoWidth: number, logoHeight: number][] = [
  ["chess-championship", 350, 172],
  ["ksu-dentistry-ceremony", 134, 138],
  ["hajj-hackathon", 205, 105],
  ["sap", 130, 67],
  ["riyadh-season-sponsors-ceremony", 110, 169],
  ["suse-experts-days", 123, 72],
  ["anime-key", 119, 140],
  ["mada", 159, 54],
  ["otr-elkalam", 130, 75],
  ["world-nomad-games", 107, 109],
  ["thiqah", 112, 86],
  ["iec-expo-2022", 102, 114],
  ["iec-expo-2024", 103, 114],
  ["iec-360", 224, 113],
  ["princess-nourah-graduates-forum", 371, 92],
  ["dental-society-kafd", 281, 131],
  ["rice-bull-riding-co", 112, 101],
  ["founding-day-brooke-house", 112, 143],
  ["italian-super-cup", 131, 178],
  ["camel-club", 133, 69],
  ["sata-liwan", 128, 130],
  ["riyadh-season", 110, 169],
];

// where the profile page places the photos differently from the list's hero and gallery
const PHOTO_ORDER: Record<string, number[]> = {
  "riyadh-season-sponsors-ceremony": [1, 0, 2],
  "anime-key": [2, 1, 0],
  "dental-society-kafd": [0, 2, 1],
  "rice-bull-riding-co": [0, 2, 1],
  "camel-club": [1, 2, 0],
};

export function Projects() {
  const lang = useLanguage();
  const isAr = lang === "ar";
  return (
    <>
      <SectionDivider
        id="projects"
        color="var(--bu-purple)"
        title={{ en: "Our Projects", ar: "أعمالنا" }}
        photos={[
          "/images/dividers/booths.jpg",
          "/images/dividers/projects-2.jpg",
          "/images/dividers/projects-3.jpg",
        ]}
      />
      <section style={accent("var(--bu-purple)")}>
        {PROJECT_PAGES.map(([slug, logoWidth, logoHeight]) => {
          const project = getProjectBySlug(slug)!;
          const name = project.profile ?? project;
          const title = isAr ? name.title_ar : name.title;
          const edition = isAr ? project.profile?.edition_ar : project.profile?.edition;
          const all = [project.heroImg, ...project.gallery];
          const photos = PHOTO_ORDER[slug]?.map((i) => all[i]) ?? all;
          return (
            <article key={slug} className={styles.project}>
              <SectionHeader
                en="Our Projects"
                ar="أعمالنا"
                color="var(--bu-purple)"
                logo={
                  <span data-reveal="fade">
                    <Image
                      src={`/images/brand/projects/${slug}.png`}
                      alt=""
                      width={logoWidth}
                      height={logoHeight}
                      className={styles.logo}
                    />
                  </span>
                }
              />
              <div className={styles.body}>
                <Link href={`/projects/${slug}`} className={styles.photos} aria-label={title}>
                  {photos.map((src, i) => (
                    <span key={src} data-reveal="turn" data-step={i * 2}>
                      <span className={styles.lift}>
                        <UmbrellaFrame src={src} alt="" sizes="(max-width: 640px) 140vw, 750px" />
                      </span>
                    </span>
                  ))}
                </Link>
                <div className={styles.text} data-reveal="rise" data-step="2">
                  <h3>{title}</h3>
                  <p>{isAr ? project.overview_ar : project.overview}</p>
                  {edition && <p className={styles.edition}>{edition}</p>}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}

export function Clients() {
  return (
    <>
      <SectionDivider
        id="clients"
        color="var(--bu-yellow)"
        title={{ en: "OUR CLIENTS", ar: "عملاؤنا" }}
        photos={[
          "/images/dividers/clients-1.jpg",
          "/images/dividers/clients-2.jpg",
          "/images/dividers/booths.jpg",
        ]}
      />
      <section>
        <SectionHeader en="Our Clients" ar="عملاؤنا" color="var(--bu-yellow)" darkText />
        <ul className={styles.logos}>
          {LOGOS.map((logo, i) => (
            <li key={logo.src} data-reveal="rise" data-step={i % 6}>
              <Image src={logo.src} alt={logo.alt} fill sizes="(max-width: 640px) 30vw, 170px" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Contact() {
  const isAr = useLanguage() === "ar";
  return (
    <div id="contact" className={styles.anchor}>
      <section className={styles.contact}>
        <h2 className="sr-only">{isAr ? "تواصل معنا" : "Contact Us"}</h2>
        <div className={styles.names} dir="ltr">
          <span lang="en">Business Umbrella</span>
          <span lang="ar">مظلة الأعمال</span>
        </div>
        <div className={styles.details}>
          <span className={styles.line} data-reveal="grow-y" aria-hidden="true" />
          <address>
            <a href="tel:+966112666627" dir="ltr" data-reveal="rise">+966 11 266 6627</a>
            <a href="mailto:hello@umbrella.sa" data-reveal="rise" data-step="1">hello@umbrella.sa</a>
            <a href="https://umbrella.sa" data-reveal="rise" data-step="2">https://umbrella.sa</a>
            <span data-reveal="rise" data-step="3">
              {isAr ? "المملكة العربية السعودية" : "Kingdom of Saudi Arabia"}
            </span>
          </address>
          <span className={styles.line} data-reveal="grow-y" aria-hidden="true" />
        </div>
        <div className={styles.names} dir="ltr" aria-hidden="true">
          <strong lang="en">Contact Us</strong>
          <Image src="/images/brand/umbrella-about.svg" alt="" width={28} height={23} />
          <strong lang="ar">تواصل معنا</strong>
        </div>
      </section>
      <div data-reveal="rise">
        <ContactSection />
      </div>
    </div>
  );
}

export function BackCover() {
  return (
    <section className={styles.back}>
      <Squares />
      <span className={styles.tab} data-reveal="drop" lang="en" aria-hidden="true">PROFILE</span>
      <div data-reveal="rise">
        <Image src="/images/brand/logo.svg" alt="Business Umbrella" width={680} height={244} />
      </div>
    </section>
  );
}
