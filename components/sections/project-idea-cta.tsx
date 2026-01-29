'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { companyInfo } from '@/lib/mock-data'

interface ProjectIdeaForm {
  projectType: string
  location: string
  area: string
  description: string
  contactName: string
  contactPhone: string
}

export function ProjectIdeaCTA() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<ProjectIdeaForm>({
    projectType: '',
    location: '',
    area: '',
    description: '',
    contactName: '',
    contactPhone: ''
  })

  const generateWhatsAppMessage = () => {
    const message = `🌿 *Yeni Hasır Dekorasyon Talebi*

*Proje Detayları:*
• Proje Türü: ${form.projectType}
• Konum: ${form.location}
• Yaklaşık Alan: ${form.area}

*Açıklama:*
${form.description}

*İletişim Bilgileri:*
• Ad Soyad: ${form.contactName}
• Telefon: ${form.contactPhone}

Bu proje hakkında detaylı bilgi ve fiyat teklifi almak istiyorum. Teşekkürler! 🙏`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
    setOpen(false)
  }

  const isFormValid = form.projectType && form.location && form.contactName && form.contactPhone

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/10">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col items-center text-center lg:flex-row lg:text-left">
                {/* Icon */}
                <div className="mb-6 lg:mb-0 lg:mr-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
                  >
                    <span className="text-4xl">🌴</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-4 text-2xl font-bold lg:text-3xl"
                  >
                    Mekanınıza Doğallık Katmak İster misiniz?
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-6 text-lg text-muted-foreground"
                  >
                    Cafe, restaurant, otel veya eviniz için hasır şemsiye, bambu pergola veya 
                    dekoratif çözümler mi düşünüyorsunuz? Ücretsiz keşif ve fiyat teklifi için 
                    hemen iletişime geçin.
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger asChild>
                        <Button size="lg" className="group">
                          <MessageCircle className="mr-2 h-5 w-5" />
                          Projeni Anlat & Teklif Al
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </DialogTrigger>

                      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold">
                            Proje Detaylarınızı Paylaşın
                          </DialogTitle>
                        </DialogHeader>

                        <div className="space-y-5">
                          {/* Project Type */}
                          <div className="space-y-2">
                            <Label htmlFor="projectType">Proje Türü *</Label>
                            <Select value={form.projectType} onValueChange={(value) => setForm({...form, projectType: value})}>
                              <SelectTrigger>
                                <SelectValue placeholder="Proje türünü seçin" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="hasir-semsiye">Hasır Şemsiye</SelectItem>
                                <SelectItem value="bambu-pergola">Bambu Pergola</SelectItem>
                                <SelectItem value="cati-kaplama">Çatı Kaplaması</SelectItem>
                                <SelectItem value="bahce-dekorasyon">Bahçe Dekorasyonu</SelectItem>
                                <SelectItem value="teras-duzenleme">Teras Düzenlemesi</SelectItem>
                                <SelectItem value="diger">Diğer</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Location & Area */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="location">Konum *</Label>
                              <Input
                                id="location"
                                placeholder="Örn: Alaçatı, Çeşme"
                                value={form.location}
                                onChange={(e) => setForm({...form, location: e.target.value})}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="area">Yaklaşık Alan</Label>
                              <Input
                                id="area"
                                placeholder="Örn: 50 m²"
                                value={form.area}
                                onChange={(e) => setForm({...form, area: e.target.value})}
                              />
                            </div>
                          </div>

                          {/* Description */}
                          <div className="space-y-2">
                            <Label htmlFor="description">Proje Açıklaması</Label>
                            <Textarea
                              id="description"
                              placeholder="Projeniz hakkında detayları yazın..."
                              value={form.description}
                              onChange={(e) => setForm({...form, description: e.target.value})}
                              rows={3}
                            />
                          </div>

                          {/* Contact Info */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="contactName">Ad Soyad *</Label>
                              <Input
                                id="contactName"
                                placeholder="Adınız ve soyadınız"
                                value={form.contactName}
                                onChange={(e) => setForm({...form, contactName: e.target.value})}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="contactPhone">Telefon *</Label>
                              <Input
                                id="contactPhone"
                                placeholder="0555 123 45 67"
                                value={form.contactPhone}
                                onChange={(e) => setForm({...form, contactPhone: e.target.value})}
                              />
                            </div>
                          </div>

                          {/* Submit Button */}
                          <div className="flex justify-end pt-4">
                            <Button 
                              onClick={generateWhatsAppMessage}
                              disabled={!isFormValid}
                              size="lg"
                              className="group"
                            >
                              <MessageCircle className="mr-2 h-5 w-5" />
                              WhatsApp'tan Gönder
                              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button 
                      size="lg" 
                      variant="outline"
                      className="border-primary/30 hover:bg-primary/5"
                      onClick={() => {
                        window.location.href = `tel:${companyInfo.phone.replace(/\s/g, '')}`
                      }}
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Hemen Ara
                    </Button>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
