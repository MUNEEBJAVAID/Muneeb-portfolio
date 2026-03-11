
import AboutSection from "./sections/AboutSection";
import ExperienceSection from "./sections/ExperienceSection";
import HeroSection from "./sections/HeroSection";
import SkillsSection from "./sections/SkillsSection";
import TestimonialSection from "./sections/TestimonialSection";
import { EducationSection } from "./sections/EducationSection";
import { ProjectsSection } from "./sections/ProjectSection";
import { AchievementsSection } from "./sections/AchievementsSection";
import CertificationSection from "./sections/CertificationSection";
import { ContactSection } from "./sections/ContactSection";

function PortfolioContent() {
  return <>
    <HeroSection />
    <AboutSection />
    <TestimonialSection />
    <SkillsSection />
    <ExperienceSection />
    <EducationSection />
    <ProjectsSection />
    <AchievementsSection />
    <CertificationSection />
    <ContactSection />
  </>;
}

export default PortfolioContent;
