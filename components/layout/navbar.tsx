'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, X, MessageCircle, ArrowRight, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { navItems, companyInfo } from '@/lib/mock-data'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const isHomePage = pathname === '/'

  // Navbar background opacity based on scroll
  const navbarBg = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.98)']
  )

  const navbarShadow = useTransform(
    scrollY,
    [0, 100],
    ['0px 0px 0px rgba(0,0,0,0)', '0px 2px 12px rgba(139, 115, 85, 0.08)']
  )

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) setMobileMenuOpen(false)
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileMenuOpen])

  const handleWhatsAppClick = () => {
    const message = `🌿 Merhaba! Hasır dekorasyon hizmetleriniz hakkında bilgi almak istiyorum. Teşekkürler!`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  // Dynamic text color based on page and scroll
  const textColor = isHomePage && !isScrolled ? 'text-white' : 'text-foreground'
  const hoverColor = isHomePage && !isScrolled ? 'hover:text-white/70' : 'hover:text-foreground/70'

  return (
    <motion.header
      style={{
        backgroundColor: navbarBg,
        boxShadow: navbarShadow,
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-32 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative h-[72px] w-auto"
            >
              <Image
                src="/logo-bambu4.svg"
                alt={companyInfo.name}
                width={300}
                height={120}
                style={{ marginTop: '-26px' }}
                className="h-[120px] w-auto object-cover top-0"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link 
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    textColor,
                    hoverColor
                  )}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <Button 
                size="sm" 
                onClick={handleWhatsAppClick}
                className="group bg-primary hover:bg-primary/90 cursor-pointer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Teklif Al
                <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.div
                initial={false}
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
                className={textColor}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </motion.div>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={{
            height: mobileMenuOpen ? 'auto' : 0,
            opacity: mobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden bg-white md:hidden"
        >
          <div className="space-y-2 pb-6 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile CTA Button */}
            <div className="pt-4">
              <Button 
                size="lg" 
                className="w-full group"
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleWhatsAppClick()
                }}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Teklif Al
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  )
}
