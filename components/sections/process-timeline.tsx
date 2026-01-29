'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  MessageSquare,
  Lightbulb,
  Box,
  Hammer,
  CheckCircle,
} from 'lucide-react'

interface Step {
  id: number
  title: string
  description: string
  icon: string
}

interface ProcessTimelineProps {
  steps: Step[]
}

const iconMap = {
  message: MessageSquare,
  lightbulb: Lightbulb,
  box: Box,
  hammer: Hammer,
  check: CheckCircle,
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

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
            className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Çalışma Sürecimiz
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Hayalden Gerçeğe
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            Projeniz baştan sona profesyonel bir süreçle yönetilir
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Connection Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute left-8 top-0 hidden h-full w-0.5 origin-top bg-gradient-to-b from-primary via-primary/50 to-transparent lg:block"
          />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-16">
            {steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] || MessageSquare
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                    {/* Icon Circle */}
                    <div className="flex items-start gap-4 lg:w-16 lg:shrink-0">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          type: 'spring',
                          stiffness: 200,
                          delay: index * 0.2 + 0.3,
                        }}
                        className="relative z-10"
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                          <Icon className="h-8 w-8" />
                        </div>
                      </motion.div>

                      {/* Step Number (mobile) */}
                      <div className="flex h-16 items-center lg:hidden">
                        <span className="text-6xl font-bold text-muted-foreground/20">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <motion.div
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1"
                    >
                      <div className="group relative rounded-2xl border bg-card p-6 transition-all hover:shadow-lg lg:p-8">
                        {/* Step Number (desktop) */}
                        <div className="absolute -right-4 -top-4 hidden lg:block">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                            {index + 1}
                          </div>
                        </div>

                        <h3 className="mb-3 text-2xl font-bold">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>

                        {/* Progress Indicator */}
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                          className="mt-4 h-1 origin-left bg-gradient-to-r from-primary to-primary/50"
                          style={{ width: `${(index + 1) * 20}%` }}
                        />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

