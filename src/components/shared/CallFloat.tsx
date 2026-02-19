"use client"

import { motion } from 'framer-motion'

export default function CallFloat() {
  const phoneLink = 'tel:09380411279'

  return (
    <motion.a
      href={phoneLink}
      className="call-float"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.1, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Call Dr Nidhi'S Dental Clinic"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M3 5a2 2 0 012-2h3.11a1 1 0 01.95.68l1.21 3.63a1 1 0 01-.45 1.21l-2.2 1.1a11.05 11.05 0 005.17 5.17l1.1-2.2a1 1 0 011.21-.45l3.63 1.21a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.82 21 3 14.18 3 6V5z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold">Call Now</span>
    </motion.a>
  )
}
