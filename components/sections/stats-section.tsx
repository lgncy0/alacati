'use client'

import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface Stat {
  id: number
  value: number
  suffix: string
  label: string
}

interface StatsSectionProps {
  stats: Stat[]
}

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [displayValue, setDisplayValue] = useState(0)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setDisplayValue(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  return <span ref={ref}>{displayValue}</span>
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="relative overflow-hidden py-16">
      {/* Desktop: Grid Layout */}
      <div className="mx-auto hidden max-w-7xl px-6 sm:block lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative text-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border bg-card/50 p-8 backdrop-blur-sm transition-shadow hover:shadow-xl"
              >
                {/* Number */}
                <div className="mb-2 flex items-baseline justify-center gap-1">
                  <motion.span
                    className="bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-5xl font-bold tabular-nums text-transparent sm:text-6xl"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    <AnimatedCounter value={stat.value} />
                  </motion.span>
                  <span className="text-3xl font-bold text-primary sm:text-4xl">
                    {stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <p className="text-sm font-medium text-muted-foreground sm:text-base">
                  {stat.label}
                </p>

                {/* Decorative line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  className="mx-auto mt-4 h-0.5 w-16 origin-center bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Mobile: Infinite Marquee Scroll */}
      <div className="relative block sm:hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex gap-6"
        >
          {/* First set */}
          <div className="flex animate-marquee gap-6">
            {stats.map((stat, index) => (
              <div
                key={`first-${stat.id}`}
                className="group relative flex-shrink-0 text-center"
                style={{ width: '280px' }}
              >
                <div className="rounded-2xl border bg-card/50 p-8 backdrop-blur-sm">
                  {/* Number */}
                  <div className="mb-2 flex items-baseline justify-center gap-1">
                    <span className="bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-5xl font-bold tabular-nums text-transparent">
                      <AnimatedCounter value={stat.value} />
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      {stat.suffix}
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>

                  {/* Decorative line */}
                  <div className="mx-auto mt-4 h-0.5 w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
                </div>
              </div>
            ))}
          </div>

          {/* Duplicate for seamless loop */}
          <div className="flex animate-marquee gap-6" aria-hidden="true">
            {stats.map((stat) => (
              <div
                key={`second-${stat.id}`}
                className="group relative flex-shrink-0 text-center"
                style={{ width: '280px' }}
              >
                <div className="rounded-2xl border bg-card/50 p-8 backdrop-blur-sm">
                  <div className="mb-2 flex items-baseline justify-center gap-1">
                    <span className="bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-5xl font-bold tabular-nums text-transparent">
                      {stat.value}
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <div className="mx-auto mt-4 h-0.5 w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Marquee Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}

