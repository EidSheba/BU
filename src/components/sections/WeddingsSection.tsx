"use client";

import Image from "next/image";
import styles from "./WeddingsSection.module.css";
import { useLanguage } from "@/hooks/useLanguage";
import stage from "../../../public/images/weddings/stage.jpg";
import dessertTable from "../../../public/images/weddings/1.jpg";
import entrance from "../../../public/images/weddings/2.jpg";
import photographer from "../../../public/images/weddings/3.jpg";

const collage = [dessertTable, entrance, photographer];

const t = {
  ar: {
    title: "حفلات الزفاف",
    text: "في مظلة الأعمال، نخطّط لحفلات الزفاف ونصمّمها وننفّذها بما يعكس ذوق العروسين، ويراعي طبيعة المكان وعدد الضيوف. نطوّر فكرة الحفل وهويته البصرية، وننسّق الديكور والإضاءة والضيافة والتصوير، وندير الموردين وفرق العمل في الموقع لضمان انسيابية الحفل من استقبال الضيوف حتى ختام المناسبة.",
    items: [
      "تنفيذ وتجهيز القاعة",
      "التخطيط وإدارة الموردين",
      "الضيافة وتجربة الضيوف",
      "تصميم الهوية والديكور",
      "التصوير والإشراف يوم الحفل",
      "الإضاءة والصوت وبرنامج الحفل",
    ],
    stageAlt: "منصة زفاف بزخارف على شكل أزهار وأوراق كريستالية معلقة",
    alts: [
      "طاولة حلويات مزينة بالزهور والشموع",
      "مدخل قاعة الزفاف بتنسيقات الزهور والشموع",
      "مصورة من فريق مظلة الأعمال تلتقط صورة للعروس",
    ],
  },
  en: {
    title: "Weddings",
    text: "At Business Umbrella, we plan, design, and deliver weddings that reflect each couple’s style and suit the venue and guest count. We develop the wedding concept and visual identity, coordinate decorations, lighting, catering, and photography, and manage vendors and on-site teams to ensure the celebration runs smoothly from the first guest’s arrival to the end of the event.",
    items: [
      "Venue Setup & Production",
      "Planning & Vendor Management",
      "Hospitality & Guest Experience",
      "Design of Visual Identity & Decorations",
      "Photography & On-Site Coordination",
      "Lighting, Sound & Wedding Programme",
    ],
    stageAlt: "Wedding stage with flower-shaped decor and hanging crystal leaves",
    alts: [
      "Dessert table styled with flowers and candles",
      "Wedding hall entrance with floral arrangements and candles",
      "Business Umbrella photographer taking a picture of the bride",
    ],
  },
};

export default function WeddingsSection() {
  const c = t[useLanguage()];

  return (
    <section id="weddings" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>{c.title}</h2>
        <p className={styles.text}>{c.text}</p>
        <Image
          className={styles.stage}
          src={stage}
          alt={c.stageAlt}
          sizes="(max-width: 1148px) 100vw, 1100px"
        />
        <ul className={styles.items}>
          {c.items.map((item) => (
            <li key={item} className={styles.item}>{item}</li>
          ))}
        </ul>
        <div className={styles.collage}>
          {collage.map((photo, i) => (
            // flex-grow = aspect ratio, so photos in a row share one height uncropped
            <div key={photo.src} className={styles.photo} style={{ flexGrow: photo.width / photo.height }}>
              <Image
                src={photo}
                alt={c.alts[i]}
                sizes={photo.width > photo.height ? "(max-width: 600px) 100vw, 600px" : "(max-width: 600px) 50vw, 260px"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
