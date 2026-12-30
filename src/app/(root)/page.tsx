import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import ScrollRevealText from "@/components/sections/ScrollRevealText";
import StackSection from "@/components/sections/StackSection";
import WorkSliderSection from "@/components/sections/WorkSliderSection";
import AboutIntroSection from "@/components/sections/AboutIntroSection";
import WhySection from "@/components/sections/WhySection";
import ServicesTitle from "@/components/sections/ServicesTitle";
import ServicesListSection from "@/components/sections/ServicesListSection";
import ProjectsBento from "@/components/sections/ProjectsBento";
import ClientsSection from "@/components/sections/ClientsSection";
import ContactSection from "@/components/sections/ContactSection";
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
    <main>
      <StickyNavbar />
      <HeroSection />
      <ScrollRevealText
        group2={["one umbrella", "endless ideas"]}
        group2_ar={["مظلة واحدة", "أفكار بلا حدود"]}
      />
      <AboutIntroSection />
      <StackSection />
      <WhySection />
      <ServicesTitle as="h2" />
      <ServicesListSection />
      <WorkSliderSection />
      <ProjectsBento />
      <ClientsSection />
      <ContactSection withHeading />
      <FooterSection />
    </main>
  );
}
