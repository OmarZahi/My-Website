import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { AchievementsSection } from '@/components/sections/AchievementsSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { ActivitiesSection } from '@/components/sections/ActivitiesSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <ProjectsSection />
      <SkillsSection />
      <GallerySection />
      <ActivitiesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
