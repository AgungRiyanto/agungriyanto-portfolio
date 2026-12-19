import AboutSection from "@/components/AboutSection"
import ContactSection from "@/components/ContactSection"
import HeroSection from "@/components/HeroSection"
import ProjectsSection from "@/components/ProjectsSection"
import ServicesSection from "@/components/ServicesSection"
import StatsSection from "@/components/StatsSection"
import WorkExperienceSection from "@/components/WorkExperienceSection"

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <WorkExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  )
}
