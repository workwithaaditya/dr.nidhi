'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'

type SupportingDoctor = {
  name: string
  qualification: string
  experience: string
  specializations: string[]
  services: string[]
  education: string[]
  registrations?: string[]
  pastExperience?: string[]
}

const supportingDoctors: SupportingDoctor[] = [
  {
    name: 'Dr. Krishna Pradeep',
    qualification: 'BDS, MDS – Conservative Dentistry & Endodontics',
    experience: '16 Years Experience Overall (12 years as specialist)',
    specializations: ['Dentist', 'Implantologist', 'Conservative Dentist'],
    services: ['Zirconia Crowns', 'Tooth Extraction'],
    education: [
      'BDS – Bangalore Institute of Dental Sciences Hospital, 2009',
      'MDS – Conservative Dentistry & Endodontics, Rajiv Gandhi University of Health Sciences, 2015',
    ],
    registrations: ['26490 A – Karnataka State Dental Council, 2015'],
    pastExperience: [
      'Consultant Dental Surgeon – Speciality Dental Clinic (2010–2019)',
      'Chief Dental Surgeon & Implantologist – Metro Dental Lounge (2018–2019)',
      'Consultant Endodontist – Smile Dental Speciality (2019)',
      'Consultant Endodontist – 32Smiles Dental Clinic (2015–2019)',
    ],
  },
  {
    name: 'Dr. Payal Andharia',
    qualification: 'BDS, MDS – Oral Medicine and Radiology',
    experience: '14 Years Experience Overall (3 years as specialist)',
    specializations: ['Oral Medicine and Radiology', 'Dentist'],
    services: ['Dental X-Ray'],
    education: [
      'BDS – Sumandeep Vidyapeeth, 2012',
      'MDS – Oral Medicine and Radiology, Karnavati School of Dentistry, 2018',
    ],
    registrations: ['A-7541 – Gujarat State Dental Council, 2012'],
  },
  {
    name: 'Dr. Khushboo Malhotra',
    qualification: 'BDS, MDS – Paedodontics And Preventive Dentistry',
    experience: '13 Years Experience Overall (8 years as specialist)',
    specializations: ['Pediatric Dentist', 'Dentist'],
    services: ['Tooth Extraction', 'Dental Fillings'],
    education: [
      'BDS – Ahmedabad Dental College Hospital, 2013',
      'MDS – Paedodontics And Preventive Dentistry, Ahmedabad Dental College Hospital, 2017',
    ],
  },
]

