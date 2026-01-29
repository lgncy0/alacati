import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/hero/hero'
import { StatsSection } from '@/components/sections/stats-section'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { ProjectIdeaCTA } from '@/components/sections/project-idea-cta'
import { ProcessTimeline } from '@/components/sections/process-timeline'
import { ServicesSection } from '@/components/sections/services-section'
import { InstagramFeed } from '@/components/sections/instagram-feed'
import { CTASection } from '@/components/sections/cta-section'
import {
  services,
  stats,
  processSteps,
  instagramPosts,
} from '@/lib/mock-data'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsSection stats={stats} />
      <FeaturedProjects />
      <ProjectIdeaCTA />
      <ProcessTimeline steps={processSteps} />
      <ServicesSection services={services} />
      <InstagramFeed posts={instagramPosts} />
      <CTASection />
      <Footer />
    </div>
  )
}
