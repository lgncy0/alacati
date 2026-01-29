'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { companyInfo } from '@/lib/mock-data'

export function CTASection() {
  const handleWhatsAppClick = () => {
    const message = `🌿 Merhaba! Hasır dekorasyon hizmetleriniz hakkında bilgi almak istiyorum. Teşekkürler!`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="relative overflow-hidden py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary"
            >
              Projenizi Konuşalım
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Hayalinizdeki Mekanı
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Birlikte Tasarlayalım
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground"
            >
              Ücretsiz keşif ve fiyat teklifi için bizimle iletişime geçin. 
              Hasır ve bambu dekorasyon projeleriniz için en uygun çözümleri birlikte belirleyelim.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button size="lg" className="group" onClick={handleWhatsAppClick}>
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp ile Ulaşın
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <Link href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}>
                <Button size="lg" variant="outline" className="group border-primary/30 hover:bg-primary/5">
                  <Phone className="mr-2 h-4 w-4" />
                  Hemen Arayın
                </Button>
              </Link>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>{companyInfo.phone}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -right-12 top-0 hidden lg:block"
          >
            <div className="h-24 w-24 rounded-2xl bg-primary/10 backdrop-blur-sm" />
          </motion.div>
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -left-12 bottom-0 hidden lg:block"
          >
            <div className="h-32 w-32 rounded-full bg-primary/10 backdrop-blur-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
