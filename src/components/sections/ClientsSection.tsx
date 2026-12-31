"use client";

import Image from "next/image";
import styles from "./ClientsSection.module.css";
import { useLanguage } from "@/hooks/useLanguage";

// profile order
export const LOGOS = [
  { src: "/images/clients/general-entertainment-authority.png", alt: "General Entertainment Authority" },
  { src: "/images/clients/hqws.png", alt: "HQWS" },
  { src: "/images/clients/national-events-center.png", alt: "National Events Center" },
  { src: "/images/clients/channels-by-stc.png", alt: "channels by stc" },
  { src: "/images/clients/m5azn.png", alt: "M5AZN" },
  { src: "/images/clients/huawei.png", alt: "Huawei" },
  { src: "/images/clients/sela.png", alt: "Sela" },
  { src: "/images/clients/naqel-express.png", alt: "Naqel Express" },
  { src: "/images/clients/enjz.png", alt: "Enjz" },
  { src: "/images/clients/ministry-of-commerce.png", alt: "Ministry of Commerce" },
  { src: "/images/clients/ministry-of-investment.png", alt: "Ministry of Investment" },
  { src: "/images/clients/riyadh-season.png", alt: "Riyadh Season" },
  { src: "/images/clients/global-city-dammam.png", alt: "Global City Dammam" },
  { src: "/images/clients/sap.png", alt: "SAP" },
  { src: "/images/clients/saudi-business-center.png", alt: "Saudi Business Center" },
  { src: "/images/clients/moyasar.png", alt: "Moyasar" },
  { src: "/images/clients/ministry-of-culture.png", alt: "Ministry of Culture" },
  { src: "/images/clients/arena.png", alt: "Arena" },
  { src: "/images/clients/monshaat.png", alt: "Monsha'at" },
  { src: "/images/clients/thiqah.png", alt: "THIQAH" },
  { src: "/images/clients/maroof.png", alt: "Maroof" },
  { src: "/images/clients/saudi-broadcasting-authority.png", alt: "Saudi Broadcasting Authority" },
  { src: "/images/clients/wwe.png", alt: "WWE" },
  { src: "/images/clients/postage.png", alt: "Postage" },
  { src: "/images/clients/faisal-aldayel.png", alt: "Faisal Aldayel" },
  { src: "/images/clients/camel-club.png", alt: "Camel Club" },
  { src: "/images/clients/mrsool.png", alt: "Mrsool" },
  { src: "/images/clients/jt-express.png", alt: "J&T Express" },
  { src: "/images/clients/saudi-arabia-chess-championship.png", alt: "Kingdom of Saudi Arabia Chess Championship" },
  { src: "/images/clients/rice-bull-riding-co.png", alt: "Rice Bull Riding Co." },
  { src: "/images/clients/animekey-expo.png", alt: "AnimeKey Expo" },
  { src: "/images/clients/zid.png", alt: "Zid" },
  { src: "/images/clients/aramex.png", alt: "Aramex" },
  { src: "/images/clients/world-nomad-games.png", alt: "World Nomad Games" },
  { src: "/images/clients/saudi-arabian-football-federation.png", alt: "Saudi Arabian Football Federation (SAFF)" },
  { src: "/images/clients/mandobk.png", alt: "Mandobk" },
  { src: "/images/clients/hajj-hackathon.png", alt: "Hajj Hackathon" },
  { src: "/images/clients/suse.png", alt: "SUSE" },
  { src: "/images/clients/maknoon.png", alt: "Maknoon" },
  { src: "/images/clients/supercoppa.png", alt: "Supercoppa" },
  { src: "/images/clients/dr-cafe.png", alt: "dr. Cafe" },
  { src: "/images/clients/etikal.png", alt: "Etikal" },
  { src: "/images/clients/brooke-house-college-riyadh.png", alt: "Brooke House College Riyadh" },
  { src: "/images/clients/mada.png", alt: "mada" },
  { src: "/images/clients/eye-of-riyadh.png", alt: "Eye of Riyadh" },
  { src: "/images/clients/vega-international.png", alt: "Vega International" },
  { src: "/images/clients/founders-lab.png", alt: "Founders Lab" },
  { src: "/images/clients/alinma.png", alt: "Alinma" },
  { src: "/images/clients/kme.png", alt: "KME" },
  { src: "/images/clients/esc.png", alt: "ESC" },
  { src: "/images/clients/al-khibra.png", alt: "Al-Khibra Law Firm" },
  { src: "/images/clients/ezz-arabia.png", alt: "Ezz Arabia Real Estate" },
  { src: "/images/clients/salla.png", alt: "Salla" },
];

export default function ClientsSection() {
  const lang = useLanguage();
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{lang === "ar" ? "عملاؤنا" : "OUR CLIENTS"}</h2>
      </div>

      <div className={styles.track} aria-label="Client logos">
        {/* duplicate for seamless loop */}
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.list} aria-hidden={copy === 1}>
            {LOGOS.map((logo) => (
              <li key={logo.src} className={styles.item}>
                <Image
                  src={logo.src}
                  alt={copy === 1 ? "" : logo.alt}
                  fill
                  sizes="180px"
                  className={styles.logo}
                  // lazy tiles stay blank while the marquee slides them into view
                  loading="eager"
                  fetchPriority="low"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
