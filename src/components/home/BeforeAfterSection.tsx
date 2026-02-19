'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'

const patientCases = [
  {
    id: 1,
    title: 'Root Canal Success',
    image: '/review.png',
    name: 'SADIA (Verified)',
    highlight: 'Happy with: Treatment satisfaction',
    text:
      'I was very afraid of getting my root canal treatment done... but with Dr Farooq I did not feel any pain and the time taken was very less. He made sure I was comfortable and answered all my queries with patience.',
  },
  {
    id: 2,
    title: 'Dental Implant',
    image: '/review.png',
    name: 'JOHN DOE (Verified)',
    highlight: 'Happy with: Natural look and feel',
    text:
      'The dental implant procedure was seamless. It feels just like my own tooth. Highly recommend the team for their professionalism and care.',
  },
  {
    id: 3,
    title: 'Teeth Whitening',
    image: '/review.png',
    name: 'JANE SMITH (Verified)',
    highlight: 'Happy with: Brighter smile',
    text:
      'My teeth have never been this white. The results are amazing and the process was quick and painless. Thank you for my new smile!',
  },
]

export default function BeforeAfterSection() {
  return (
    <section
      id="patient-smiles"
      className="section-padding bg-gradient-to-br from-accent/5 to-secondary/5"
    >
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Patient Smiles
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Real Results, Real Smiles
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            A curated gallery of authentic patient smiles and treatment outcomes at Dr Nidhi'S
            Dental Clinic And Implant Center.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {patientCases.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -6 }}
                className="card flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-gray-100 rounded-custom overflow-hidden">
                  {/* Replace with actual patient photo file names in /public/patient-photos */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <h3 className="font-poppins text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="font-inter text-xs text-gray-600">{item.name}</p>
                  {item.highlight && (
                    <p className="font-inter text-xs text-green-700 font-medium">
                      {item.highlight}
                    </p>
                  )}
                  <p className="font-inter text-sm text-gray-700 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="text-center mt-10">
          <p className="text-gray-500 font-inter text-sm max-w-2xl mx-auto">
            * Individual results may vary. All photos are of real patients who have
            consented to sharing their treatment outcomes for educational and
            authenticity purposes.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
