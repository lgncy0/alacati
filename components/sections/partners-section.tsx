'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface Partner {
  id: number
  name: string
  logo: string
}

interface PartnersSectionProps {
  partners: Partner[]
  title?: string
  subtitle?: string
}

export function PartnersSection({
  partners,
  title = 'Referanslarımız',
  subtitle = 'Ege\'nin en güzel mekanlarına hizmet veriyoruz',
}: PartnersSectionProps) {
  return (
    <section className="relative overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-2xl text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Infinite Scroll Animation */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll gap-12">
            {/* First set */}
            {partners.map((partner) => (
              <motion.div
                key={`first-${partner.id}`}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex h-24 w-48 flex-shrink-0 items-center justify-center"
              >
                <div className="relative h-full w-full grayscale transition-all hover:grayscale-0">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain opacity-60 transition-opacity hover:opacity-100"
                  />
                </div>
              </motion.div>
            ))}
            {/* Duplicate for seamless loop */}
            {partners.map((partner) => (
              <motion.div
                key={`second-${partner.id}`}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex h-24 w-48 flex-shrink-0 items-center justify-center"
              >
                <div className="relative h-full w-full grayscale transition-all hover:grayscale-0">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain opacity-60 transition-opacity hover:opacity-100"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gradient Overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-muted/30 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-muted/30 to-transparent" />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}

