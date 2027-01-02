"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LOGOS } from "@/components/sections/ClientsSection";
import ContactSection from "@/components/sections/ContactSection";
import { PROJECTS_DATA, getProjectBySlug } from "@/data/projects";
import { SERVICES_DATA } from "@/data/services";
import { useLanguage } from "@/hooks/useLanguage";
import styles from "./Home.module.css";

const accent = (color: string) => ({ "--accent": color }) as CSSProperties;

/** Umbrella icon and heading. Gold and yellow are too light for text: keep the words dark. */
function Title({ icon, color, darkText, children }: { icon: string; color: string; darkText?: boolean; children: string }) {
  return (
    <div className={styles.title} style={accent(darkText ? "var(--bu-dark)" : color)} data-reveal="rise">
      <Image src={`/images/brand/umbrella-${icon}.svg`} alt="" width={48} height={40} />
      <h2>{children}</h2>
    </div>
  );
}

export function Hero() {
  const isAr = useLanguage() === "ar";
  return (
    <section className={styles.hero} id="hero">
      <Image src="/images/brand/umbrella-top.svg" alt="" width={280} height={280} className={styles.umbrella} loading="eager" />
      <h1>{isAr ? "تحت مظلة واحدة" : "Under One Umbrella"}</h1>
      <p>{isAr ? "إدارة وتنظيم المعارض والمؤتمرات" : "Exhibitions & Conferences Management and Organisation"}</p>
      <div className={styles.actions}>
        <Link href="/quote" className={`${styles.btn} ${styles.primary}`}>
          {isAr ? "طلب تسعيرة" : "Get a quote"}
        </Link>
        <a href="#projects" className={styles.btn}>
          {isAr ? "أعمالنا" : "Our work"}
        </a>
      </div>
    </section>
  );
}

export function YearOfWater() {
  return (
    <div className={styles.water}>
      <Image src="/images/brand/water-mark.svg" alt="عام الماء 2027 — Year of Water 2027" width={298} height={349} />
    </div>
  );
}

const FIRST_LOGOS = 18; // full rows in both the 3 and 6 column grids

function Logos({ logos }: { logos: typeof LOGOS }) {
  return (
    <ul className={styles.logos}>
      {logos.map((logo) => (
        <li key={logo.src}>
          <Image src={logo.src} alt={logo.alt} fill sizes="(max-width: 640px) 30vw, 170px" />
        </li>
      ))}
    </ul>
  );
}

export function Clients() {
  const isAr = useLanguage() === "ar";
  return (
    <section id="clients" className={styles.section}>
      <Title icon="clients" color="var(--bu-yellow)" darkText>{isAr ? "عملاؤنا" : "Our Clients"}</Title>
      <div data-reveal="rise">
        <Logos logos={LOGOS.slice(0, FIRST_LOGOS)} />
        <details className={styles.more}>
          <summary className={styles.btn}>
            <span>{isAr ? "عرض الكل" : "Show all"}</span>
            <span>{isAr ? "عرض أقل" : "Show less"}</span>
          </summary>
          <Logos logos={LOGOS.slice(FIRST_LOGOS)} />
        </details>
      </div>
    </section>
  );
}

const ABOUT = {
  en: [
    "At Business Umbrella, we bring together creativity, planning, and execution to deliver integrated experiences across conferences, exhibitions, and events. From the initial concept to the finest detail, we collaborate with our partners to transform ideas into impactful experiences and memorable moments.",
    "At Business Umbrella, we provide integrated solutions for planning and implementing exhibitions and events, combining creativity in design and efficiency in operations to transform our clients’ ideas into exceptional experiences that achieve their goals and leave a lasting impact.",
  ],
  ar: [
    "في مظلة الأعمال، نجمع الإبداع والتخطيط والتنفيذ لتقديم تجارب متكاملة في المؤتمرات والمعارض والفعاليات من أول تصور حتى آخر تفصيل، نعمل مع شركائنا لتحويل الأفكار إلى حضور مؤثر وتجارب تستحق التذكر",
    "نقدم في مظلة الأعمال حلولًا متكاملة لتخطيط وتنفيذ المعارض والفعاليات، تجمع بين الإبداع في التصميم والكفاءة في التشغيل، لنحوّل أفكار عملائنا إلى تجارب استثنائية تحقق أهدافهم وتترك أثرًا مستدامًا",
  ],
};

