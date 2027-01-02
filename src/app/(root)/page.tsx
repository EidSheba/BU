import type { Metadata } from "next";
import styles from "@/components/home/Home.module.css";
import {
  About,
  Clients,
  Contact,
  Hero,
  Projects,
  QuoteButton,
  Services,
  Weddings,
  Why,
  YearOfWater,
} from "@/components/home/Sections";
import FooterSection from "@/components/sections/FooterSection";
import StickyNavbar from "@/components/StickyNavbar";

export const metadata: Metadata = {
  title: "Business Umbrella | Event Management & Creative Agency — Saudi Arabia",
  description:
    "Saudi Arabia's leading event management and creative agency. 500+ events, 15+ countries, 16 years of transforming visions into unforgettable live experiences, conferences, and brand activations.",
  openGraph: {
    title: "Business Umbrella | Event Management & Creative Agency",
    description:
      "Saudi Arabia's leading event management and creative agency. 500+ events, 15+ countries, 16 years of transforming visions into unforgettable live experiences.",
    url: "https://umbrella.sa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Umbrella | Event Management & Creative Agency",
    description:
      "Saudi Arabia's leading event management and creative agency. 500+ events, 15+ countries, 16 years of transforming visions into unforgettable live experiences.",
  },
};

export default function Home() {
  return (
    <main className={styles.page}>
      <StickyNavbar />
      <Hero />
      <YearOfWater />
      <Clients />
      {/* the quote button shows from here to the end of the projects */}
      <div>
        <About />
        <Services />
        <Weddings />
        <Why />
        <Projects />
        <QuoteButton />
      </div>
      <Contact />
      <FooterSection />
    </main>
  );
}
