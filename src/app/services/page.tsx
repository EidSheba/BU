import StickyNavbar from "@/components/StickyNavbar";
import FooterSection from "@/components/sections/FooterSection";
import ServicesTitle from "@/components/sections/ServicesTitle";
import ServicesListSection from "@/components/sections/ServicesListSection";
import WeddingsSection from "@/components/sections/WeddingsSection";

export const metadata = {
  title: "Services — Business Umbrella | Event Management, Creative & More",
  description:
    "Explore Business Umbrella's services: event management, corporate events and promotion, experiences and occasions, experience and identity design, booth fabrication, on-site operations, documentation and promotional gifts.",
  openGraph: {
    title: "Services — Business Umbrella | Event Management & Creative",
    description:
      "Event management, corporate events, weddings and occasions, design, fabrication, on-site operations, documentation and promotional gifts across Saudi Arabia, UAE, and Egypt.",
    url: "https://umbrella.sa/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Business Umbrella | Event Management & Creative",
    description:
      "Event management, corporate events, weddings and occasions, design, fabrication, on-site operations, documentation and promotional gifts across Saudi Arabia, UAE, and Egypt.",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <StickyNavbar />
      <ServicesTitle />
      <ServicesListSection />
      <WeddingsSection />
      <FooterSection />
    </main>
  );
}
