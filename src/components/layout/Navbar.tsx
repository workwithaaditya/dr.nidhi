'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const phoneDisplay = '09380411279'
  const phoneLink = 'tel:09380411279'
  // India number in international format for WhatsApp
  const whatsappNumber = '919380411279'
  const whatsappMessage =
    "Hello! I would like to book an appointment at Dr Nidhi'S Dental Clinic And Implant Center."
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage,
  )}`

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/#doctors', label: 'Doctors' },
    { href: '/services', label: 'Services' },
    { href: '/#happy-patients', label: 'Happy Patients' },
    { href: '/contact', label: 'Contact' },
    { href: '/#location', label: 'Location' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#')) return pathname === '/'
    return pathname === href
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'navbar-blur' : 'bg-white/80'
      }`}
    >
      {/* Top info bar */}
      <div className="hidden md:block border-b border-gray-100 bg-white/80">
        <div className="container-custom px-6 md:px-12 py-2 flex items-center justify-between text-xs md:text-sm font-inter text-gray-700">
          <span>Wheelchair accessibility available</span>
          <div className="flex items-center gap-4">
            <a href={phoneLink} className="font-semibold text-accent">
              Call: {phoneDisplay}
            </a>
            <div className="flex items-center gap-2">
              <a
                href={phoneLink}
                className="px-3 py-1 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition-colors"
              >
                Call Now
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-[#25D366] text-white hover:opacity-90 transition-opacity"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom px-6 md:px-12 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo + name (favicon as home button) */}
          <Link href="/" className="flex items-center">
            <motion.div whileHover={{ scale: 1.03 }}>
              <div className="relative h-10 md:h-12 w-[180px] md:w-[220px] overflow-hidden">
                <Image
                  src="/logo/clinic-logo.png"
                  alt="Dr Nidhi's Dental Clinic And Implant Center"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-inter text-sm font-medium transition-colors duration-300 hover:text-accent ${
                  isActive(link.href) ? 'text-accent' : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <a
                href={phoneLink}
                className="btn-outline px-5 py-2 text-sm whitespace-nowrap"
              >
                Call Now
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-5 py-2 text-sm whitespace-nowrap bg-[#25D366] hover:bg-[#1ebe5a] border-none"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Mobile CTA + Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <a href={phoneLink} className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-accent text-white">
              Call
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-[#25D366] text-white"
            >
              WhatsApp
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-accent transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-4 pb-6 space-y-4 border-t border-gray-100 mt-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 font-inter text-sm font-medium transition-colors duration-300 hover:text-accent ${
                      isActive(link.href) ? 'text-accent' : 'text-gray-700'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex gap-3 pt-2">
                  <a
                    href={phoneLink}
                    className="flex-1 btn-outline py-2 text-sm text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Call Now
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-secondary py-2 text-sm text-center bg-[#25D366] hover:bg-[#1ebe5a] border-none"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
