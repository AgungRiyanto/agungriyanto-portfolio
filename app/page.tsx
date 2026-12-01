import AboutSection from "@/components/AboutSection"
import HeroSection from "@/components/HeroSection"
import ProjectsSection from "@/components/ProjectsSection"
import WorkExperienceSection from "@/components/WorkExperienceSection"

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <HeroSection />
      <AboutSection />
      <WorkExperienceSection />
      <ProjectsSection />
    </main>
  )
}
