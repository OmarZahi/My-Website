// Export all components for easier imports

// Common components
export { Navbar } from '@/components/common/Navbar'
export { Footer } from '@/components/common/Footer'

// Section components
export { HeroSection } from '@/components/sections/HeroSection'
export { AboutSection } from '@/components/sections/AboutSection'
export { AchievementsSection } from '@/components/sections/AchievementsSection'
export { ProjectsSection } from '@/components/sections/ProjectsSection'
export { GallerySection } from '@/components/sections/GallerySection'
export { ActivitiesSection } from '@/components/sections/ActivitiesSection'
export { ContactSection } from '@/components/sections/ContactSection'

// UI components
export { FadeIn, SlideUp, ScaleIn, HoverScale } from '@/components/ui/motion'
export { SectionWrapper, Button, Card, Badge } from '@/components/ui/components'

// Utils
export { cn, formatDate, scrollToSection } from '@/lib/utils'

// Types
export type {
  Achievement,
  Project,
  Photo,
  Activity,
  Skill,
  SocialLink,
} from '@/lib/types'

// Data
export * from '@/data/portfolio'
