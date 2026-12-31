"use client";

import Image from "next/image";
import { SERVICES_DATA } from "@/data/services";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionDivider, SectionHeader, accent } from "./shared";
import styles from "./Offer.module.css";

// Weddings has its own section below
const GROUPS = SERVICES_DATA.filter((s) => s.slug !== "weddings");

export function Services() {
  const lang = useLanguage();
  return (
    <>
      <SectionDivider
        id="services"
        color="var(--bu-blue)"
        title={{ en: "Our Services", ar: "خدماتنا" }}
        photos={[
          "/images/dividers/services-1.jpg",
          "/images/dividers/services-2.jpg",
          "/images/dividers/services-3.jpg",
        ]}
      />
      <section style={accent("var(--bu-blue)")}>
        <SectionHeader en="Our Services" ar="خدماتنا" color="var(--bu-blue)" />
        {GROUPS.map((group) => (
          <div key={group.slug} className={styles.group}>
            <h3 className={styles.groupTitle} dir="ltr">
              <span lang="en" data-reveal="rise">{group.title}</span>
              <span lang="ar" dir="rtl" data-reveal="rise" data-step="1">{group.title_ar}</span>
            </h3>
            {/* focusable, so the sideways scroll on phones works from a keyboard */}
            <ul className={styles.columns} tabIndex={0} aria-label={lang === "ar" ? group.title_ar : group.title}>
              {group.features.map((feature, i) => {
                const label = lang === "ar" ? group.features_ar[i] : feature;
                return (
                  <li key={feature}>
                    <div data-reveal="pop" data-step={i * 2}>
                      <Image src={`/images/brand/icons/${group.slug}-${i + 1}.svg`} alt="" width={56} height={56} />
                    </div>
                    <span className={styles.underline} data-reveal="grow-x" data-step={i * 2 + 1} aria-hidden="true" />
                    <p data-reveal="rise" data-step={i * 2 + 1}>{label}</p>
                    <div className={styles.photo} data-reveal="unmask" data-step={i * 2 + 2}>
                      <Image
                        src={group.images[i]}
                        alt={label}
                        fill
                        sizes="(max-width: 640px) 110vw, 45vw"
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
      <SectionDivider
        color="var(--bu-blue)"
        photos={[
          "/images/dividers/services-end-1.jpg",
          "/images/dividers/services-end-2.jpg",
          "/images/dividers/services-end-3.jpg",
        ]}
      />
    </>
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
    <>
      <SectionDivider
        id="weddings"
        color="var(--bu-gold)"
        title={{ en: "Weddings", ar: "حفلات الزفاف" }}
        photos={[
          "/images/dividers/weddings-1.jpg",
          "/images/dividers/weddings-2.jpg",
          "/images/dividers/weddings-3.jpg",
        ]}
      />
      <section style={accent("#c5a03d")}>
        <SectionHeader en="Weddings" ar="حفلات الزفاف" color="#c5a03d" darkText />
        <div className={styles.intro}>
          <span className={styles.goldBar} data-reveal="grow-y" aria-hidden="true" />
          <p data-reveal="lines" data-step="2">{WEDDING_INTRO[lang]}</p>
        </div>
        <div className={styles.stage}>
          <div data-reveal="settle">
            <Image
              src="/images/weddings/stage.jpg"
              alt={lang === "ar" ? "منصة حفل زفاف" : "Wedding stage"}
              fill
              sizes="(max-width: 1100px) 100vw, 1000px"
            />
          </div>
        </div>
        <ul className={styles.ringed}>
          {WEDDING_SERVICES.map((item, i) => (
            <li key={item.icon} data-reveal="rise" data-step={i % 3}>
              <span className={styles.ringWrap}>
                <span className={styles.ring} data-reveal="draw" data-step={(i % 3) + 3} aria-hidden="true" />
                <Image src={`/images/brand/icons/weddings-${item.icon}.svg`} alt="" width={40} height={40} />
              </span>
              <p>{item[lang]}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

// left column, right column, row by row, as the profile places them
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
    <>
      {/* dark opener: "WHY" turns into the BU mark as you scroll */}
      <div id="why" className={styles.dunes} data-scrub-root aria-hidden="true">
        <span>
          <Image src="/images/why-bu/why.jpg" alt="" fill sizes="100vw" />
        </span>
        <span data-scrub="in">
          <Image src="/images/why-bu/bu.jpg" alt="" fill sizes="100vw" />
        </span>
      </div>
      <section className={styles.why}>
        <h2 className="sr-only">{lang === "ar" ? "لماذا مظلة الأعمال" : "Why Business Umbrella"}</h2>
        <div className={styles.whyGrid} dir="ltr">
          <div className={styles.center} data-reveal="scale">
            <span lang="en" aria-hidden="true">Why</span>
            <Image src="/images/brand/logo-short.svg" alt="BU" width={221} height={244} />
            <span lang="ar" aria-hidden="true">لماذا</span>
          </div>
          <ul>
            {WHY_POINTS.map((point, i) => (
              <li key={point.en}>
                <div data-reveal="rise" data-step={i + 4}>
                  <Image src={`/images/brand/icons/why-${i + 1}.png`} alt="" width={56} height={56} />
                  <p dir="auto">{point[lang]}</p>
                </div>
                <span className={styles.connector} aria-hidden="true">
                  <span data-reveal="grow-x" data-step={i} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
