'use client'

import { motion, useInView } from 'framer-motion'
import { Leaf, Hand, Heart } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'
import { aboutContent, companyInfo } from '@/lib/mock-data'

const iconMap = {
  leaf: Leaf,
  hand: Hand,
  heart: Heart,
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

export default function AboutPage() {
  const handleWhatsAppClick = () => {
    const message = `🌿 Merhaba! Projem hakkında bilgi almak istiyorum. Teşekkürler!`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary"
            >
              Hakkımızda
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {aboutContent.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto max-w-3xl text-lg text-muted-foreground whitespace-pre-line"
            >
              {aboutContent.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative overflow-hidden py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {aboutContent.stats.map((stat, index) => (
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
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Değerlerimiz
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Çalışma prensiplerimiz ve değerlerimiz
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3">
            {aboutContent.values.map((value, index) => {
              const Icon = iconMap[value.icon as keyof typeof iconMap] || Leaf
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full border-0 bg-card/50 shadow-sm transition-all hover:shadow-lg">
                    <CardContent className="p-8">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className="mb-6 inline-flex"
                      >
                        <div className="rounded-xl bg-primary/10 p-3">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      </motion.div>
                      <h3 className="mb-3 text-xl font-bold">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
              <CardContent className="p-8 lg:p-12">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-6 inline-flex"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      <span className="text-4xl">🌿</span>
                    </div>
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-4 text-2xl font-bold lg:text-3xl"
                  >
                    Projenizi Birlikte Planlayalım
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-8 text-lg text-muted-foreground"
                  >
                    Hayalinizdeki hasır dekorasyon projesini gerçeğe dönüştürmek için bizimle iletişime geçin. 
                    Uzman ekibimiz size en uygun çözümleri sunacak.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <Button 
                      size="lg" 
                      className="group"
                      onClick={handleWhatsAppClick}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      İletişime Geç
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
