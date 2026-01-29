'use client'

import { ArrowRight, Star, MessageCircle } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { heroContent, companyInfo } from "@/lib/mock-data"

export function Hero() {
  const handleWhatsAppClick = () => {
    const message = `🌿 Merhaba! Hasır dekorasyon hizmetleriniz hakkında bilgi almak istiyorum. Teşekkürler!`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden min-h-[85vh]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hasir-bg.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay - çok hafif, arka plan net görünsün */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex flex-col items-center text-center lg:items-start lg:text-left lg:pt-8"
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 text-white inline-block bg-white/10 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
            >
              İzmir Alaçatı
            </motion.span>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="my-6 text-4xl font-bold text-pretty lg:text-5xl xl:text-6xl text-white"
            >
              {heroContent.heading}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8 max-w-xl text-white lg:text-lg"
            >
              {heroContent.description}
            </motion.p>

            {/* Reviews */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-10 flex w-fit flex-col items-center gap-4 sm:flex-row"
            >
              <span className="inline-flex items-center -space-x-3">
                {heroContent.reviews.avatars.slice(0, 4).map((avatar, index) => (
                  <Avatar key={index} className="size-10 border-2 border-background">
                    <AvatarImage src={avatar.src} alt={avatar.alt} />
                  </Avatar>
                ))}
              </span>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="size-4 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                  <span className="ml-1 font-semibold text-foreground text-white">
                    {heroContent.reviews.rating?.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground text-white">
                  {heroContent.reviews.count}+ mutlu müşteri
                </p>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex w-full flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button 
                size="lg" 
                onClick={handleWhatsAppClick}
                className="group w-full sm:w-auto cursor-pointer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                {heroContent.buttons.primary.text}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-primary/30 hover:bg-primary/5"
              >
                <a href={heroContent.buttons.secondary.url} className="text-white">
                  {heroContent.buttons.secondary.text}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Asymmetric Image Grid */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden md:block"
          >
            {/* Grid Container - Asimetrik yerleşim */}
            <div className="relative h-[500px]">
              {/* Image 1 - Sol üst, büyük */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute left-0 top-0 h-56 w-56 overflow-hidden rounded-2xl shadow-xl"
              >
                <Image
                  src="/hasir1.jpeg"
                  alt="Hasır Şemsiye"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                {/* Badge */}
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
                  <span className="text-base">🌿</span>
                  <p className="text-xs font-semibold text-foreground">Doğal Malzeme</p>
                </div>
              </motion.div>

              {/* Image 2 - Sağ üst, orta boy */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute right-16 top-4 h-48 w-48 overflow-hidden rounded-2xl shadow-xl"
              >
                <Image
                  src="/hasir6.jpeg"
                  alt="Bambu Pergola"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                {/* Badge */}
                <div className="absolute right-3 top-3 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
                  <span className="text-base">⚡</span>
                  <p className="text-xs font-semibold text-foreground">Hızlı Montaj</p>
                </div>
              </motion.div>

              {/* Image 3 - Sol alt, orta boy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute bottom-16 left-8 h-48 w-48 overflow-hidden rounded-2xl shadow-xl"
              >
                <Image
                  src="/hasir11.png"
                  alt="Hasır Dekorasyon"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                {/* Badge */}
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
                  <span className="text-base">🏆</span>
                  <p className="text-xs font-semibold text-foreground">35+ Yıl Tecrübe</p>
                </div>
              </motion.div>

              {/* Image 4 - Sağ alt, küçük */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute bottom-18 right-18 h-48 w-48 overflow-hidden rounded-2xl shadow-xl"
              >
                <Image
                  src="/hasir4.jpeg"
                  alt="Alaçatı Mekanlar"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                {/* Badge */}   <div className="absolute right-2 top-2 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
                  <span className="text-base">💯</span>
                  <p className="text-xs font-semibold text-foreground">Yüksek Kalite</p>
                </div>
              </motion.div>


              {/* Decorative elements */}
              <div className="absolute -right-8 top-1/3 h-32 w-32 rounded-full bg-primary/5 blur-3xl" />
              <div className="absolute -left-8 bottom-1/4 h-24 w-24 rounded-full bg-accent/10 blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
