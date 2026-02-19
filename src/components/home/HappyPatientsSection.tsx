'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'

const happyPatients = [
  {
    name: 'Smita R.',
    treatment: 'Smile Design + Veneers',
    rating: 5,
    quote: 'Seamless experience and a beautiful smile makeover. The team was patient and caring throughout.',
    photo: '/clinic-photos/slide-1.png',
  },
  {
    name: 'Arjun K.',
    treatment: 'Implant + Crown',
    rating: 5,
    quote: 'Implant felt natural from day one. Precision work and very gentle care.',
    photo: '/clinic-photos/slide-2.png',
  },
  {
    name: 'Maya S.',
    treatment: 'Aligners + Whitening',
    rating: 5,
    quote: 'Loved the aligner journey—clear updates, minimal discomfort, and sparkling results.',
    photo: '/clinic-photos/slide-3.png',
  },
]

export default function HappyPatientsSection() {
  return (
    <section id="happy-patients" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Happy Patients
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Smiles We Are Proud Of
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-3xl mx-auto">
            Add patient photos and stories here. This responsive grid highlights ratings, treatments,
            and short testimonials—perfect for the new client photos you will upload later.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {happyPatients.map((patient, index) => (
            <AnimatedSection key={patient.name} delay={index * 0.05}>
              <motion.article
                whileHover={{ y: -6 }}
                className="card flex flex-col overflow-hidden border border-gray-100"
              >
                <div className="relative aspect-[4/3] bg-gray-100 rounded-custom overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${patient.photo})` }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-gray-800 text-xs font-semibold">
                    {patient.treatment}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    {[...Array(patient.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-gray-900">{patient.name}</h3>
                  <p className="font-inter text-sm text-gray-700 leading-relaxed">"{patient.quote}"</p>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} className="text-center mt-10">
          <p className="text-gray-500 font-inter text-sm max-w-2xl mx-auto">
            You can swap these placeholders with your upcoming patient photos and stories.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
