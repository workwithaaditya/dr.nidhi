'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const clinicSlides = [
  '/clinic-photos/clinic-1.png',
  '/clinic-photos/clinic-2.png',
  '/clinic-photos/clinic-3.png',
  '/clinic-photos/clinic-4.png',
  '/clinic-photos/clinic-5.png',
  '/clinic-photos/clinic-6.png',
  '/clinic-photos/clinic-7.png',
  '/clinic-photos/clinic-8.png',
]

const slideOverlays = [
  'Advanced Dental Care',
  'Smile With Confidence',
  'Implant & Cosmetic Experts',
  'Family Dentistry You Trust',
]

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const whatsappNumber = '919380411279'
  const message =
    "Hello! I would like to book an appointment at Dr Nidhi'S Dental Clinic And Implant Center."
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clinicSlides.length)
    }, 2800)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background slideshow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/30" />
        {clinicSlides.map((src, index) => (
          <motion.div
            key={src}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
            animate={{ opacity: index === activeIndex ? 0.9 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-6 md:px-12 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.span
            className="inline-block px-4 py-1 mb-4 text-xs md:text-sm rounded-full bg-white/10 border border-white/20 font-inter tracking-widest uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Premium Dental & Implant Care • Cooke Town, Bangalore
          </motion.span>

          <motion.h1
            className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Dr Nidhi'S Dental Clinic
            <br className="hidden sm:block" />
            <span className="text-accent">And Implant Center</span>
          </motion.h1>

          <motion.p
            className="font-inter text-lg md:text-xl text-gray-100/90 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Advanced implants, cosmetic dentistry, smile design, and family dental care delivered
            by a multi-speciality team with a gentle, patient-first approach.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a
              href="tel:09380411279"
              className="btn-primary text-base md:text-lg px-8 md:px-10 py-4 md:py-5"
            >
              Call Now
            </a>

            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-base md:text-lg px-8 md:px-10 py-4 md:py-5 flex items-center gap-2 bg-[#25D366] border-none hover:bg-[#1ebe5a]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp Consultation
            </motion.a>

            <Link href="/contact#appointment-form">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline text-base md:text-lg px-8 md:px-10 py-4 md:py-5"
              >
                Book Appointment
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Overlay text for slides */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 backdrop-blur"
        >
          <span className="w-2 h-2 rounded-full bg-accent shadow-sm" />
          <span className="font-inter text-sm md:text-base tracking-wide">
            {slideOverlays[activeIndex % slideOverlays.length]}
          </span>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 1.5, delay: 1.2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
