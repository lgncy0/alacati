'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useInView } from 'react-intersection-observer'
import { featuredProjects } from '@/lib/mock-data'

export function FeaturedProjects() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const scrollAmount = 400
      const maxScroll = container.scrollWidth - container.clientWidth
      const currentScroll = container.scrollLeft
      
      let newScrollPosition = currentScroll + (direction === 'right' ? scrollAmount : -scrollAmount)
      
      // Circular scroll: sona gidince başa dön
      if (direction === 'right' && currentScroll >= maxScroll - 10) {
        newScrollPosition = 0
      } else if (direction === 'left' && currentScroll <= 10) {
        newScrollPosition = maxScroll
      }
      
      container.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth',
      })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <section className="relative overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Projelerimiz
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Son Çalışmalarımız
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            Ege'nin en güzel mekanlarında gerçekleştirdiğimiz hasır ve bambu dekorasyon projelerimizi keşfedin
          </motion.p>
        </motion.div>

        {/* Projects Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="h-12 w-12 rounded-full border-2 bg-background shadow-xl transition-all hover:scale-110 hover:border-primary"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </div>
          
          <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="h-12 w-12 rounded-full border-2 bg-background shadow-xl transition-all hover:scale-110 hover:border-primary"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* useInView Wrapper */}
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Scrollable Container */}
            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
            >
              {featuredProjects.map((project) => (
                <motion.div 
                  key={project.id} 
                  className="w-[300px] flex-shrink-0 sm:w-[340px] lg:w-[380px]"
                >
                  <div className="group block">
                    <div className="relative overflow-hidden rounded-2xl bg-muted">
                      {/* Image Container */}
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="relative h-full w-full"
                        >
                          {project.featured_image_url ? (
                            <Image
                              src={project.featured_image_url}
                              alt={project.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                              className="object-cover transition-all duration-700 group-hover:brightness-75"
                            />
                          ) : (
                            <div className="h-full w-full bg-gradient-to-br from-muted to-muted/50" />
                          )}
                        </motion.div>

                        
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Scroll Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent"
          />
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
        </motion.div>
      </div>
    </section>
  )
}
