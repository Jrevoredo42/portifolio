import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div style={{ width: "100%" }}>
      <HeroSection />
      <AboutSection />
      <FeaturedProjectsSection />
      <TechStackSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
