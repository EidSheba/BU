import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Cover from "@/components/home/Cover";
import HomeReveal from "@/components/home/HomeReveal";
import { About, IndexSection, Mission, UnderOneUmbrella, YearOfWater } from "@/components/home/Intro";
import { Services, Weddings, Why } from "@/components/home/Offer";
import { BackCover, Clients, Contact, Projects } from "@/components/home/Work";
import FooterSection from "@/components/sections/FooterSection";
import StickyNavbar from "@/components/StickyNavbar";

// inlined, so the cover can reveal the drawing part by part
const DRAWING = readFileSync(join(process.cwd(), "public/images/brand/cover-drawing.svg"), "utf8");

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
    <HomeReveal>
      <StickyNavbar />
      <Cover drawing={DRAWING} />
      <UnderOneUmbrella />
      <IndexSection />
      <YearOfWater />
      <About />
      <Mission />
      <Services />
      <Weddings />
      <Why />
      <Projects />
      <Clients />
      <Contact />
      <BackCover />
      <FooterSection />
    </HomeReveal>
  );
}
