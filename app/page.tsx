import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { SkillsSection } from '@/components/skills-section'
import { CertificationsSection } from '@/components/certifications-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <CertificationsSection />
      <PortfolioSection />
      <Footer />
    </main>
  )
}
