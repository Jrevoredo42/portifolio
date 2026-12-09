import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import {
  getCertificates,
  getExperiences,
  getProjects,
  getSiteAssets,
  getTechnologies,
} from "@/lib/portfolio-data";

export default async function HomePage() {
  const [projects, technologies, experiences, certificates, siteAssets] =
    await Promise.all([
      getProjects(),
      getTechnologies(),
      getExperiences(),
      getCertificates(),
      getSiteAssets(),
    ]);

  return (
    <div style={{ width: "100%" }}>
      <HeroSection portraitUrl={siteAssets.hero_portrait ?? ""} />
      <AboutSection
        imageUrl={siteAssets.about_presenting ?? ""}
        certificatesCount={certificates.length}
        technologiesCount={technologies.length}
      />
      <FeaturedProjectsSection initialProjects={projects} />
      <TechStackSection initialTechStack={technologies} />
      <ExperienceSection
        initialExperiences={experiences}
        spotlightUrl={siteAssets.experience_spotlight ?? ""}
      />
      <ContactSection />
    </div>
  );
}
