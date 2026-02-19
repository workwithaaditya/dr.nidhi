import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LoadingScreen from '@/components/shared/LoadingScreen'
import CustomCursor from '@/components/shared/CustomCursor'
import SmoothScroll from '@/components/shared/SmoothScroll'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'
import CallFloat from '@/components/shared/CallFloat'

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

const inter = Inter({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "Dr Nidhi'S Dental Clinic And Implant Center | Advanced Dental & Implant Care",
  description:
    "Dr Nidhi'S Dental Clinic And Implant Center in Cooke Town, Bangalore offers advanced dental, implant and cosmetic treatments with experienced specialists and a patient-first approach.",
  keywords:
    "Dr Nidhi'S Dental Clinic And Implant Center, dental clinic Cooke Town, dental implants, cosmetic dentistry, dentist, root canal, smile makeover, teeth cleaning, orthodontics",
  openGraph: {
    title: "Dr Nidhi'S Dental Clinic And Implant Center | Advanced Dental & Implant Care",
    description:
      "Advanced dental, implant and cosmetic care in Bangalore at Dr Nidhi'S Dental Clinic And Implant Center.",
    type: 'website',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: "Dr Nidhi'S Dental Clinic And Implant Center",
              description:
                'Advanced dental, implant and cosmetic care clinic in Cooke Town, Bangalore.',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  'G 02, Jackson Heights, Milton St, Balaji Layout, Cooke Town',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                postalCode: '560005',
                addressCountry: 'IN',
              },
              telephone: '09380411279',
              image: '/favicon.ico',
              priceRange: '$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ],
                  opens: '09:00',
                  closes: '13:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ],
                  opens: '15:00',
                  closes: '20:00',
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <LoadingScreen />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <CallFloat />
        </SmoothScroll>
      </body>
    </html>
  )
}
