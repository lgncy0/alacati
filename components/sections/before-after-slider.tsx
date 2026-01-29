'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MoveHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'

// Statik before/after slider verileri
const sliders = [
  {
    id: '1',
    title: 'Cafe Teras Dönüşümü',
    subtitle: 'Sıradan bir terası hasır şemsiyeler ve bambu detaylarla tropik bir cennet haline getirdik',
    before_image_url: '/showcase/before.png',
    after_image_url: '/showcase/after.png',
  },
]

export function BeforeAfterSlider() {
  const [currentSliderIndex, setCurrentSliderIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
    setSliderPosition(percent)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.clientX, rect)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.touches[0].clientX, rect)
  }

  const nextSlider = () => {
    setCurrentSliderIndex((prev) => (prev + 1) % sliders.length)
    setSliderPosition(50) // Reset slider position
  }

  const prevSlider = () => {
    setCurrentSliderIndex((prev) => (prev - 1 + sliders.length) % sliders.length)
    setSliderPosition(50) // Reset slider position
  }

  // No sliders state
  if (sliders.length === 0) {
    return null
  }

  const currentSlider = sliders[currentSliderIndex]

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
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Transformasyon
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {currentSlider.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            {currentSlider.subtitle}
          </motion.p>
        </motion.div>

        {/* Before/After Slider Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Navigation Arrows - Left (Outside the image) */}
          {sliders.length > 1 && (
            <button
              onClick={prevSlider}
              className="absolute -left-16 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:bg-primary/20 hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Navigation Arrows - Right (Outside the image) */}
          {sliders.length > 1 && (
            <button
              onClick={nextSlider}
              className="absolute -right-16 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:bg-primary/20 hover:scale-110"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          <div
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl shadow-2xl"
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* After Image (full) */}
            <div className="absolute inset-0">
              <Image
                src={currentSlider.after_image_url}
                alt="After"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-primary backdrop-blur-sm shadow-md">
                Sonrası
              </div>
            </div>

            {/* Before Image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src={currentSlider.before_image_url}
                alt="Before"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-primary backdrop-blur-sm shadow-md">
                Öncesi
              </div>
            </div>

            {/* Slider Line */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-lg"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Handle */}
              <motion.div
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xl">
                  <MoveHorizontal className="h-6 w-6 text-primary" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Instructions */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 text-center text-sm text-muted-foreground"
          >
            Sürükleyerek karşılaştırın ↔
          </motion.p>
        </motion.div>

        {/* Slider Indicators */}
        {sliders.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex items-center justify-center gap-2"
          >
            {sliders.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSliderIndex(index)
                  setSliderPosition(50)
                }}
                className={`h-3 w-3 rounded-full transition-all ${
                  index === currentSliderIndex
                    ? 'bg-primary scale-125'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
