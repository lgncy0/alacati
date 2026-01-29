'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { contactInfo, companyInfo } from '@/lib/mock-data'
import { useState } from 'react'

const iconMap = {
  phone: Phone,
  mail: Mail,
  mapPin: MapPin,
  clock: Clock,
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleWhatsAppSubmit = () => {
    const message = `🌿 *Yeni İletişim Formu*

*Kişi Bilgileri:*
• Ad Soyad: ${formData.firstName} ${formData.lastName}
• E-posta: ${formData.email}
• Telefon: ${formData.phone}

*Konu:* ${formData.subject}

*Mesaj:*
${formData.message}

Bu form web sitesi üzerinden gönderilmiştir.`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const isFormValid = formData.firstName && formData.phone && formData.message

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Form & Map Section */}
      <section className="relative overflow-hidden py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form - LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-8 text-4xl font-bold">İletişime Geçin</h2>
              <div className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-sm font-medium"
                    >
                      Ad *
                    </label>
                    <Input
                      id="firstName"
                      placeholder="Adınız"
                      className="h-12"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-sm font-medium"
                    >
                      Soyad
                    </label>
                    <Input
                      id="lastName"
                      placeholder="Soyadınız"
                      className="h-12"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    E-posta
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ornek@email.com"
                    className="h-12"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium"
                  >
                    Telefon *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+90 5XX XXX XX XX"
                    className="h-12"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium"
                  >
                    Konu
                  </label>
                  <Select onValueChange={(value) => setFormData({...formData, subject: value})}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Konu seçiniz" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hasir-semsiye">Hasır Şemsiye</SelectItem>
                      <SelectItem value="bambu-pergola">Bambu Pergola</SelectItem>
                      <SelectItem value="cati-kaplama">Çatı Kaplaması</SelectItem>
                      <SelectItem value="fiyat-teklifi">Fiyat Teklifi</SelectItem>
                      <SelectItem value="diger">Diğer</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Mesajınız *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Mesajınızı buraya yazın..."
                    rows={6}
                    className="resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <Button 
                    size="lg" 
                    className="group w-full sm:w-auto"
                    onClick={handleWhatsAppSubmit}
                    disabled={!isFormValid}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp ile Gönder
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Map & Contact Info - RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Google Maps - Alaçatı */}
              <div id="map" className="overflow-hidden rounded-2xl shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12514.847447287542!2d26.3715!3d38.2831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbd8f5c5f5f5f5%3A0x5f5f5f5f5f5f5f5f!2zQWxhw6dhdMSxLCDDh2XFn21lL8Swem1pcg!5e0!3m2!1str!2str!4v1234567890"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>

              {/* Contact Info Cards */}
              <div className="grid grid-cols-2 gap-4">
                {contactInfo.map((info, index) => {
                  const Icon = iconMap[info.icon as keyof typeof iconMap] || Phone
                  return (
                    <div key={index} className={index === 3 ? "col-span-2" : ""}>
                      {info.link ? (
                        <a href={info.link} className="group block h-full">
                          <CompactContactCard info={info} Icon={Icon} />
                        </a>
                      ) : (
                        <div className="h-full">
                          <CompactContactCard info={info} Icon={Icon} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function CompactContactCard({ info, Icon }: { info: typeof contactInfo[0], Icon: React.ComponentType<{ className?: string }> }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col rounded-xl border bg-card p-4 shadow-md transition-shadow hover:shadow-lg"
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-sm font-bold">{info.title}</h3>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{info.content}</p>
    </motion.div>
  )
}
