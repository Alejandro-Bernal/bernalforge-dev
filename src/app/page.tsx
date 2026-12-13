import { BuiltSection } from "@/components/sections/BuiltSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ForgeSection } from "@/components/sections/ForgeSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ForgeSection />
      <ServicesSection />
      <BuiltSection />
      <ContactSection />
    </>
  );
}
