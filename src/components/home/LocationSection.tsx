'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'

const address = 'G 02, Jackson Heights, Milton St, Balaji Layout, Cooke Town, Bengaluru, Karnataka 560005'
const mapsQuery = encodeURIComponent(address)
const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`
const embedSrc = `https://www.google.com/maps?q=${mapsQuery}&output=embed`

export default function LocationSection() {
  return (
    <section id="location" className="section-padding bg-gradient-to-br from-accent/5 to-secondary/5">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-10">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Visit Our Clinic
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Find Us With One Tap
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-3xl mx-auto">
            {address}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <AnimatedSection>
            <div className="w-full overflow-hidden rounded-custom shadow-soft border border-white/60 bg-white">
              <div className="aspect-[4/3]">
                <iframe
                  src={embedSrc}
                  width="100%"
                  height="100%"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps - Dr Nidhi'S Dental Clinic And Implant Center"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="card bg-white/80">
              <p className="font-poppins text-xl font-semibold text-gray-900 mb-2">
                Dr Nidhi'S Dental Clinic And Implant Center
              </p>
              <p className="font-inter text-gray-700 mb-4">{address}</p>
              <p className="font-inter text-gray-700 mb-4">Phone: <a className="text-accent font-semibold" href="tel:09380411279">09380411279</a></p>
              <div className="flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-primary px-6 py-3"
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-outline px-6 py-3"
                  href="https://maps.app.goo.gl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Maps App
                </motion.a>
              </div>
              <p className="font-inter text-sm text-gray-600 mt-4">
                Tap Get Directions for turn-by-turn navigation. On mobile, this opens the Google Maps app.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
