'use client'

import { motion, Variants } from 'framer-motion'
import { Umbrella, Home, Layout, Armchair } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

interface Service {
  id: number
  title: string
  description: string
  icon: string
}

interface ServicesSectionProps {
  services: Service[]
}

const iconMap = {
  umbrella: Umbrella,
  home: Home,
  layout: Layout,
  armchair: Armchair,
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="services" className="relative overflow-hidden py-16">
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
            Size Nasıl Yardımcı Olabiliriz
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Hizmetlerimiz
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            Profesyonel ekibimizle hayalinizdeki doğal atmosferi birlikte yaratalım
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Umbrella

            return (
              <motion.div key={service.id} variants={itemVariants}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-xl"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mb-6 inline-flex"
                  >
                    <div className="rounded-xl bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>

                  {/* Hover Border Animation */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 h-1 origin-left rounded-b-2xl bg-gradient-to-r from-primary to-primary/50"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