export default function AboutDrPriyaSection() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggle = (name: string) => {
    setExpanded((prev) => (prev === name ? null : name))
  }

  return (
    <section id="doctors" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Our Doctors
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Multi-Speciality Team Led by Dr. Nidhi
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-3xl mx-auto">
            Four experienced specialists covering implants, cosmetic dentistry, endodontics,
            oral medicine, radiology, and paediatric care—available under one roof.
          </p>
        </AnimatedSection>

        {/* ── HERO CARD: Dr. Nidhi ── */}
        <AnimatedSection className="mb-12">
          <article className="card border border-accent/40 shadow-hover overflow-hidden">
            <div className="flex flex-col md:flex-row gap-0">
              {/* Photo */}
              <div className="md:w-2/5 lg:w-1/3 relative min-h-[340px] md:min-h-[420px] bg-gradient-to-br from-accent/10 to-secondary/10 flex-shrink-0">
                <Image
                  src="/doctor-photos/nidhi.png"
                  alt="Dr. Nidhi Patel"
                  fill
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-accent text-xs font-semibold shadow-sm font-poppins">
                  Lead Prosthodontist
                </div>
              </div>

              {/* Info */}
              <div className="md:w-3/5 lg:w-2/3 p-8 flex flex-col justify-center space-y-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900">
                      Dr. Nidhi Patel
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                      Medical Registration Verified
                    </span>
                  </div>
                  <p className="font-inter text-base text-gray-700 mt-1">
                    BDS, MDS – Prosthodontist And Crown Bridge
                  </p>
                  <p className="font-inter text-sm text-gray-500 mt-0.5">
                    14 Years Experience Overall (9 years as specialist)
                  </p>
                  <p className="font-inter text-sm text-gray-600 mt-2 max-w-md">
                    Dr. Nidhi Patel is a leading Prosthodontist and Cosmetic Dentist in Wheelers Road (Cooke Town), Bangalore — specialising in dental implants, smile design, ceramic crowns, veneers, and full-mouth rehabilitation.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Dentist', 'Cosmetic / Aesthetic Dentist', 'Prosthodontist'].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-inter text-gray-700">
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Services</p>
                    <ul className="space-y-1 list-disc list-inside text-gray-600">
                      {[
                        'Tooth Extraction',
                        'Ceramic Veneers / Crowns',
                        'Implant Prosthesis',
                        'Dental Implant Fixing',
                        'Smile Design',
                        'RCT',
                        'Teeth Whitening',
                        'Invisalign',
                        'Wedding Smile Planner',
                      ].map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Clinic Timings</p>
                      <p className="text-gray-600">Mon – Sat</p>
                      <p className="text-gray-600">09:00 AM – 01:00 PM</p>
                      <p className="text-gray-600">03:00 PM – 08:00 PM</p>
                    </div>
                    <p className="text-accent font-semibold text-base">Consultation ₹300</p>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map((s) => (
                        <svg key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 text-xs text-gray-500 font-inter">4.5 / 5 · Practo Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </AnimatedSection>

        {/* ── SUPPORTING DOCTORS ── */}
        <AnimatedSection delay={0.1} className="mb-6">
          <p className="text-center font-poppins text-sm font-semibold uppercase tracking-wider text-secondary">
            Also Working Here
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {supportingDoctors.map((doc, index) => {
            const isOpen = expanded === doc.name
            return (
              <AnimatedSection key={doc.name} delay={index * 0.08}>
                <article className="card h-full flex flex-col border border-gray-100 hover:border-accent/30 transition-colors">
                  {/* Avatar placeholder */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center mb-4 flex-shrink-0">
                    <span className="font-poppins font-bold text-accent text-xl">
                      {doc.name.split(' ')[1][0]}
                    </span>
                  </div>

                  <h3 className="font-poppins text-lg font-bold text-gray-900">{doc.name}</h3>
                  <p className="font-inter text-xs text-gray-600 mt-0.5">{doc.qualification}</p>
                  <p className="font-inter text-xs text-gray-500 mt-0.5 mb-3">{doc.experience}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {doc.specializations.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => toggle(doc.name)}
                    className="mt-auto text-xs font-medium text-accent hover:underline text-left"
                  >
                    {isOpen ? '▲ Hide Details' : '▼ View Details'}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-3 text-xs font-inter text-gray-700 border-t pt-3">
                          <div>
                            <p className="font-semibold text-gray-900 mb-1">Services</p>
                            <ul className="list-disc list-inside space-y-0.5 text-gray-600">
                              {doc.services.map((s) => <li key={s}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 mb-1">Education</p>
                            <ul className="list-disc list-inside space-y-0.5 text-gray-600">
                              {doc.education.map((e) => <li key={e}>{e}</li>)}
                            </ul>
                          </div>
                          {doc.pastExperience && (
                            <div>
                              <p className="font-semibold text-gray-900 mb-1">Past Experience</p>
                              <ul className="list-disc list-inside space-y-0.5 text-gray-600">
                                {doc.pastExperience.map((e) => <li key={e}>{e}</li>)}
                              </ul>
                            </div>
                          )}
                          {doc.registrations && (
                            <div>
                              <p className="font-semibold text-gray-900 mb-1">Registration</p>
                              <ul className="list-disc list-inside space-y-0.5 text-gray-600">
                                {doc.registrations.map((r) => <li key={r}>{r}</li>)}
                              </ul>
                            </div>
                          )}
                          <p className="text-accent font-semibold">Consultation ₹300</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
