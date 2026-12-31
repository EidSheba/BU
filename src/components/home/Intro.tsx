"use client";

import Image from "next/image";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionDivider, SectionHeader, accent } from "./shared";
import styles from "./Intro.module.css";

export function UnderOneUmbrella() {
  return (
    <section className={styles.under}>
      <div className={styles.umbrellaBig} data-reveal="scale">
        <Image src="/images/brand/umbrella-top.svg" alt="" width={360} height={360} data-scrub="spin" />
      </div>
      <h2>
        <span className={styles.clip}>
          <span data-reveal="title" lang="ar" dir="rtl">تحت مظلة واحدة</span>
        </span>
        <span className={styles.clip}>
          <span data-reveal="title" data-step="2" lang="en" dir="ltr">Under One Umbrella</span>
        </span>
      </h2>
    </section>
  );
}

const INDEX = [
  { id: "services", icon: "services", color: "var(--bu-blue)", en: "Our Services", ar: "خدماتنا" },
  { id: "weddings", icon: "weddings", color: "#c5a03d", en: "Weddings", ar: "حفلات الزفاف" },
  { id: "why", icon: "why", color: "var(--bu-burgundy)", en: "Why Business Umbrella", ar: "لماذا مظلة الأعمال" },
  { id: "projects", icon: "projects", color: "var(--bu-purple)", en: "Our Projects", ar: "أعمالنا" },
  { id: "clients", icon: "clients", color: "var(--bu-yellow)", en: "Our Clients", ar: "عملاؤنا" },
  { id: "contact", icon: "contact", color: "var(--bu-red)", en: "Contact Us", ar: "تواصل معنا" },
];

export function IndexSection() {
  return (
    <nav className={styles.index} aria-label="Index" dir="ltr">
      <div className={styles.indexHead}>
        <h2>
          <span lang="ar">الفهرس</span>
          <span lang="en">Index</span>
        </h2>
        <span className={styles.indexLine} data-reveal="grow-y" aria-hidden="true" />
      </div>

      <ul>
        <li data-reveal="pop">
          <a href="#about" className={styles.indexAbout} style={accent("var(--bu-green)")}>
            <Image src="/images/brand/umbrella-about.svg" alt="" width={113} height={94} />
            <span lang="ar" dir="rtl">مقدمة موجزة عن مظلة الأعمال</span>
          </a>
        </li>
        {INDEX.map((item, i) => (
          <li key={item.id} data-reveal="pop" data-step={i + 1}>
            <a href={`#${item.id}`} style={accent(item.color)}>
              <Image src={`/images/brand/umbrella-${item.icon}.svg`} alt="" width={34} height={28} />
              <span>
                <span lang="ar" dir="rtl">{item.ar}</span>
                <span lang="en" dir="ltr">{item.en}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function YearOfWater() {
  return (
    <section className={styles.water}>
      <div className={styles.rings} data-loop aria-hidden="true" />
      <div className={styles.mark} data-reveal="rise">
        <Image src="/images/brand/water-mark.svg" alt="عام الماء 2027 — Year of Water 2027" width={298} height={349} />
      </div>
    </section>
  );
}

const ABOUT = {
  en: "At Business Umbrella, we bring together creativity, planning, and execution to deliver integrated experiences across conferences, exhibitions, and events. From the initial concept to the finest detail, we collaborate with our partners to transform ideas into impactful experiences and memorable moments.",
  ar: "في مظلة الأعمال، نجمع الإبداع والتخطيط والتنفيذ لتقديم تجارب متكاملة في المؤتمرات والمعارض والفعاليات من أول تصور حتى آخر تفصيل، نعمل مع شركائنا لتحويل الأفكار إلى حضور مؤثر وتجارب تستحق التذكر",
};

export function About() {
  const lang = useLanguage();
  return (
    <>
      <SectionDivider
        id="about"
        color="var(--bu-green)"
        title={{ en: "About Business Umbrella", ar: "مقدمة موجزة عن مظلة الأعمال" }}
        photos={[
          "/images/dividers/about-1.jpg",
          "/images/dividers/about-2.jpg",
          "/images/dividers/about-3.jpg",
        ]}
      />
      <section style={accent("var(--bu-green)")}>
        <SectionHeader en="About Us" ar="من نحن" color="var(--bu-green)" />
        <div className={styles.framed}>
          <div className={styles.framedTop}>
            <span data-reveal="grow-x" aria-hidden="true" />
            <h3>{lang === "ar" ? "من نحن" : "About Us"}</h3>
            <span data-reveal="grow-x" aria-hidden="true" />
          </div>
          <div className={styles.framedBody}>
            <span className={styles.sideStart} data-reveal="grow-y" aria-hidden="true" />
            <span className={styles.sideEnd} data-reveal="grow-y" aria-hidden="true" />
            <p data-reveal="lines">{ABOUT[lang]}</p>
          </div>
          <div className={styles.framedBottom}>
            <span data-reveal="grow-x" data-step="4" aria-hidden="true" />
            <div data-reveal="wipe" data-step="6">
              <Image
                src={`/images/brand/signature-${lang}.png`}
                alt={lang === "ar" ? "مظلة الأعمال" : "BU Team"}
                width={lang === "ar" ? 252 : 248}
                height={lang === "ar" ? 73 : 80}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const MISSION = {
  en: "At Business Umbrella, we provide integrated solutions for planning and implementing exhibitions and events, combining creativity in design and efficiency in operations to transform our clients’ ideas into exceptional experiences that achieve their goals and leave a lasting impact.",
  ar: "نقدم في مظلة الأعمال حلولًا متكاملة لتخطيط وتنفيذ المعارض والفعاليات، تجمع بين الإبداع في التصميم والكفاءة في التشغيل، لنحوّل أفكار عملائنا إلى تجارب استثنائية تحقق أهدافهم وتترك أثرًا مستدامًا",
};

export function Mission() {
  const lang = useLanguage();
  return (
    <>
      <SectionDivider
        color="var(--bu-green)"
        title={{ en: "OUR MISSION", ar: "رسالتنا" }}
        photos={[
          "/images/dividers/mission-1.jpg",
          "/images/dividers/mission-2.jpg",
          "/images/dividers/mission-3.jpg",
        ]}
      />
      <section>
        <SectionHeader en="Our Mission" ar="رسالتنا" color="var(--bu-green)" />
        <div className={styles.mission}>
          <span data-reveal="grow-y" aria-hidden="true" />
          <div>
            <h3>{lang === "ar" ? "رسالتنا" : "Our Mission"}</h3>
            <p data-reveal="lines" data-step="2">{MISSION[lang]}</p>
          </div>
        </div>
      </section>
    </>
  );
}