export function About() {
  const lang = useLanguage();
  return (
    <section id="about" className={styles.section}>
      <Title icon="about" color="var(--bu-green)">{lang === "ar" ? "من نحن" : "About Us"}</Title>
      <div className={styles.prose} data-reveal="rise">
        {ABOUT[lang].map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}

// Weddings has its own section below
const SERVICES = SERVICES_DATA.filter((s) => s.slug !== "weddings");
// where the first photo of a service is black and white, show a colour one
const CARD_PHOTO: Record<string, number> = { "design-booth-fabrication": 1, "fabrication-execution": 2 };

export function Services() {
  const isAr = useLanguage() === "ar";
  return (
    <section id="services" className={styles.section}>
      <Title icon="services" color="var(--bu-blue)">{isAr ? "خدماتنا" : "Our Services"}</Title>
      <ul className={styles.services} data-reveal="rise">
        {SERVICES.map((service) => (
          <li key={service.slug}>
            <Link href="/services">
              <span className={styles.photo}>
                <Image
                  src={service.images[CARD_PHOTO[service.slug] ?? 0]}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 390px"
                />
              </span>
              <h3>{isAr ? service.title_ar : service.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const WEDDING_INTRO = {
  en: "At Business Umbrella, we plan, design, and deliver weddings that reflect each couple’s style and suit the venue and guest count. We develop the wedding concept and visual identity, coordinate decorations, lighting, catering, and photography, and manage vendors and on-site teams to ensure the celebration runs smoothly from the first guest’s arrival to the end of the event.",
  ar: "في مظلة الأعمال، نخطّط لحفلات الزفاف ونصمّمها وننفّذها بما يعكس ذوق العروسين، ويراعي طبيعة المكان وعدد الضيوف. نطوّر فكرة الحفل وهويته البصرية، وننسّق الديكور والإضاءة والضيافة والتصوير، وندير الموردين وفرق العمل في الموقع لضمان انسيابية الحفل من استقبال الضيوف حتى ختام المناسبة",
};

const WEDDING_SERVICES = [
  { icon: "venue-setup", en: "Venue Setup & Production", ar: "تنفيذ وتجهيز القاعة" },
  { icon: "planning", en: "Planning & Vendor Management", ar: "التخطيط وإدارة الموردين" },
  { icon: "hospitality", en: "Hospitality & Guest Experience", ar: "الضيافة وتجربة الضيوف" },
  { icon: "design", en: "Design of Visual Identity & Decorations", ar: "تصميم الهوية والديكور" },
  { icon: "photography", en: "Photography & On-Site Coordination", ar: "التصوير والإشراف يوم الحفل" },
  { icon: "lighting", en: "Lighting, Sound & Wedding Programme", ar: "الإضاءة والصوت وبرنامج الحفل" },
];

export function Weddings() {
  const lang = useLanguage();
  return (
    <section id="weddings" className={styles.section}>
      <Title icon="weddings" color="#c5a03d" darkText>{lang === "ar" ? "حفلات الزفاف" : "Weddings"}</Title>
      <div className={styles.stage} data-reveal="rise">
        <Image
          src="/images/weddings/stage.jpg"
          alt={lang === "ar" ? "منصة حفل زفاف" : "Wedding stage"}
          fill
          sizes="(max-width: 1100px) 100vw, 1000px"
        />
      </div>
      <div className={styles.prose} data-reveal="rise">
        <p>{WEDDING_INTRO[lang]}</p>
      </div>
      <ul className={`${styles.icons} ${styles.gold}`} data-reveal="rise">
        {WEDDING_SERVICES.map((item) => (
          <li key={item.icon}>
            <Image src={`/images/brand/icons/weddings-${item.icon}.svg`} alt="" width={40} height={40} />
            <p>{item[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// profile order
const WHY_POINTS = [
  { en: "Specialized Team", ar: "فريق متخصص" },
  { en: "Large-Scale Event Expertise", ar: "خبرة في الفعاليات الكبرى" },
  { en: "Professional Execution", ar: "تنفيذ احترافي" },
  { en: "End-to-End Solutions", ar: "حلول متكاملة" },
  { en: "Results That Matter", ar: "نتائج تصنع الفرق" },
  { en: "In-House Production", ar: "مصنع تنفيذ متكامل" },
];

export function Why() {
  const lang = useLanguage();
  return (
    <section id="why" className={styles.section}>
      <Title icon="why" color="var(--bu-burgundy)">
        {lang === "ar" ? "لماذا مظلة الأعمال" : "Why Business Umbrella"}
      </Title>
      <ul className={styles.icons} data-reveal="rise">
        {WHY_POINTS.map((point, i) => (
          <li key={point.en}>
            <Image src={`/images/brand/icons/why-${i + 1}.png`} alt="" width={56} height={56} />
            <p>{point[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FEATURED = [
  "riyadh-season",
  "italian-super-cup",
  "world-nomad-games",
  "chess-championship",
  "hajj-hackathon",
  "iec-360",
].map((slug) => getProjectBySlug(slug)!);

export function Projects() {
  const isAr = useLanguage() === "ar";
  return (
    <section id="projects" className={styles.section}>
      <Title icon="projects" color="var(--bu-purple)">{isAr ? "أعمالنا" : "Our Projects"}</Title>
      <ul className={styles.projects} data-reveal="rise">
        {FEATURED.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>
              <span className={styles.octagonShadow}>
                <span className={styles.octagon}>
                  <Image src={project.heroImg} alt="" fill sizes="(max-width: 640px) 60vw, 450px" />
                </span>
              </span>
              <h3>{isAr ? project.title_ar : project.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <Link href="/projects" className={styles.btn}>
          {isAr ? `عرض الكل (${PROJECTS_DATA.length})` : `View all ${PROJECTS_DATA.length}`}
        </Link>
      </div>
    </section>
  );
}

/** Sticks to the bottom of the screen while its parent is in view, so it needs no scroll script. */
export function QuoteButton() {
  const isAr = useLanguage() === "ar";
  return (
    <div className={styles.dock}>
      <Link href="/quote" className={`${styles.btn} ${styles.primary}`}>
        {isAr ? "طلب تسعيرة" : "Get a quote"}
      </Link>
    </div>
  );
}

export function Contact() {
  const isAr = useLanguage() === "ar";
  return (
    <div id="contact" className={styles.contact}>
      <Title icon="contact" color="var(--bu-red)">{isAr ? "تواصل معنا" : "Contact Us"}</Title>
      <ContactSection />
    </div>
  );
}
